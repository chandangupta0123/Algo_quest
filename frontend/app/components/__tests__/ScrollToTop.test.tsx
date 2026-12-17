import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ScrollToTop } from "~/components/ScrollToTop";

vi.mock("lucide-react", () => ({
  ChevronUp: () => <span data-testid="chevron-up-icon" />,
}));

describe("ScrollToTop Component", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("renders scroll to top button with accessible label", () => {
    render(<ScrollToTop />);
    const button = screen.getByRole("button", { name: "Scroll to top" });
    expect(button).toBeInTheDocument();
  });

  it("becomes visible when scrolled past threshold (> 400px)", () => {
    render(<ScrollToTop />);
    const button = screen.getByRole("button", { name: "Scroll to top" });

    expect(button).toHaveClass("opacity-0");

    // Simulate window scroll
    window.scrollY = 500;
    fireEvent.scroll(window);

    expect(button).toHaveClass("opacity-100");
  });

  it("calls window.scrollTo with top: 0 and smooth behavior when clicked", async () => {
    const user = userEvent.setup();
    const scrollToMock = vi.fn();
    window.scrollTo = scrollToMock;

    render(<ScrollToTop />);
    const button = screen.getByRole("button", { name: "Scroll to top" });

    await user.click(button);

    expect(scrollToMock).toHaveBeenCalledWith({ top: 0, behavior: "smooth" });
  });
});
