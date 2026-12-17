import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { Section } from "~/components/ui/Section";

describe("Section Component", () => {
  it("renders children correctly within a semantic section tag", () => {
    render(<Section>Section Body</Section>);
    const section = screen.getByText("Section Body");
    expect(section.tagName.toLowerCase()).toBe("section");
  });

  it("applies default variant (bg-background) and default padding (lg)", () => {
    const { container } = render(<Section>Default Section</Section>);
    expect(container.firstChild).toHaveClass("bg-background", "py-20", "lg:py-28");
  });

  it("applies muted variant", () => {
    const { container } = render(<Section variant="muted">Muted Section</Section>);
    expect(container.firstChild).toHaveClass("bg-surface-1");
  });

  it("applies gradient variant", () => {
    const { container } = render(<Section variant="gradient">Gradient Section</Section>);
    expect(container.firstChild).toHaveClass("gradient-bg", "text-white");
  });

  it("applies dark variant", () => {
    const { container } = render(<Section variant="dark">Dark Section</Section>);
    expect(container.firstChild).toHaveClass("bg-[#020617]", "text-white");
  });

  it("applies sm padding", () => {
    const { container } = render(<Section padding="sm">Small Padding</Section>);
    expect(container.firstChild).toHaveClass("py-12");
  });

  it("applies md padding", () => {
    const { container } = render(<Section padding="md">Medium Padding</Section>);
    expect(container.firstChild).toHaveClass("py-16");
  });

  it("merges custom className with section styles", () => {
    const { container } = render(<Section className="custom-section">Custom Section</Section>);
    expect(container.firstChild).toHaveClass("custom-section");
  });
});
