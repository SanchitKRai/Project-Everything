"""Foundation API; clinical ingestion and model calls are deliberately absent."""
from collections.abc import Callable

from fastapi import FastAPI, Response, status

from app.config import Settings
from app.health import LiveHealth, ReadyHealth, database_is_ready


def create_app(
    settings: Settings | None = None,
    database_probe: Callable[[str, int], bool] = database_is_ready,
) -> FastAPI:
    config = settings if settings is not None else Settings.from_env()
    api = FastAPI(title="Cortex API", version="0.1.0")

    @api.get("/healthz", response_model=LiveHealth)
    def liveness() -> LiveHealth:
        return LiveHealth()

    @api.get(
        "/readyz",
        response_model=ReadyHealth,
        responses={503: {"model": ReadyHealth, "description": "Database unavailable"}},
    )
    def readiness(response: Response) -> ReadyHealth:
        if not config.database_url:
            response.status_code = status.HTTP_503_SERVICE_UNAVAILABLE
            return ReadyHealth(status="not_ready", database="not_configured")
        if not database_probe(config.database_url, config.database_timeout_seconds):
            response.status_code = status.HTTP_503_SERVICE_UNAVAILABLE
            return ReadyHealth(status="not_ready", database="down")
        return ReadyHealth(status="ready", database="up")

    return api


app = create_app()
