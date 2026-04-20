import { render, screen } from "@testing-library/react";
import { ProgressBar } from "@/components/ProgressBar";

describe("ProgressBar", () => {
  it("renders accessible progress information", () => {
    render(<ProgressBar label="Level progress" value={420} max={500} />);

    const progressbar = screen.getByRole("progressbar", { name: /Level progress/i });

    expect(progressbar).toBeInTheDocument();
    expect(progressbar).toHaveAttribute("aria-valuenow", "420");
    expect(progressbar).toHaveAttribute("aria-valuemax", "500");
    expect(screen.getByText("84% to next level")).toBeInTheDocument();
  });
});