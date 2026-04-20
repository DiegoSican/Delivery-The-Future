export type Badge = {
  id: string;
  name: string;
  description: string;
  icon: string;
  unlocked: boolean;
};

export type GamificationSummary = {
  xp: number;
  level: number;
  currentLevelStartXp: number;
  nextLevelXp: number;
  progressPercent: number;
  badges: Badge[];
};

export type SentimentResponse = {
  symbol: string;
  signal: "Bullish" | "Neutral" | "Bearish";
  confidence: number;
  summary: string;
  insights: string[];
  generatedBy: string;
};

export type DashboardData = {
  gamification: GamificationSummary;
  sentiment: SentimentResponse;
};