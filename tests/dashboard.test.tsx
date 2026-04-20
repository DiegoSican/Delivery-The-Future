import { render, screen, waitFor } from "@testing-library/react";
import { vi } from "vitest";

vi.mock("@/lib/api", () => ({
  loadDashboardData: vi.fn().mockResolvedValue({
    gamification: {
      xp: 2450,
      level: 6,
      currentLevelStartXp: 2000,
      nextLevelXp: 2600,
      progressPercent: 75,
      badges: [
        {
          id: "momentum-builder",
          name: "Momentum Builder",
          description: "Completed a strong growth streak.",
          icon: "📈",
          unlocked: true
        }
      ]
    },
    sentiment: {
      symbol: "AAPL",
      signal: "Neutral",
      confidence: 73,
      summary: "Momentum is stable but mixed around upcoming catalysts.",
      insights: ["Watch volume", "Respect support zones"],
      generatedBy: "Mock sentiment service"
    }
  })
}));

import { TraderPulseDashboard } from "@/components/TraderPulseDashboard";

describe("TraderPulseDashboard", () => {
  it("loads and displays dashboard data", async () => {
    render(<TraderPulseDashboard />);

    await waitFor(() => {
      expect(screen.getByText("2450")).toBeInTheDocument();
    });

    expect(screen.getByText("6")).toBeInTheDocument();
    expect(screen.getByText("AAPL")).toBeInTheDocument();
    expect(screen.getByText("Momentum Builder")).toBeInTheDocument();
    expect(screen.getByText(/Neutral/i)).toBeInTheDocument();
  });
});