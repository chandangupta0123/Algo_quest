import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { AnimatedCounter } from "~/components/animations/AnimatedCounter";

vi.mock("motion/react", () => ({
  motion: {
    span: ({ children, ...props }: React.HTMLAttributes<HTMLSpanElement>) => (
      <span {...props}>{children}</span>
    ),
  },
  useInView: () => true,
  animate: (from: number, to: number, options: { onUpdate: (val: number) => void }) => {
    options.onUpdate(to);
    return { stop: vi.fn() };
  },
}));

vi.mock("~/components/animations/MotionProvider", () => ({
  useReducedMotion: () => false,
}));

describe("AnimatedCounter Component", () => {
  it("renders target value with prefix and suffix", () => {
    render(<AnimatedCounter value={5000} prefix="$" suffix="+" decimals={0} />);
    expect(screen.getByText("$5,000+")).toBeInTheDocument();
  });

  it("formats decimal values according to decimals prop", () => {
    render(<AnimatedCounter value={4.6} suffix="/5" decimals={1} />);
    expect(screen.getByText("4.6/5")).toBeInTheDocument();
  });
});
