import { describe, it, expect, vi, beforeEach } from "vitest";
import { renderHook, act, waitFor } from "@testing-library/react";
import { useRecentLessons } from "~/hooks/useRecentLessons";

vi.mock("~/lib/api", () => ({
  api: {
    getRecentLessons: vi.fn(),
    syncRecentLesson: vi.fn(),
  },
}));

import { api } from "~/lib/api";

const mockLesson = {
  lessonId: 1,
  lessonTitle: "Intro to React",
  lessonUrl: "/cohort/react/lesson/1",
  cohortSlug: "react",
  cohortName: "React Cohort",
  type: "video",
};

describe("useRecentLessons", () => {
  beforeEach(() => {
    localStorage.clear();
    vi.clearAllMocks();
    vi.mocked(api.getRecentLessons).mockResolvedValue([]);
    vi.mocked(api.syncRecentLesson).mockResolvedValue(undefined);
  });

  it("initialises with empty list when no localStorage or backend data", async () => {
    const { result } = renderHook(() => useRecentLessons());
    await waitFor(() => {
      expect(result.current.recentLessons).toEqual([]);
    });
  });

  it("loads lessons from localStorage immediately", async () => {
    const stored = [{ ...mockLesson, viewedAt: Date.now() }];
    localStorage.setItem("algoquest_recent_lessons_v1", JSON.stringify(stored));
    vi.mocked(api.getRecentLessons).mockImplementation(() => new Promise(() => {}));
    const { result } = renderHook(() => useRecentLessons());
    await waitFor(() => {
      expect(result.current.recentLessons).toHaveLength(1);
    });
    expect(result.current.recentLessons[0].lessonTitle).toBe("Intro to React");
  });

  it("refreshes lessons from backend and updates localStorage", async () => {
    const backendLesson = { ...mockLesson, viewedAt: Date.now() };
    vi.mocked(api.getRecentLessons).mockResolvedValue([backendLesson]);
    const { result } = renderHook(() => useRecentLessons());
    await waitFor(() => {
      expect(result.current.recentLessons).toHaveLength(1);
    });
    const stored = JSON.parse(localStorage.getItem("algoquest_recent_lessons_v1") ?? "[]");
    expect(stored).toHaveLength(1);
  });

  it("addRecentLesson prepends a lesson to the list", async () => {
    const { result } = renderHook(() => useRecentLessons());
    await waitFor(() => expect(result.current.recentLessons).toEqual([]));
    act(() => {
      result.current.addRecentLesson(mockLesson);
    });
    expect(result.current.recentLessons[0].lessonId).toBe(1);
    expect(result.current.recentLessons[0].lessonTitle).toBe("Intro to React");
  });

  it("addRecentLesson deduplicates by lessonId + cohortSlug", async () => {
    const { result } = renderHook(() => useRecentLessons());
    await waitFor(() => expect(result.current.recentLessons).toEqual([]));
    act(() => {
      result.current.addRecentLesson(mockLesson);
      result.current.addRecentLesson(mockLesson); // duplicate
    });
    expect(result.current.recentLessons.filter((l) => l.lessonId === 1)).toHaveLength(1);
  });

  it("limits list to 5 lessons (MAX_LESSONS)", async () => {
    const { result } = renderHook(() => useRecentLessons());
    await waitFor(() => expect(result.current.recentLessons).toEqual([]));
    act(() => {
      for (let i = 1; i <= 7; i++) {
        result.current.addRecentLesson({ ...mockLesson, lessonId: i });
      }
    });
    expect(result.current.recentLessons).toHaveLength(5);
  });

  it("syncs new lesson to backend via api.syncRecentLesson", async () => {
    const { result } = renderHook(() => useRecentLessons());
    await waitFor(() => expect(result.current.recentLessons).toEqual([]));
    act(() => {
      result.current.addRecentLesson(mockLesson);
    });
    expect(api.syncRecentLesson).toHaveBeenCalledWith(mockLesson.lessonId, mockLesson.cohortSlug);
  });

  it("recovers gracefully when localStorage contains invalid JSON", async () => {
    localStorage.setItem("algoquest_recent_lessons_v1", "INVALID_JSON{{{");
    const { result } = renderHook(() => useRecentLessons());
    await waitFor(() => {
      expect(result.current.recentLessons).toEqual([]);
    });
  });
});
