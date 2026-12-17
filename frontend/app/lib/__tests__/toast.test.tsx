import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen, act, fireEvent } from "@testing-library/react";
import { ToastProvider, useToast } from "~/lib/toast";

function ToastConsumer({ action }: { action: "success" | "error" }) {
  const toast = useToast();
  return (
    <button
      onClick={() =>
        action === "success" ? toast.success("Great!") : toast.error("Oops!")
      }
    >
      Show Toast
    </button>
  );
}

function ToastDisplay() {
  const { toasts, removeToast } = useToast();
  return (
    <ul>
      {toasts.map((t) => (
        <li key={t.id} data-variant={t.variant}>
          {t.message}
          <button onClick={() => removeToast(t.id)}>×</button>
        </li>
      ))}
    </ul>
  );
}

function Wrapper({ action }: { action: "success" | "error" }) {
  return (
    <ToastProvider>
      <ToastConsumer action={action} />
      <ToastDisplay />
    </ToastProvider>
  );
}

describe("Toast / useToast", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });
  afterEach(() => {
    vi.useRealTimers();
  });

  it("adds a success toast on success()", () => {
    render(<Wrapper action="success" />);
    fireEvent.click(screen.getByRole("button", { name: "Show Toast" }));
    expect(screen.getByText("Great!")).toBeInTheDocument();
    expect(screen.getByText("Great!").closest("li")).toHaveAttribute("data-variant", "success");
  });

  it("adds an error toast on error()", () => {
    render(<Wrapper action="error" />);
    fireEvent.click(screen.getByRole("button", { name: "Show Toast" }));
    expect(screen.getByText("Oops!")).toBeInTheDocument();
    expect(screen.getByText("Oops!").closest("li")).toHaveAttribute("data-variant", "error");
  });

  it("removes toast after 3 seconds", () => {
    render(<Wrapper action="success" />);
    fireEvent.click(screen.getByRole("button", { name: "Show Toast" }));
    expect(screen.getByText("Great!")).toBeInTheDocument();
    act(() => {
      vi.advanceTimersByTime(3100);
    });
    expect(screen.queryByText("Great!")).not.toBeInTheDocument();
  });

  it("removes toast manually via removeToast", () => {
    render(<Wrapper action="success" />);
    fireEvent.click(screen.getByRole("button", { name: "Show Toast" }));
    expect(screen.getByText("Great!")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "×" }));
    expect(screen.queryByText("Great!")).not.toBeInTheDocument();
  });

  it("throws when useToast is used outside ToastProvider", () => {
    const original = console.error;
    console.error = vi.fn();
    expect(() => render(<ToastConsumer action="success" />)).toThrow(
      "useToast must be used within ToastProvider"
    );
    console.error = original;
  });
});
