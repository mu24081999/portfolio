import asyncio
import os
from pathlib import Path

# Point the app at the test database and a separate Redis DB *before* app.config is imported.
# CI sets these itself; locally they fall back to the Docker services.
os.environ.setdefault("DATABASE_URL", "postgresql+asyncpg://app:app@localhost:5433/umarliaqat_test")
os.environ.setdefault("REDIS_URL", "redis://localhost:6379/1")

import pytest
from alembic import command
from alembic.config import Config
from fastapi.testclient import TestClient
from redis import Redis
from sqlalchemy import text
from sqlalchemy.ext.asyncio import create_async_engine
from sqlalchemy.pool import NullPool

from app.config import get_settings
from app.main import app

BACKEND_DIR = Path(__file__).resolve().parents[1]


def run_sql(sql: str) -> list[tuple]:
    """Run SQL on the test DB from a normal (sync) test, using a throwaway connection."""

    async def _run() -> list[tuple]:
        engine = create_async_engine(get_settings().database_url, poolclass=NullPool)
        try:
            async with engine.begin() as conn:
                result = await conn.execute(text(sql))
                return [tuple(row) for row in result] if result.returns_rows else []
        finally:
            await engine.dispose()

    return asyncio.run(_run())


@pytest.fixture(scope="session", autouse=True)
def migrated_db():
    """Once per test run: refuse non-test databases, then apply all migrations."""
    db_name = get_settings().database_url.rsplit("/", 1)[-1]
    assert db_name.endswith("_test"), f"Refusing to run tests against database {db_name!r}"
    command.upgrade(Config(str(BACKEND_DIR / "alembic.ini")), "head")


@pytest.fixture(autouse=True)
def clean_state():
    """Every test starts with empty tables and an empty Redis DB."""
    run_sql("TRUNCATE leads, lead_events")
    Redis.from_url(get_settings().redis_url).flushdb()


@pytest.fixture(autouse=True)
def sent_emails(monkeypatch) -> list:
    """Tests never send real email: the sender is swapped for a fake that records calls."""
    sent = []

    async def fake_notify(lead_id, lead):
        sent.append(lead)

    monkeypatch.setattr("app.routers.public.notify_new_lead", fake_notify)
    return sent


@pytest.fixture
def db():
    return run_sql


@pytest.fixture
def client():
    with TestClient(app) as c:
        yield c
