import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { Container } from "~/components/ui/Container";

describe("Container Component", () => {
  it("renders children correctly", () => {
    render(<Container>Container Content</Container>);
    expect(screen.getByText("Container Content")).toBeInTheDocument();
  });

  it("applies default lg size styles", () => {
    const { container } = render(<Container>Default Container</Container>);
    expect(container.firstChild).toHaveClass("max-w-7xl", "mx-auto", "w-full");
  });

  it("applies sm size styles", () => {
    const { container } = render(<Container size="sm">Small Container</Container>);
    expect(container.firstChild).toHaveClass("max-w-3xl");
  });

  it("applies md size styles", () => {
    const { container } = render(<Container size="md">Medium Container</Container>);
    expect(container.firstChild).toHaveClass("max-w-5xl");
  });

  it("applies xl size styles", () => {
    const { container } = render(<Container size="xl">Extra Large Container</Container>);
    expect(container.firstChild).toHaveClass("max-w-[1400px]");
  });

  it("applies full size styles", () => {
    const { container } = render(<Container size="full">Full Width Container</Container>);
    expect(container.firstChild).toHaveClass("max-w-full");
  });

  it("merges custom className with default padding and layout classes", () => {
    const { container } = render(<Container className="custom-container">Custom</Container>);
    expect(container.firstChild).toHaveClass("custom-container", "px-4", "sm:px-6", "lg:px-8");
  });
});
