import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { VideoSection } from "~/components/sections/VideoSection";
import { ThemeProvider } from "~/lib/theme";

vi.mock("~/components/animations", () => ({
  ScrollReveal: ({ children }: { children: React.ReactNode }) => <>{children}</>,
}));

describe("VideoSection Component", () => {
  it("renders heading and description text", () => {
    render(
      <ThemeProvider>
        <VideoSection />
      </ThemeProvider>
    );

    expect(screen.getByText("See It in Action")).toBeInTheDocument();
    expect(screen.getByText(/Don't just learn it\./i)).toBeInTheDocument();
    expect(screen.getByText(/Build it\./i)).toBeInTheDocument();
    expect(
      screen.getByText(/Learners work on practical, real-world projects/i)
    ).toBeInTheDocument();
  });

  it("renders embedded youtube iframe with accessible title and permissions", () => {
    render(
      <ThemeProvider>
        <VideoSection />
      </ThemeProvider>
    );

    const iframe = screen.getByTitle("AlgoQuest — Don't just learn it. Build it.");
    expect(iframe).toBeInTheDocument();
    expect(iframe.tagName.toLowerCase()).toBe("iframe");
    expect(iframe).toHaveAttribute("src", expect.stringContaining("youtube.com/embed"));
    expect(iframe).toHaveAttribute("allowFullScreen");
  });
});
