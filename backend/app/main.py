from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.config import settings
from app.routers.gamification import router as gamification_router
from app.routers.health import router as health_router
from app.routers.sentiment import router as sentiment_router

app = FastAPI(
    title=settings.app_name,
    version="1.0.0",
    description="TraderPulse backend API for sentiment and gamification"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        settings.frontend_origin,
        "http://localhost:3000",
        "https://your-vercel-app.vercel.app"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(health_router)
app.include_router(gamification_router)
app.include_router(sentiment_router)