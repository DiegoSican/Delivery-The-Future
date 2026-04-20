import { fallbackDashboardData } from "@/lib/mock-data";
import type { DashboardData, GamificationSummary, SentimentResponse } from "@/lib/types";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL?.replace(/\/$/, "") || "http://localhost:8000";

async function fetchJson<T>(path: string): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json"
    },
    cache: "no-store"
  });

  if (!response.ok) {
    throw new Error(`Request failed: ${response.status}`);
  }

  return (await response.json()) as T;
}

export async function loadDashboardData(): Promise<DashboardData> {
  try {
    const [gamification, sentiment] = await Promise.all([
      fetchJson<GamificationSummary>("/api/v1/gamification/summary"),
      fetchJson<SentimentResponse>("/api/v1/sentiment?symbol=NVDA")
    ]);

    return {
      gamification,
      sentiment
    };
  } catch (error) {
    console.error("Falling back to local dashboard data:", error);
    return fallbackDashboardData;
  }
}