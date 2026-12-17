import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { CTASection } from "~/components/sections/CTASection";

vi.mock("~/components/animations", () => ({
  ScrollReveal: ({ children }: { children: React.ReactNode }) => <>{children}</>,
}));

vi.mock("~/lib/analytics", () => ({
  AnalyticsEvent: { CTA_CLICKED: "cta_clicked" },
  track: vi.fn(),
}));

vi.mock("lucide-react", () => ({
  ArrowRight: () => <span data-testid="arrow-right-icon" />,
}));

import { track } from "~/lib/analytics";

describe("CTASection Component", () => {
  it("renders default title, description and button text", () => {
    render(<CTASection />);
    expect(screen.getByRole("heading", { name: "Ready to Transform Your Career?" })).toBeInTheDocument();
    expect(
      screen.getByText(/Join thousands of professionals who have accelerated their careers/i)
    ).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /Get Started Today/i })).toBeInTheDocument();
  });

  it("renders custom title, description, buttonText and href props", () => {
    render(
      <CTASection
        title="Custom Call to Action"
        description="Custom description goes here"
        buttonText="Enroll Now"
        href="/signup"
      />
    );

    expect(screen.getByRole("heading", { name: "Custom Call to Action" })).toBeInTheDocument();
    expect(screen.getByText("Custom description goes here")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /Enroll Now/i })).toBeInTheDocument();
    
    const link = screen.getByRole("button", { name: /Enroll Now/i }).closest("a");
    expect(link).toHaveAttribute("href", "/signup");
  });

  it("tracks analytics event when the CTA button link is clicked", async () => {
    const user = userEvent.setup();
    render(<CTASection buttonText="Join Cohort" href="#cohorts" />);

    const button = screen.getByRole("button", { name: /Join Cohort/i });
    await user.click(button);

    expect(track).toHaveBeenCalledWith(
      "cta_clicked",
      expect.objectContaining({
        cta: "primary",
        location: "cta_section",
        label: "Join Cohort",
      })
    );
  });
});
