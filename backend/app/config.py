"""Environment-only runtime configuration with no embedded secrets."""
import os
from dataclasses import dataclass


@dataclass(frozen=True)
class Settings:
    database_url: str | None = None
    database_timeout_seconds: int = 3

    @classmethod
    def from_env(cls) -> "Settings":
        return cls(database_url=os.environ.get("DATABASE_URL") or None)
