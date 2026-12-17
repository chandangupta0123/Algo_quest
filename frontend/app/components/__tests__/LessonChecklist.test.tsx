import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { LessonChecklist } from "~/components/LessonChecklist";

vi.mock("~/lib/api", () => ({
  api: {
    getLessonChecklist: vi.fn(),
    updateLessonChecklist: vi.fn(),
    toggleBookmark: vi.fn(),
  },
}));

import { api, type LessonChecklist as ChecklistData } from "~/lib/api";

const mockChecklist: ChecklistData = {
  lessonId: 42,
  completedCount: 2,
  totalCount: 4,
  lessonComplete: false,
  isBookmarked: false,
  checklist: {
    videoCompleted: true,
    notesCompleted: true,
    mcqCompleted: false,
    assignmentCompleted: false,
  },
};

describe("LessonChecklist Component", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("renders loading state while fetching checklist data", () => {
    vi.mocked(api.getLessonChecklist).mockReturnValue(new Promise(() => {}));
    render(<LessonChecklist lessonId={42} />);

    expect(screen.getByText("Loading checklist…")).toBeInTheDocument();
  });

  it("renders progress percentage, counts and tasks when loaded", async () => {
    vi.mocked(api.getLessonChecklist).mockResolvedValue(mockChecklist);
    render(<LessonChecklist lessonId={42} />);

    await waitFor(() => {
      expect(screen.getByText("Lesson Progress")).toBeInTheDocument();
    });

    expect(screen.getByText("2 of 4 tasks completed")).toBeInTheDocument();
    expect(screen.getByText("50%")).toBeInTheDocument();

    expect(screen.getByText("Watch the video")).toBeInTheDocument();
    expect(screen.getByText("Read the notes")).toBeInTheDocument();
    expect(screen.getByText("Complete the quiz")).toBeInTheDocument();
    expect(screen.getByText("Submit assignment")).toBeInTheDocument();
  });

  it("toggles task status and invokes API update", async () => {
    const user = userEvent.setup();
    vi.mocked(api.getLessonChecklist).mockResolvedValue(mockChecklist);
    vi.mocked(api.updateLessonChecklist).mockResolvedValue({
      ...mockChecklist,
      completedCount: 3,
      checklist: { ...mockChecklist.checklist, mcqCompleted: true },
    });

    render(<LessonChecklist lessonId={42} />);

    await waitFor(() => {
      expect(screen.getByText("Complete the quiz")).toBeInTheDocument();
    });

    const quizButton = screen.getByRole("button", { name: /Complete the quiz/i });
    await user.click(quizButton);

    expect(api.updateLessonChecklist).toHaveBeenCalledWith(42, "mcq", true);
  });

  it("triggers onComplete callback when lesson finishes", async () => {
    const user = userEvent.setup();
    const onComplete = vi.fn();
    vi.mocked(api.getLessonChecklist).mockResolvedValue(mockChecklist);
    vi.mocked(api.updateLessonChecklist).mockResolvedValue({
      ...mockChecklist,
      completedCount: 4,
      lessonComplete: true,
      checklist: {
        videoCompleted: true,
        notesCompleted: true,
        mcqCompleted: true,
        assignmentCompleted: true,
      },
    });

    render(<LessonChecklist lessonId={42} onComplete={onComplete} />);

    await waitFor(() => {
      expect(screen.getByText("Submit assignment")).toBeInTheDocument();
    });

    await user.click(screen.getByRole("button", { name: /Submit assignment/i }));

    await waitFor(() => {
      expect(onComplete).toHaveBeenCalledTimes(1);
      expect(screen.getByText(/Lesson completed successfully/i)).toBeInTheDocument();
    });
  });

  it("toggles bookmark on button click", async () => {
    const user = userEvent.setup();
    vi.mocked(api.getLessonChecklist).mockResolvedValue(mockChecklist);
    vi.mocked(api.toggleBookmark).mockResolvedValue({ isBookmarked: true });

    render(<LessonChecklist lessonId={42} />);

    await waitFor(() => {
      expect(screen.getByRole("button", { name: "Bookmark lesson" })).toBeInTheDocument();
    });

    await user.click(screen.getByRole("button", { name: "Bookmark lesson" }));

    expect(api.toggleBookmark).toHaveBeenCalledWith(42);
    await waitFor(() => {
      expect(screen.getByRole("button", { name: "Remove bookmark" })).toBeInTheDocument();
    });
  });
});
