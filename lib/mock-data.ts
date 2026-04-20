import type { DashboardData } from "@/lib/types";

export const fallbackDashboardData: DashboardData = {
  gamification: {
    xp: 1780,
    level: 5,
    currentLevelStartXp: 1500,
    nextLevelXp: 2000,
    progressPercent: 56,
    badges: [
      {
        id: "first-signal",
        name: "First Signal",
        description: "Generated the first market insight successfully.",
        icon: "⚡",
        unlocked: true
      },
      {
        id: "streak-7",
        name: "7-Day Streak",
        description: "Returned to TraderPulse for 7 consecutive days.",
        icon: "🔥",
        unlocked: true
      },
      {
        id: "risk-aware",
        name: "Risk Aware",
        description: "Reviewed portfolio risk guidance before trading.",
        icon: "🛡️",
        unlocked: true
      },
      {
        id: "elite-analyst",
        name: "Elite Analyst",
        description: "Reach level 6 to unlock this advanced badge.",
        icon: "🏆",
        unlocked: false
      }
    ]
  },
  sentiment: {
    symbol: "NVDA",
    signal: "Bullish",
    confidence: 84,
    summary:
      "Momentum remains constructive with strong demand for AI infrastructure, while short-term volatility still requires disciplined risk management.",
    insights: [
      "Cloud and AI themes continue to support upside sentiment.",
      "Volatility can expand around earnings and macro headlines.",
      "A clear stop-loss plan remains important for retail traders."
    ],
    generatedBy: "FastAPI deterministic fallback"
  }
};