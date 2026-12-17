import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { ScrollReveal } from "~/components/animations/ScrollReveal";

vi.mock("motion/react", () => ({
  motion: {
    div: ({ children, ...props }: React.HTMLAttributes<HTMLDivElement>) => (
      <div {...props}>{children}</div>
    ),
  },
  useInView: () => true,
}));

vi.mock("~/components/animations/MotionProvider", () => ({
  useReducedMotion: () => false,
}));

describe("ScrollReveal Component", () => {
  it("renders children wrapped inside motion div container", () => {
    render(
      <ScrollReveal direction="fadeUp" className="reveal-box">
        <p>Revealed Text</p>
      </ScrollReveal>
    );

    expect(screen.getByText("Revealed Text")).toBeInTheDocument();
  });
});
