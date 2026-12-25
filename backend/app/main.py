"""Entry point for the DPDP Shield FastAPI backend."""

import os

from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException, Request
from fastapi.responses import JSONResponse

load_dotenv()

APP_NAME = os.getenv("APP_NAME", "DPDP Shield")
APP_ENV = os.getenv("APP_ENV", "development")

app = FastAPI(
    title=APP_NAME,
    description=(
        "AI-Powered Indian Personal Data Detection, Protection and Redaction Platform. "
        "Initial backend foundation providing status and health endpoints."
    ),
    version="0.1.0",
    docs_url="/docs",
)


@app.exception_handler(HTTPException)
async def http_exception_handler(
    _request: Request, exc: HTTPException
) -> JSONResponse:
    """Return structured JSON for HTTP errors."""
    return JSONResponse(
        status_code=exc.status_code,
        content={
            "error": "http_error",
            "detail": exc.detail,
        },
    )


@app.exception_handler(Exception)
async def unhandled_exception_handler(
    _request: Request, _exc: Exception
) -> JSONResponse:
    """Return a safe generic response for unexpected server errors."""
    return JSONResponse(
        status_code=500,
        content={
            "error": "internal_server_error",
            "detail": "An unexpected error occurred.",
        },
    )


@app.get("/", tags=["Root"])
async def read_root() -> dict[str, str]:
    """Return application name, welcome message, and running status."""
    return {
        "app": APP_NAME,
        "message": "Welcome to DPDP Shield",
        "status": "running",
    }


@app.get("/health", tags=["Health"])
async def health_check() -> dict[str, str]:
    """Return the service health status."""
    return {
        "status": "healthy",
        "service": "dpdp-shield-backend",
        "environment": APP_ENV,
    }
