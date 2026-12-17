// Copyright 2026 AlgoUniversity YC S21
// SPDX-License-Identifier: Apache-2.0
import { useState, useEffect } from "react";
import { CheckCircle2, Circle, Loader2, Bookmark } from "lucide-react";
import { api, type LessonChecklist as ChecklistData } from "~/lib/api";

const ITEMS = [
  { key: "videoCompleted",      type: "video",      label: "Watch the video"   },
  { key: "notesCompleted",      type: "notes",      label: "Read the notes"    },
  { key: "mcqCompleted",        type: "mcq",        label: "Complete the quiz" },
  { key: "assignmentCompleted", type: "assignment", label: "Submit assignment" },
] as const;

interface Props {
  lessonId: number;
  onComplete?: () => void;
}

export function LessonChecklist({ lessonId, onComplete }: Props) {
  const [data, setData]       = useState<ChecklistData | null>(null);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState<string | null>(null);
  const [togglingBookmark, setTogglingBookmark] = useState(false);

  useEffect(() => {
    setLoading(true);
    setData(null);
    api.getLessonChecklist(lessonId)
      .then(setData)
      .catch(() => {})   // checklist is enhancement-only, fail silently
      .finally(() => setLoading(false));
  }, [lessonId]);

  const toggle = async (
    type: "video" | "notes" | "mcq" | "assignment",
    currentValue: boolean,
  ) => {
    if (!data || updating) return;
    const newValue = !currentValue;
    const key = `${type}Completed` as keyof ChecklistData["checklist"];

    // Optimistic update
    setData(prev => prev ? {
      ...prev,
      checklist:      { ...prev.checklist, [key]: newValue },
      completedCount: newValue ? prev.completedCount + 1 : prev.completedCount - 1,
    } : prev);

    setUpdating(type);
    try {
      const updated = await api.updateLessonChecklist(lessonId, type, newValue);
      setData(updated);
      if (updated.lessonComplete) onComplete?.();
    } catch {
      // Rollback on error
      setData(prev => prev ? {
        ...prev,
        checklist:      { ...prev.checklist, [key]: currentValue },
        completedCount: currentValue ? prev.completedCount + 1 : prev.completedCount - 1,
      } : prev);
    } finally {
      setUpdating(null);
    }
  };

  const handleToggleBookmark = async () => {
    if (!data || togglingBookmark) return;
    
    // Optimistic update
    const previousState = data.isBookmarked;
    setData(prev => prev ? { ...prev, isBookmarked: !previousState } : prev);
    setTogglingBookmark(true);
    
    try {
      const res = await api.toggleBookmark(lessonId);
      setData(prev => prev ? { ...prev, isBookmarked: res.isBookmarked } : prev);
    } catch {
      // Revert on error
      setData(prev => prev ? { ...prev, isBookmarked: previousState } : prev);
    } finally {
      setTogglingBookmark(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center gap-2 text-xs text-muted py-2">
        <Loader2 className="w-3.5 h-3.5 animate-spin" />
        Loading checklist…
      </div>
    );
  }

  if (!data) return null;

  const applicableItems = ITEMS.filter(item => data.checklist[item.key] !== null);
  if (applicableItems.length === 0) return null;

  const allDone = data.lessonComplete;

  return (
  <div className="mb-6 rounded-xl border border-border bg-surface-1 p-4">
    <div className="flex items-center justify-between mb-3">
      <div>
        <div className="flex items-center gap-2">
          <h3 className="font-medium text-foreground">
            Lesson Progress
          </h3>
          <button
            onClick={handleToggleBookmark}
            disabled={togglingBookmark}
            className={`p-1.5 rounded-md transition-colors ${
              data.isBookmarked 
                ? "text-primary bg-primary/10 hover:bg-primary/20" 
                : "text-muted hover:text-foreground hover:bg-surface-2"
            }`}
            title={data.isBookmarked ? "Remove bookmark" : "Bookmark lesson"}
            aria-label={data.isBookmarked ? "Remove bookmark" : "Bookmark lesson"}
          >
            <Bookmark className={`w-4 h-4 ${data.isBookmarked ? "fill-current" : ""}`} />
          </button>
        </div>
        <p className="text-xs text-muted">
          {data.completedCount} of {data.totalCount} tasks completed
        </p>
      </div>

      <div className="text-sm font-semibold text-primary">
        {Math.round(
          (data.completedCount / data.totalCount) * 100
        )}
        %
      </div>
    </div>

    <div className="h-2 rounded-full bg-surface-2 overflow-hidden mb-4">
      <div
        className="h-full bg-primary transition-all duration-300"
        style={{
          width: `${
            (data.completedCount / data.totalCount) * 100
          }%`,
        }}
      />
    </div>

    <div className="grid gap-2">
      {applicableItems.map((item) => {
        const isDone = data.checklist[item.key] as boolean;
        const isUpdating = updating === item.type;

        return (
          <button
            key={item.key}
            onClick={() => toggle(item.type, isDone)}
            disabled={!!updating}
            className={`flex items-center gap-3 rounded-lg px-3 py-2 transition-all text-left
              ${
                isDone
                  ? "bg-green-500/10 border border-green-500/20"
                  : "hover:bg-surface-2 border border-transparent"
              }
            `}
          >
            {isUpdating ? (
              <Loader2 className="w-4 h-4 animate-spin text-primary" />
            ) : isDone ? (
              <CheckCircle2 className="w-4 h-4 text-green-500" />
            ) : (
              <Circle className="w-4 h-4 text-muted" />
            )}

            <span
              className={`text-sm ${
                isDone
                  ? "text-green-400"
                  : "text-foreground"
              }`}
            >
              {item.label}
            </span>
          </button>
        );
      })}
    </div>

    {allDone && (
      <div className="mt-4 rounded-lg bg-green-500/10 border border-green-500/20 p-3 text-sm text-green-400">
        🎉 Lesson completed successfully
      </div>
    )}
  </div>
);

}