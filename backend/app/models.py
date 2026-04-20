from pydantic import BaseModel


class HealthResponse(BaseModel):
    status: str
    service: str
    environment: str


class Badge(BaseModel):
    id: str
    name: str
    description: str
    icon: str
    unlocked: bool


class GamificationSummary(BaseModel):
    xp: int
    level: int
    currentLevelStartXp: int
    nextLevelXp: int
    progressPercent: int
    badges: list[Badge]


class SentimentResponse(BaseModel):
    symbol: str
    signal: str
    confidence: int
    summary: str
    insights: list[str]
    generatedBy: str