import logging
from email.message import EmailMessage
from uuid import UUID

import aiosmtplib

from app.config import get_settings
from app.schemas.lead import LeadInbound

logger = logging.getLogger(__name__)


async def notify_new_lead(lead_id: UUID, lead: LeadInbound) -> None:
    """Email a new lead to you. Runs after the response is sent, so it must never raise."""
    settings = get_settings()
    msg = EmailMessage()
    msg["From"] = settings.mail_from
    msg["To"] = settings.notify_email
    msg["Reply-To"] = lead.email
    msg["Subject"] = f"New lead: {' '.join(lead.name.split())}"  # collapse newlines: headers must be one line
    msg.set_content(
        f"Name:    {lead.name}\n"
        f"Email:   {lead.email}\n"
        f"Company: {lead.company or '-'}\n"
        f"Service: {lead.service or 'Not sure yet'}\n"
        f"Budget:  {lead.budget or 'Prefer to discuss'}\n\n"
        f"{lead.message}\n\n"
        f"Lead ID: {lead_id}\n"
    )
    try:
        await aiosmtplib.send(
            msg,
            hostname=settings.smtp_host,
            port=settings.smtp_port,
            username=settings.smtp_user or None,
            password=settings.smtp_password or None,
            start_tls=settings.smtp_starttls,
            timeout=10,
        )
    except Exception:
        logger.exception("Could not send new-lead email for %s", lead_id)
