import { render, screen } from "@testing-library/react";
import { BadgeList } from "@/components/BadgeList";

describe("BadgeList", () => {
  it("renders badges and their status", () => {
    render(
      <BadgeList
        badges={[
          {
            id: "1",
            name: "First Signal",
            description: "Created the first insight.",
            icon: "⚡",
            unlocked: true
          },
          {
            id: "2",
            name: "Elite Analyst",
            description: "Reach a higher level to unlock.",
            icon: "🏆",
            unlocked: false
          }
        ]}
      />
    );

    expect(screen.getByText("First Signal")).toBeInTheDocument();
    expect(screen.getByText("Elite Analyst")).toBeInTheDocument();
    expect(screen.getByText("Unlocked")).toBeInTheDocument();
    expect(screen.getByText("Locked")).toBeInTheDocument();
  });
});