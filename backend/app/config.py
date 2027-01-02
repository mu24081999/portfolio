from functools import lru_cache
from typing import Self

from pydantic import model_validator
from pydantic_settings import BaseSettings, SettingsConfigDict

DEV_IP_HASH_SECRET = "dev_ip_hash_secret"


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=".env", env_file_encoding="utf-8", extra="ignore")

    env: str = "development"
    database_url: str = "postgresql+asyncpg://app:app@localhost:5433/umarliaqat"
    redis_url: str = "redis://localhost:6379/0"
    cors_origins: list[str] = ["*"]

    # leads
    ip_hash_secret: str = DEV_IP_HASH_SECRET
    inbound_rate_limit: int = 5  # submissions per IP per hour

    # Email (Mailpit in development)
    smtp_host: str = "localhost"
    smtp_port: int = 1025
    smtp_user: str = ""
    smtp_password: str = ""
    smtp_starttls: bool = False
    mail_from: str = "Umar Liaqat Site <noreply@umarliaqat.com>"
    notify_email: str = "mu24081999@gmail.com"

    @model_validator(mode="after")
    def require_real_secrets_in_production(self) -> Self:
        if self.env == "production":
            if self.ip_hash_secret == DEV_IP_HASH_SECRET:
                raise ValueError("ip_hash_secret must be set in production")
        return self


@lru_cache
def get_settings() -> Settings:
    return Settings()
