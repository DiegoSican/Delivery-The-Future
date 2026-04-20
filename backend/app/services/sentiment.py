from app.models import SentimentResponse


def get_sentiment_for_symbol(symbol: str) -> SentimentResponse:
    normalized = symbol.upper()

    presets: dict[str, SentimentResponse] = {
        "NVDA": SentimentResponse(
            symbol="NVDA",
            signal="Bullish",
            confidence=84,
            summary="Momentum remains constructive with strong AI infrastructure demand, but traders should still respect volatility around major catalysts.",
            insights=[
                "AI infrastructure remains a strong narrative driver.",
                "Risk management matters around earnings and macro news.",
                "Upside momentum is intact while trend support holds.",
            ],
            generatedBy="FastAPI deterministic fallback",
        ),
        "AAPL": SentimentResponse(
            symbol="AAPL",
            signal="Neutral",
            confidence=73,
            summary="Price action looks stable, though conviction remains moderate ahead of the next major catalyst.",
            insights=[
                "Watch reaction near support and resistance levels.",
                "Momentum is not weak, but it is less explosive.",
                "Volume confirmation would improve conviction.",
            ],
            generatedBy="FastAPI deterministic fallback",
        ),
        "TSLA": SentimentResponse(
            symbol="TSLA",
            signal="Bearish",
            confidence=68,
            summary="Volatility remains elevated and short-term pressure may persist until the market receives clearer directional confirmation.",
            insights=[
                "Expect wider swings and faster sentiment shifts.",
                "Confirmation is needed before increasing exposure.",
                "Position sizing should remain disciplined.",
            ],
            generatedBy="FastAPI deterministic fallback",
        ),
    }

    return presets.get(
        normalized,
        SentimentResponse(
            symbol=normalized,
            signal="Neutral",
            confidence=70,
            summary="This starter backend returns a stable demo response so the lab can compile, deploy, and be graded reliably.",
            insights=[
                "Replace this service with a real AI provider later.",
                "Keep secrets in environment variables.",
                "Maintain stable JSON contracts between frontend and backend.",
            ],
            generatedBy="FastAPI deterministic fallback",
        ),
    )