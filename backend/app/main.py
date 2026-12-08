import os
from contextlib import asynccontextmanager
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.core.config import settings
from app.core.database import init_db
from app.ai_engine.training import ml_engine
from app.api.routes import router as routes_router
from app.api.blockages import router as blockages_router
from app.api.audit import router as audit_router
from app.api.fleet import router as fleet_router
from app.api.last_mile import router as last_mile_router
from app.api.websocket import router as ws_router

@asynccontextmanager
async def lifespan(app: FastAPI):
    # Startup tasks
    print("=" * 60)
    print(f"🚀 Launching {settings.PROJECT_NAME}")
    print(f"Tagline: {settings.TAGLINE}")
    print("=" * 60)
    print("[DB] Initializing Database (SQLite fallback active)...")
    init_db()
    print("[AI] Initializing Synthetic ML Pipeline...")
    ml_engine.train_models()
    print("[SYSTEM] Backend ready to serve endpoints.")
    yield
    print("[SYSTEM] Shutting down backend.")

app = FastAPI(
    title=settings.PROJECT_NAME,
    description=settings.TAGLINE,
    version="2.0.0",
    lifespan=lifespan
)

# Enable CORS for React frontend (Vite default dev server on port 5173 / 3000)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Register API routers
app.include_router(routes_router, prefix=settings.API_V1_STR)
app.include_router(blockages_router, prefix=settings.API_V1_STR)
app.include_router(audit_router, prefix=settings.API_V1_STR)
app.include_router(fleet_router, prefix=settings.API_V1_STR)
app.include_router(last_mile_router, prefix=settings.API_V1_STR)
app.include_router(ws_router)

@app.get("/")
def root_status():
    return {
        "status": "ONLINE",
        "system": settings.PROJECT_NAME,
        "tagline": settings.TAGLINE,
        "ml_models_ready": ml_engine.is_trained,
        "corridors_supported": ["Guwahati-Imphal", "Guwahati-Shillong", "Guwahati-Agartala", "Silchar-Aizawl", "Guwahati-Itanagar"]
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("app.main:app", host="0.0.0.0", port=8000, reload=True)
