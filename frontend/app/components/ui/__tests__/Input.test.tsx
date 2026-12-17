import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { Input } from "~/components/ui/Input";

describe("Input", () => {
  it("renders an input element", () => {
    render(<Input />);
    expect(screen.getByRole("textbox")).toBeInTheDocument();
  });

  it("renders a label when label prop is provided", () => {
    render(<Input label="Email" name="email" />);
    expect(screen.getByLabelText("Email")).toBeInTheDocument();
    expect(screen.getByText("Email")).toBeInTheDocument();
  });

  it("renders placeholder text", () => {
    render(<Input placeholder="Enter your email" />);
    expect(screen.getByPlaceholderText("Enter your email")).toBeInTheDocument();
  });

  it("renders error message", () => {
    render(<Input error="This field is required" />);
    expect(screen.getByText("This field is required")).toBeInTheDocument();
  });

  it("renders helper text when no error", () => {
    render(<Input helperText="Optional hint" />);
    expect(screen.getByText("Optional hint")).toBeInTheDocument();
  });

  it("does not render helper text when error is present", () => {
    render(<Input helperText="Hint" error="Error!" />);
    expect(screen.queryByText("Hint")).not.toBeInTheDocument();
    expect(screen.getByText("Error!")).toBeInTheDocument();
  });

  it("is disabled when disabled prop is set", () => {
    render(<Input disabled />);
    expect(screen.getByRole("textbox")).toBeDisabled();
  });

  it("associates label with input via id", () => {
    render(<Input id="my-input" label="Username" />);
    const input = screen.getByLabelText("Username");
    expect(input).toHaveAttribute("id", "my-input");
  });

  it("uses name as fallback id", () => {
    render(<Input name="phone" label="Phone" />);
    const input = screen.getByLabelText("Phone");
    expect(input).toHaveAttribute("id", "phone");
  });

  it("renders password type input", () => {
    render(<Input type="password" />);
    const input = document.querySelector("input[type='password']");
    expect(input).toBeInTheDocument();
  });
});
