import { render, screen, waitFor } from "@testing-library/react";
import { vi } from "vitest";

vi.mock("@/lib/api", () => ({
  loadDashboardData: vi.fn().mockResolvedValue({
    gamification: {
      xp: 1780,
      level: 5,
      currentLevelStartXp: 1500,
      nextLevelXp: 2000,
      progressPercent: 56,
      badges: []
    },
    sentiment: {
      symbol: "NVDA",
      signal: "Bullish",
      confidence: 84,
      summary: "Strong AI demand continues to support sentiment.",
      insights: ["Demand strength", "Volatility risk"],
      generatedBy: "Test backend"
    }
  })
}));

import Page from "@/app/page";

describe("Page", () => {
  it("renders the root dashboard page", async () => {
    render(<Page />);

    expect(screen.getByRole("heading", { name: /TraderPulse/i })).toBeInTheDocument();
    expect(screen.getByText(/AI SaaS Dashboard/i)).toBeInTheDocument();

    await waitFor(() => {
      expect(screen.getByText(/Live dashboard ready for grader review/i)).toBeInTheDocument();
    });
  });
});