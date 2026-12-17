import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { Markdown } from "../Markdown";
import { Scoreboard } from "../Scoreboard";
import { formatCountdown } from "~/lib/ctf";

describe("Markdown (XSS-safe)", () => {
  it("renders code, bold and https links", () => {
    render(<Markdown text={"Use `nc host 1` and **bold** [docs](https://example.com)"} />);
    expect(screen.getByText("nc host 1").tagName).toBe("CODE");
    expect(screen.getByText("bold").tagName).toBe("STRONG");
    const a = screen.getByRole("link", { name: "docs" });
    expect(a).toHaveAttribute("href", "https://example.com");
    expect(a).toHaveAttribute("rel", expect.stringContaining("noopener"));
  });

  it("never injects raw HTML or javascript: links", () => {
    const { container } = render(<Markdown text={'<img src=x onerror="alert(1)"> [x](javascript:alert(1))'} />);
    expect(container.querySelector("img")).toBeNull();
    expect(container.querySelector("a")).toBeNull();
    expect(container.textContent).toContain("<img");
  });

  it("renders fenced blocks and lists", () => {
    const { container } = render(<Markdown text={"```\nA<b>\n```\n\n- one\n- two"} />);
    expect(container.querySelector("pre")?.textContent).toBe("A<b>");
    expect(container.querySelectorAll("li")).toHaveLength(2);
  });
});

describe("Scoreboard", () => {
  const row = (rank: number, id: number, team: string, score: number) => ({ rank, team_id: id, team, score, solves: rank, last_solve_at: null });

  it("shows empty state", () => {
    render(<Scoreboard board={{ rows: [], timeline: {}, frozen: false, my_team_id: null }} />);
    expect(screen.getByText(/No solves yet/)).toBeInTheDocument();
  });

  it("highlights my team and shows the freeze notice", () => {
    render(<Scoreboard board={{ rows: [row(1, 1, "Alpha", 300), row(2, 2, "Beta", 200)], timeline: {}, frozen: true, my_team_id: 2 }} />);
    expect(screen.getByText(/scoreboard is frozen/i)).toBeInTheDocument();
    expect(screen.getByText("(you)")).toBeInTheDocument();
    expect(screen.getByText("Alpha")).toBeInTheDocument();
  });
});

describe("formatCountdown", () => {
  it("formats ranges", () => {
    expect(formatCountdown(-5)).toBe("0s");
    expect(formatCountdown(65_000)).toBe("1m 5s");
    expect(formatCountdown(3 * 3600_000 + 12 * 60_000)).toBe("3h 12m");
    expect(formatCountdown(2 * 86400_000 + 4 * 3600_000)).toBe("2d 4h");
  });
});
