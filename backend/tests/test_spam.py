from app.schemas.lead import LeadInbound
from app.services.spam import Verdict, classify


def make(**overrides) -> LeadInbound:
    data = {"name": "Ada", "email": "ada@example.com", "message": "Hi", "elapsed_ms": 10_000}
    return LeadInbound(**{**data, **overrides})


def test_classify():
    assert classify(make()) is Verdict.OK
    assert classify(make(elapsed_ms=500)) is Verdict.SUSPECT
    assert classify(make(website="x")) is Verdict.BOT
