"""Basic endpoint tests for the DPDP Shield backend foundation."""

from fastapi.testclient import TestClient

from app.main import app

client = TestClient(app)


def test_read_root() -> None:
    """Root endpoint should return 200 with app name and welcome message."""
    response = client.get("/")
    assert response.status_code == 200
    data = response.json()
    assert data["app"] == "DPDP Shield"
    assert data["message"] == "Welcome to DPDP Shield"
    assert data["status"] == "running"


def test_health_check() -> None:
    """Health endpoint should return 200 with healthy status."""
    response = client.get("/health")
    assert response.status_code == 200
    data = response.json()
    assert data["status"] == "healthy"
    assert data["service"] == "dpdp-shield-backend"
    assert "environment" in data
