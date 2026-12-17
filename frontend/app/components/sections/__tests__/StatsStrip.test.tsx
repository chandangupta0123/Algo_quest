import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { StatsStrip } from "~/components/sections/StatsStrip";

vi.mock("~/components/animations", () => ({
  ScrollReveal: ({ children }: { children: React.ReactNode }) => <>{children}</>,
  AnimatedCounter: ({ value, suffix }: { value: number; suffix?: string }) => (
    <span data-testid="counter">{value}{suffix}</span>
  ),
}));

describe("StatsStrip Component", () => {
  it("renders all four platform statistical metrics with correct labels and values", () => {
    render(<StatsStrip />);

    expect(screen.getByText("Students Enrolled")).toBeInTheDocument();
    expect(screen.getByText("Completion Rate")).toBeInTheDocument();
    expect(screen.getByText("Companies Hiring")).toBeInTheDocument();
    expect(screen.getByText("Learner Rating")).toBeInTheDocument();

    expect(screen.getByText("1000+")).toBeInTheDocument();
    expect(screen.getByText("90%")).toBeInTheDocument();
    expect(screen.getByText("10+")).toBeInTheDocument();
    expect(screen.getByText("4.5/5")).toBeInTheDocument();
  });

  it("renders semantic section with accessible label", () => {
    render(<StatsStrip />);
    const section = screen.getByRole("region", { name: "Platform statistics" });
    expect(section).toBeInTheDocument();
  });
});
