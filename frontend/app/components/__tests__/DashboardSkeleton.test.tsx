import { describe, it, expect } from "vitest";
import { render } from "@testing-library/react";
import { DashboardSkeleton, CourseCardsSkeleton } from "~/components/DashboardSkeleton";

describe("DashboardSkeleton Components", () => {
  it("renders full dashboard skeleton structure with pulse animations", () => {
    const { container } = render(<DashboardSkeleton />);
    expect(container.firstChild).toHaveClass("min-h-screen", "bg-background");
    const pulseElements = container.querySelectorAll(".animate-pulse");
    expect(pulseElements.length).toBeGreaterThan(5);
  });

  it("renders course cards skeleton grid with 3 cards", () => {
    const { container } = render(<CourseCardsSkeleton />);
    expect(container.firstChild).toHaveClass("grid", "grid-cols-1", "md:grid-cols-2", "lg:grid-cols-3");
    const cards = container.querySelectorAll(".rounded-2xl");
    expect(cards.length).toBe(3);
  });
});
