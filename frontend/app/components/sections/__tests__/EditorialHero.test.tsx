import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { EditorialHero } from "~/components/sections/EditorialHero";

vi.mock("motion/react", () => ({
  motion: {
    div: ({ children, ...props }: React.HTMLAttributes<HTMLDivElement>) => (
      <div {...props}>{children}</div>
    ),
    h1: ({ children, ...props }: React.HTMLAttributes<HTMLHeadingElement>) => (
      <h1 {...props}>{children}</h1>
    ),
  },
  useInView: () => true,
}));

vi.mock("lucide-react", () => ({
  CheckCircle2: () => <span data-testid="check-circle-icon" />,
}));

describe("EditorialHero Component", () => {
  it("renders hero headings, sub-copy, and action links", () => {
    render(<EditorialHero />);

    expect(screen.getByText("Learn by Building, Together")).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 1 })).toBeInTheDocument();
    expect(screen.getByText(/Elevate Your Skills/i)).toBeInTheDocument();
    expect(screen.getByText(/Learn in live cohorts/i)).toBeInTheDocument();

    const exploreLink = screen.getByRole("link", { name: /Explore the cohorts/i });
    expect(exploreLink).toBeInTheDocument();
    expect(exploreLink).toHaveAttribute("href", "#programs");

    const howItWorksLink = screen.getByRole("link", { name: /See how it works/i });
    expect(howItWorksLink).toBeInTheDocument();
    expect(howItWorksLink).toHaveAttribute("href", "#how-it-works");
  });

  it("renders the interactive learning map visual card", () => {
    render(<EditorialHero />);

    expect(screen.getByText(/Your Learning Map/i)).toBeInTheDocument();
    expect(screen.getByText("Progress, in practice.")).toBeInTheDocument();
    expect(screen.getByText("Build something real")).toBeInTheDocument();
    expect(screen.getByText("Project momentum")).toBeInTheDocument();
  });

  it("renders enrollment status notice", () => {
    render(<EditorialHero />);
    expect(screen.getByText(/Cohort enrollment is currently closed\./i)).toBeInTheDocument();
    expect(screen.queryByRole("link", { name: /cohort updates/i })).not.toBeInTheDocument();
  });
});
