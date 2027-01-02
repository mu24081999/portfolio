from fastapi import APIRouter, Request, Response
from sqlalchemy import text

from app.db import engine

router = APIRouter(tags=["Health"])


@router.get("/health")
async def health(request: Request, response: Response) -> dict[str, str]:
    checks: dict[str, str] = {}
    try:
        async with engine.connect() as conn:
            await conn.execute(text("SELECT 1"))
        checks["db"] = "ok"
    except Exception:
        checks["db"] = "down"  # f"error: {str(e)}"
    try:
        await request.app.state.redis.ping()
        checks["redis"] = "ok"
    except Exception:
        checks["redis"] = "down"  # f"error: {str(e)}"

    healthy = all(v == "ok" for v in checks.values())
    if not healthy:
        response.status_code = 503
    return {"status": "ok" if healthy else "down", **checks}
