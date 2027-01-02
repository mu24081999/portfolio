import logging

from fastapi import APIRouter, BackgroundTasks, HTTPException, Request, status

from app.deps import ClientIpDep, RedisDep, SessionDep, SettingsDep
from app.models import LeadStatus
from app.schemas.lead import InboundAck, LeadInbound
from app.services.leads import create_inbound_lead
from app.services.notify import notify_new_lead
from app.services.privacy import hash_ip
from app.services.ratelimit import allow
from app.services.spam import Verdict, classify

logger = logging.getLogger(__name__)
router = APIRouter(prefix="/v1", tags=["Public"])

RATE_WINDOW_S = 3600


@router.post("/leads/inbound", status_code=status.HTTP_202_ACCEPTED)
async def submit_lead(
    payload: LeadInbound,
    request: Request,
    background: BackgroundTasks,
    session: SessionDep,
    redis: RedisDep,
    settings: SettingsDep,
    ip: ClientIpDep,
) -> InboundAck:
    ip_hash = hash_ip(ip, settings.ip_hash_secret)

    if not await allow(redis, f"rl:inbound:{ip_hash}", settings.inbound_rate_limit, RATE_WINDOW_S):
        raise HTTPException(
            status.HTTP_429_TOO_MANY_REQUESTS,
            "Too many submissions. Please try again later.",
            headers={"Retry-After": str(RATE_WINDOW_S)},
        )

    verdict = classify(payload)
    if verdict is Verdict.BOT:
        logger.info("Honeypot filled; submission dropped")
        return InboundAck()  # same answer as a real success, so bots learn nothing

    lead = await create_inbound_lead(
        session,
        payload,
        ip_hash=ip_hash,
        user_agent=request.headers.get("user-agent", "")[:300],
        is_spam=verdict is Verdict.SUSPECT,
    )
    if lead.status == LeadStatus.NEW:
        background.add_task(notify_new_lead, lead.id, payload)
    return InboundAck()
