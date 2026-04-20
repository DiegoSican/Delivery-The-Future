from fastapi import APIRouter, Query
from app.models import SentimentResponse
from app.services.sentiment import get_sentiment_for_symbol

router = APIRouter(prefix="/api/v1", tags=["sentiment"])


@router.get("/sentiment", response_model=SentimentResponse)
def read_sentiment(
    symbol: str = Query(default="NVDA", min_length=1, max_length=10)
) -> SentimentResponse:
    return get_sentiment_for_symbol(symbol)