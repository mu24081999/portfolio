from typing import Annotated, Literal

from pydantic import BaseModel, BeforeValidator, ConfigDict, EmailStr, Field


def _blank_to_none(value: object) -> object:
    """An unselected <select> or empty input sends "": store that as "not provided"."""
    if isinstance(value, str) and not value.strip():
        return None
    return value


OptionalText = Annotated[str | None, BeforeValidator(_blank_to_none)]


class LeadInbound(BaseModel):
    """What the contact form sends to POST /v1/leads/inbound."""

    model_config = ConfigDict(str_strip_whitespace=True, extra="forbid")

    name: str = Field(min_length=1, max_length=120)
    email: EmailStr
    company: OptionalText = Field(default=None, max_length=200)
    service: OptionalText = Field(default=None, max_length=100)
    budget: OptionalText = Field(default=None, max_length=50)
    message: str = Field(min_length=1, max_length=5000)

    # Where the visitor came from (optional, used for triage later)
    page: OptionalText = Field(default=None, max_length=300)
    referrer: OptionalText = Field(default=None, max_length=500)
    utm_source: OptionalText = Field(default=None, max_length=100)
    utm_medium: OptionalText = Field(default=None, max_length=100)
    utm_campaign: OptionalText = Field(default=None, max_length=100)

    # Spam signals
    website: str = Field(default="", max_length=200)  # honeypot: hidden input that humans leave empty
    elapsed_ms: int = Field(ge=0, le=86_400_000)  # ms between the form appearing and submit (browser clock)


class InboundAck(BaseModel):
    status: Literal["received"] = "received"
