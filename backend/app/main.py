"""Entry point for the DPDP Shield FastAPI backend."""

from fastapi import FastAPI

app = FastAPI(
    title="DPDP Shield",
    description=(
        "AI-Powered Indian Personal Data Detection, Protection and Redaction Platform. "
        "Initial backend foundation providing health and status endpoints."
    ),
    version="0.1.0",
)


@app.get("/", tags=["Root"])
async def read_root() -> dict[str, str]:
    """Return a welcome message and running status."""
    return {
        "message": "Welcome to DPDP Shield",
        "status": "running",
    }


@app.get("/health", tags=["Health"])
async def health_check() -> dict[str, str]:
    """Return the service health status."""
    return {
        "status": "healthy",
        "service": "dpdp-shield-backend",
    }
