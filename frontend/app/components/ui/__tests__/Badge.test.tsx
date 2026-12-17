import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { Badge } from "~/components/ui/Badge";

describe("Badge", () => {
  it("renders children text", () => {
    render(<Badge>New</Badge>);
    expect(screen.getByText("New")).toBeInTheDocument();
  });

  it("renders with default variant classes", () => {
    render(<Badge>Default</Badge>);
    const badge = screen.getByText("Default");
    expect(badge.className).toContain("bg-surface-2");
  });

  it("renders with primary variant", () => {
    render(<Badge variant="primary">Primary</Badge>);
    const badge = screen.getByText("Primary");
    expect(badge.className).toContain("bg-primary");
  });

  it("renders with success variant", () => {
    render(<Badge variant="success">Done</Badge>);
    const badge = screen.getByText("Done");
    expect(badge.className).toContain("bg-success");
  });

  it("renders with warning variant", () => {
    render(<Badge variant="warning">Warning</Badge>);
    const badge = screen.getByText("Warning");
    expect(badge.className).toContain("bg-warning");
  });

  it("renders sm size by default", () => {
    render(<Badge>Small</Badge>);
    const badge = screen.getByText("Small");
    expect(badge.className).toContain("text-xs");
  });

  it("renders md size", () => {
    render(<Badge size="md">Medium</Badge>);
    const badge = screen.getByText("Medium");
    expect(badge.className).toContain("text-sm");
  });

  it("renders as a span element", () => {
    render(<Badge>Span Badge</Badge>);
    const badge = screen.getByText("Span Badge");
    expect(badge.tagName.toLowerCase()).toBe("span");
  });

  it("accepts and applies additional className", () => {
    render(<Badge className="custom-class">Extra</Badge>);
    expect(screen.getByText("Extra").className).toContain("custom-class");
  });
});
