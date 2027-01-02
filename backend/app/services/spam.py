from enum import StrEnum

from app.schemas.lead import LeadInbound

MIN_FILL_MS = 3_000  # a person needs at least a few seconds to fill in the form


class Verdict(StrEnum):
    OK = "ok"
    SUSPECT = "suspect"  # probably a bot: stored as spam so you can double-check it
    BOT = "bot"  # certainly a bot: dropped


def classify(payload: LeadInbound) -> Verdict:
    if payload.website:
        return Verdict.BOT
    if payload.elapsed_ms < MIN_FILL_MS:
        return Verdict.SUSPECT
    return Verdict.OK
