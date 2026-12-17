// Copyright 2026 AlgoUniversity YC S21
// SPDX-License-Identifier: Apache-2.0
import { forwardRef } from "react";
import { CheckCircle } from "lucide-react";
import type { CurriculumModule } from "~/lib/api";
import { getModuleProgress, isLessonComplete } from "~/lib/roadmap";
import { MODULE_STATUS_META, type DisplayStatus } from "~/lib/roadmapStatus";
import { cn } from "~/lib/utils";

interface RoadmapNodeProps {
  module: CurriculumModule;
  status: DisplayStatus;
  /** 0-based position in the path — the number shown inside an unfinished node. */
  index: number;
  isSelected: boolean;
  onSelect: () => void;
}

/** A milestone circle (status only) with title/progress beside it, not inside it. */
export const RoadmapNode = forwardRef<HTMLButtonElement, RoadmapNodeProps>(
  function RoadmapNode({ module, status, index, isSelected, onSelect }, ref) {
    const meta = MODULE_STATUS_META[status];
    const progress = getModuleProgress(module);
    const completedLessons = module.lessons.filter(isLessonComplete).length;
    const isCompleted = status === "completed";
    const isCurrent = status === "current";

    return (
      <div className="relative z-10 flex items-center gap-4 sm:gap-6">
        <button
          ref={ref}
          type="button"
          onClick={onSelect}
          aria-current={isSelected ? "true" : undefined}
          aria-label={`${module.title} — ${meta.label}`}
          className={cn(
            "relative shrink-0 flex items-center justify-center rounded-full transition-transform duration-200",
            "w-20 h-20 sm:w-[120px] sm:h-[120px]",
            "hover:scale-105 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:ring-offset-2 focus:ring-offset-background",
            meta.nodeBg,
            meta.nodeGlow,
            isSelected && "ring-2 ring-offset-2 ring-offset-background ring-primary",
          )}
        >
          {isCompleted ? (
            <CheckCircle className={cn("w-8 h-8 sm:w-10 sm:h-10", meta.nodeIconClass)} />
          ) : (
            <span className={cn("text-2xl sm:text-3xl font-extrabold", meta.nodeIconClass)}>
              {index + 1}
            </span>
          )}

          {isCurrent && (
            <span className="absolute -bottom-2.5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-red-600 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white shadow-md">
              Current
            </span>
          )}
        </button>

        <div className="min-w-0 flex-1">
          <h3 className="font-bold text-foreground text-lg sm:text-xl leading-snug line-clamp-2">
            {module.title}
          </h3>
          <p className={cn("mt-0.5 text-xs sm:text-sm font-semibold", meta.textClass)}>
            {meta.label}
          </p>
          <p className="mt-0.5 text-xs text-muted">
            {progress.totalLessons > 0
              ? `${completedLessons}/${progress.totalLessons} lessons`
              : "No lessons yet"}
          </p>
        </div>
      </div>
    );
  },
);
