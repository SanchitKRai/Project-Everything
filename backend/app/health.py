"""Explicit liveness and database readiness contracts."""
from typing import Literal

from pydantic import BaseModel, ConfigDict


class LiveHealth(BaseModel):
    model_config = ConfigDict(extra="forbid")
    status: Literal["ok"] = "ok"
    service: Literal["cortex-api"] = "cortex-api"
    mode: Literal["foundation"] = "foundation"
    model_egress: Literal["disabled"] = "disabled"


class ReadyHealth(BaseModel):
    model_config = ConfigDict(extra="forbid")
    status: Literal["ready", "not_ready"]
    database: Literal["up", "down", "not_configured"]


def database_is_ready(url: str, timeout_seconds: int) -> bool:
    """Bound the connection and statement; never expose DSN or exception details."""
    import psycopg

    try:
        with psycopg.connect(
            url,
            connect_timeout=timeout_seconds,
            options=f"-c statement_timeout={timeout_seconds * 1000}",
        ) as conn, conn.cursor() as cursor:
            cursor.execute("SELECT 1")
            return cursor.fetchone() == (1,)
    except psycopg.Error:
        return False
