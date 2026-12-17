import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Modal } from "~/components/ui/Modal";

// motion/react mocked to skip animation
vi.mock("motion/react", () => ({
  motion: {
    div: ({ children, ...props }: React.HTMLAttributes<HTMLDivElement>) => (
      <div {...props}>{children}</div>
    ),
  },
  AnimatePresence: ({ children }: { children: React.ReactNode }) => <>{children}</>,
}));

vi.mock("lucide-react", () => ({
  X: () => <span data-testid="close-icon" />,
}));

describe("Modal", () => {
  it("does not render when isOpen is false", () => {
    render(<Modal isOpen={false} onClose={vi.fn()}>Content</Modal>);
    expect(screen.queryByText("Content")).not.toBeInTheDocument();
  });

  it("renders children when isOpen is true", () => {
    render(<Modal isOpen onClose={vi.fn()}>Modal body</Modal>);
    expect(screen.getByText("Modal body")).toBeInTheDocument();
  });

  it("renders title when provided", () => {
    render(<Modal isOpen onClose={vi.fn()} title="My Modal">Content</Modal>);
    expect(screen.getByText("My Modal")).toBeInTheDocument();
  });

  it("renders description when provided", () => {
    render(
      <Modal isOpen onClose={vi.fn()} title="Title" description="A description">
        Content
      </Modal>
    );
    expect(screen.getByText("A description")).toBeInTheDocument();
  });

  it("calls onClose when close button is clicked", async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();
    render(<Modal isOpen onClose={onClose} title="Test">Content</Modal>);
    await user.click(screen.getByRole("button", { name: "Close modal" }));
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it("calls onClose when Escape key is pressed", () => {
    const onClose = vi.fn();
    render(<Modal isOpen onClose={onClose}>Content</Modal>);
    fireEvent.keyDown(document, { key: "Escape" });
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it("does not call onClose on Escape when closeOnEscape is false", () => {
    const onClose = vi.fn();
    render(<Modal isOpen onClose={onClose} closeOnEscape={false}>Content</Modal>);
    fireEvent.keyDown(document, { key: "Escape" });
    expect(onClose).not.toHaveBeenCalled();
  });

  it("hides close button when showCloseButton is false and no title", () => {
    render(<Modal isOpen onClose={vi.fn()} showCloseButton={false}>Content</Modal>);
    expect(screen.queryByRole("button", { name: "Close modal" })).not.toBeInTheDocument();
  });
});
