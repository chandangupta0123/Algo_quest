import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen, fireEvent, act } from "@testing-library/react";
import { TestimonialsCarousel } from "~/components/sections/TestimonialsCarousel";

vi.mock("~/components/animations", () => ({
  ScrollReveal: ({ children }: { children: React.ReactNode }) => <>{children}</>,
}));

vi.mock("lucide-react", () => ({
  ChevronLeft: () => <span data-testid="chevron-left" />,
  ChevronRight: () => <span data-testid="chevron-right" />,
  Star: () => <span data-testid="star-icon" />,
}));

describe("TestimonialsCarousel Component", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("renders carousel header and ratings", () => {
    render(<TestimonialsCarousel />);
    expect(screen.getByText("Learning Is Better With a Community")).toBeInTheDocument();
    expect(screen.getByText(/Real learners\./i)).toBeInTheDocument();
    expect(screen.getAllByText("4.6/5").length).toBeGreaterThan(0);
    expect(screen.getAllByText("Average learner rating").length).toBeGreaterThan(0);
  });

  it("renders navigation controls (prev, next, pagination dots)", () => {
    render(<TestimonialsCarousel />);
    expect(screen.getByRole("button", { name: "Previous testimonial" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Next testimonial" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Go to testimonial 1" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Go to testimonial 2" })).toBeInTheDocument();
  });

  it("navigates forward when Next button is clicked", () => {
    render(<TestimonialsCarousel />);
    const nextButton = screen.getByRole("button", { name: "Next testimonial" });
    const dot2 = screen.getByRole("button", { name: "Go to testimonial 2" });

    expect(dot2).not.toHaveAttribute("aria-current", "true");

    fireEvent.click(nextButton);

    expect(dot2).toHaveAttribute("aria-current", "true");
  });

  it("navigates backward when Previous button is clicked (wrapping around)", () => {
    render(<TestimonialsCarousel />);
    const prevButton = screen.getByRole("button", { name: "Previous testimonial" });
    const lastDot = screen.getByRole("button", { name: "Go to testimonial 5" });

    expect(lastDot).not.toHaveAttribute("aria-current", "true");

    fireEvent.click(prevButton);

    expect(lastDot).toHaveAttribute("aria-current", "true");
  });

  it("navigates directly when a pagination dot is clicked", () => {
    render(<TestimonialsCarousel />);
    const dot3 = screen.getByRole("button", { name: "Go to testimonial 3" });

    fireEvent.click(dot3);

    expect(dot3).toHaveAttribute("aria-current", "true");
  });

  it("supports keyboard arrow navigation (ArrowRight and ArrowLeft)", () => {
    render(<TestimonialsCarousel />);
    const slider = screen.getByRole("group", { name: "Testimonials slider" });

    fireEvent.keyDown(slider, { key: "ArrowRight" });
    expect(screen.getByRole("button", { name: "Go to testimonial 2" })).toHaveAttribute("aria-current", "true");

    fireEvent.keyDown(slider, { key: "ArrowLeft" });
    expect(screen.getByRole("button", { name: "Go to testimonial 1" })).toHaveAttribute("aria-current", "true");
  });

  it("auto-advances slides periodically unless paused by mouse hover", () => {
    render(<TestimonialsCarousel />);
    const dot1 = screen.getByRole("button", { name: "Go to testimonial 1" });
    const dot2 = screen.getByRole("button", { name: "Go to testimonial 2" });

    expect(dot1).toHaveAttribute("aria-current", "true");

    act(() => {
      vi.advanceTimersByTime(5000);
    });

    expect(dot2).toHaveAttribute("aria-current", "true");

    const slider = screen.getByRole("group", { name: "Testimonials slider" });
    fireEvent.mouseEnter(slider);

    act(() => {
      vi.advanceTimersByTime(5000);
    });

    // Should remain on testimonial 2 while hovered
    expect(dot2).toHaveAttribute("aria-current", "true");
  });
});
