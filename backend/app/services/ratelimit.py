import logging

from redis.asyncio import Redis
from redis.exceptions import RedisError

logger = logging.getLogger(__name__)


async def allow(redis: Redis, key: str, limit: int, window_s: int) -> bool:
    """Fixed window: allow at most `limit` hits per `window_s` seconds for `key`."""
    try:
        async with redis.pipeline(transaction=True) as pipe:
            pipe.incr(key)
            pipe.expire(key, window_s, nx=True)  # start the window on the first hit only
            count, _ = await pipe.execute()
    except RedisError:
        # Fail open: losing a real lead is worse than letting some spam through.
        logger.exception("Rate limiter unavailable; allowing request")
        return True
    return count <= limit
