"""No database or provider network required for unit tests."""
from fastapi.testclient import TestClient

from app.config import Settings
from app.main import create_app


def test_liveness_reports_foundation_and_disabled_egress():
    client = TestClient(create_app(Settings()))
    response = client.get("/healthz")
    assert response.status_code == 200
    assert response.json() == {
        "status": "ok",
        "service": "cortex-api",
        "mode": "foundation",
        "model_egress": "disabled",
    }


def test_readiness_without_db_is_unavailable():
    client = TestClient(create_app(Settings()))
    response = client.get("/readyz")
    assert response.status_code == 503
    assert response.json() == {"status": "not_ready", "database": "not_configured"}


def test_ready_probe():
    calls = []

    def probe(url: str, timeout: int) -> bool:
        calls.append((url, timeout))
        return True

    config = Settings(database_url="postgresql://synthetic.invalid/cortex")
    client = TestClient(create_app(config, probe))
    response = client.get("/readyz")
    assert response.status_code == 200
    assert response.json() == {"status": "ready", "database": "up"}
    assert calls == [(config.database_url, 3)]


def test_unavailable_probe_does_not_leak_connection_string():
    config = Settings(database_url="postgresql://example:placeholder@synthetic.invalid/cortex")
    client = TestClient(create_app(config, lambda *_: False))
    response = client.get("/readyz")
    assert response.status_code == 503
    assert response.json() == {"status": "not_ready", "database": "down"}
    assert "placeholder" not in response.text


def test_no_clinical_upload_endpoint_before_security_gate():
    client = TestClient(create_app(Settings()))
    assert client.post("/api/v1/documents").status_code == 404


def test_config_reads_database_url_without_default(monkeypatch):
    monkeypatch.delenv("DATABASE_URL", raising=False)
    assert Settings.from_env().database_url is None
    monkeypatch.setenv("DATABASE_URL", "postgresql://synthetic.invalid/cortex")
    assert Settings.from_env().database_url == "postgresql://synthetic.invalid/cortex"


def test_database_driver_error_is_fail_closed(monkeypatch):
    import psycopg

    from app.health import database_is_ready

    def fail(*_args, **_kwargs):
        raise psycopg.OperationalError("synthetic connection error with private details")

    monkeypatch.setattr(psycopg, "connect", fail)
    assert database_is_ready("postgresql://synthetic.invalid/cortex", 3) is False
