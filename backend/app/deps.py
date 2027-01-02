from typing import Annotated

from fastapi import Depends, Request
from redis.asyncio import Redis
from sqlalchemy.ext.asyncio import AsyncSession

from app.config import Settings, get_settings
from app.db import get_session


def get_redis(request: Request) -> Redis:
    return request.app.state.redis


def get_client_ip(request: Request) -> str:
    # Behind the production proxy this needs proxy headers turned on (set up at deploy time).
    return request.client.host if request.client else "unknown"


SessionDep = Annotated[AsyncSession, Depends(get_session)]
RedisDep = Annotated[Redis, Depends(get_redis)]
SettingsDep = Annotated[Settings, Depends(get_settings)]
ClientIpDep = Annotated[str, Depends(get_client_ip)]
