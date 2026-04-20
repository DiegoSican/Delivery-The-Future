from fastapi import APIRouter
from app.models import GamificationSummary
from app.services.gamification import get_gamification_summary

router = APIRouter(prefix="/api/v1/gamification", tags=["gamification"])


@router.get("/summary", response_model=GamificationSummary)
def read_gamification_summary() -> GamificationSummary:
    return get_gamification_summary()