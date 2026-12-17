import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { Card, CardHeader, CardContent, CardFooter } from "~/components/ui/Card";

describe("Card Components", () => {
  describe("Card", () => {
    it("renders children correctly", () => {
      render(<Card>Card Body</Card>);
      expect(screen.getByText("Card Body")).toBeInTheDocument();
    });

    it("applies default variant styles", () => {
      const { container } = render(<Card>Default Card</Card>);
      expect(container.firstChild).toHaveClass("bg-card", "border", "border-border");
    });

    it("applies glass variant styles", () => {
      const { container } = render(<Card variant="glass">Glass Card</Card>);
      expect(container.firstChild).toHaveClass("glass");
    });

    it("applies hover transition styles when hover prop is true", () => {
      const { container } = render(<Card hover>Hover Card</Card>);
      expect(container.firstChild).toHaveClass("hover:scale-[1.02]", "hover:shadow-xl");
    });

    it("merges custom className with default classes", () => {
      const { container } = render(<Card className="custom-class">Custom</Card>);
      expect(container.firstChild).toHaveClass("custom-class", "rounded-2xl");
    });
  });

  describe("CardHeader", () => {
    it("renders children with header padding", () => {
      const { container } = render(<CardHeader>Header Content</CardHeader>);
      expect(screen.getByText("Header Content")).toBeInTheDocument();
      expect(container.firstChild).toHaveClass("p-6", "pb-0");
    });

    it("accepts custom className", () => {
      const { container } = render(<CardHeader className="header-custom">Header</CardHeader>);
      expect(container.firstChild).toHaveClass("header-custom");
    });
  });

  describe("CardContent", () => {
    it("renders children with content padding", () => {
      const { container } = render(<CardContent>Main Content</CardContent>);
      expect(screen.getByText("Main Content")).toBeInTheDocument();
      expect(container.firstChild).toHaveClass("p-6");
    });

    it("accepts custom className", () => {
      const { container } = render(<CardContent className="content-custom">Content</CardContent>);
      expect(container.firstChild).toHaveClass("content-custom");
    });
  });

  describe("CardFooter", () => {
    it("renders children with footer padding", () => {
      const { container } = render(<CardFooter>Footer Content</CardFooter>);
      expect(screen.getByText("Footer Content")).toBeInTheDocument();
      expect(container.firstChild).toHaveClass("p-6", "pt-0");
    });

    it("accepts custom className", () => {
      const { container } = render(<CardFooter className="footer-custom">Footer</CardFooter>);
      expect(container.firstChild).toHaveClass("footer-custom");
    });
  });

  describe("Composite Card Composition", () => {
    it("renders a full card structure properly", () => {
      render(
        <Card hover variant="default">
          <CardHeader><h3>Card Title</h3></CardHeader>
          <CardContent><p>Card Description</p></CardContent>
          <CardFooter><button>Action</button></CardFooter>
        </Card>
      );

      expect(screen.getByRole("heading", { name: "Card Title" })).toBeInTheDocument();
      expect(screen.getByText("Card Description")).toBeInTheDocument();
      expect(screen.getByRole("button", { name: "Action" })).toBeInTheDocument();
    });
  });
});
