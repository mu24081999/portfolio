from functools import lru_cache

from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=".env", env_file_encoding="utf-8",extra="ignore")

    env: str = "development"
    database_url: str = "postgresql+asyncpg://app:app@localhost:5433/umarliaqat"
    redis_url: str = "redis://localhost:6379/0"
    cors_origins: list[str] = ["*"]

@lru_cache
def get_settings() -> Settings:
    return Settings()