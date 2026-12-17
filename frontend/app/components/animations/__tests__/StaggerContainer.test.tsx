import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { StaggerContainer, StaggerItem } from "~/components/animations/StaggerContainer";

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

describe("StaggerContainer and StaggerItem Components", () => {
  it("renders stagger container with staggered child items", () => {
    render(
      <StaggerContainer>
        <StaggerItem>Item 1</StaggerItem>
        <StaggerItem>Item 2</StaggerItem>
      </StaggerContainer>
    );

    expect(screen.getByText("Item 1")).toBeInTheDocument();
    expect(screen.getByText("Item 2")).toBeInTheDocument();
  });
});
