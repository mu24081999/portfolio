from app.config import get_settings

URL = "/v1/leads/inbound"
VALID = {
    "name": "Ada Lovelace",
    "email": "ada@example.com",
    "company": "Analytical Engines",
    "service": "AI Automation & Chatbots",
    "budget": "$5k – $15k",
    "message": "We need a chatbot that answers questions about our products.",
    "website": "",
    "elapsed_ms": 12_000,
}


def lead(**overrides) -> dict:
    return {**VALID, **overrides}


def test_valid_lead_is_stored_and_emailed(client, db, sent_emails):
    r = client.post(URL, json=lead())

    assert r.status_code == 202
    assert r.json() == {"status": "received"}
    assert db("SELECT name, email, source, status FROM leads") == [
        ("Ada Lovelace", "ada@example.com", "contact_form", "new")
    ]
    assert db("SELECT type FROM lead_events") == [("created",)]
    assert len(sent_emails) == 1


def test_blank_optional_fields_are_stored_as_null(client, db):
    client.post(URL, json=lead(company="  ", service="", budget=""))
    assert db("SELECT company, service, budget FROM leads") == [(None, None, None)]


def test_raw_ip_is_never_stored(client, db):
    client.post(URL, json=lead(), headers={"user-agent": "pytest"})
    ip_hash, meta = db("SELECT meta->>'ip_hash', meta::text FROM leads")[0]
    assert len(ip_hash) == 64
    assert "testclient" not in meta  # the IP TestClient uses


def test_honeypot_is_dropped_silently(client, db, sent_emails):
    r = client.post(URL, json=lead(website="http://spam.example"))
    assert r.status_code == 202  # same answer as a real success
    assert db("SELECT count(*) FROM leads") == [(0,)]
    assert sent_emails == []


def test_too_fast_is_stored_as_spam_without_email(client, db, sent_emails):
    client.post(URL, json=lead(elapsed_ms=800))
    assert db("SELECT status FROM leads") == [("spam",)]
    assert sent_emails == []


def test_invalid_input_is_rejected(client, db):
    r = client.post(URL, json=lead(email="not-an-email", name=""))
    assert r.status_code == 422
    assert {err["loc"][-1] for err in r.json()["detail"]} == {"email", "name"}
    assert db("SELECT count(*) FROM leads") == [(0,)]


def test_unknown_fields_are_rejected(client):
    r = client.post(URL, json=lead(is_admin=True))
    assert r.status_code == 422


def test_rate_limit(client):
    limit = get_settings().inbound_rate_limit
    codes = [client.post(URL, json=lead()).status_code for _ in range(limit + 1)]
    assert codes == [202] * limit + [429]
