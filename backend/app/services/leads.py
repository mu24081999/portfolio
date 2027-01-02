from sqlalchemy.ext.asyncio import AsyncSession

from app.models import Lead, LeadEvent, LeadEventType, LeadSource, LeadStatus
from app.schemas.lead import LeadInbound

META_FIELDS = {"page", "referrer", "utm_source", "utm_medium", "utm_campaign", "elapsed_ms"}


async def create_inbound_lead(
    session: AsyncSession, payload: LeadInbound, *, ip_hash: str, user_agent: str, is_spam: bool
) -> Lead:
    lead = Lead(
        source=LeadSource.CONTACT_FORM,
        status=LeadStatus.SPAM if is_spam else LeadStatus.NEW,
        name=payload.name,
        email=payload.email,
        company=payload.company,
        service=payload.service,
        budget=payload.budget,
        message=payload.message,
        meta=payload.model_dump(include=META_FIELDS) | {"ip_hash": ip_hash, "user_agent": user_agent},
    )
    session.add(lead)
    await session.flush()  # sends the INSERT so lead.id exists; nothing is committed yet
    session.add(LeadEvent(lead_id=lead.id, type=LeadEventType.CREATED, data={"source": lead.source.value}))
    await session.commit()  # both rows are saved together, or neither is
    return lead
