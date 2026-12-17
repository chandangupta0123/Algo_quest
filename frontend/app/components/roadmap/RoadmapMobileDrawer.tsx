// Copyright 2026 AlgoUniversity YC S21
// SPDX-License-Identifier: Apache-2.0
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "motion/react";
import { ChevronDown, ChevronUp } from "lucide-react";
import type { CurriculumModule, CurriculumLesson } from "~/lib/api";
import { getModuleStatus } from "~/lib/roadmap";
import { getDisplayStatus, MODULE_STATUS_META } from "~/lib/roadmapStatus";
import { ModuleDetailsPanel } from "./ModuleDetailsPanel";

interface RoadmapMobileDrawerProps {
  module: CurriculumModule | null;
  currentModuleId: number | null;
  nextLesson: CurriculumLesson | null;
  isCourseComplete: boolean;
  onSelectLesson: (lessonId: number) => void;
  onBackToLesson: () => void;
}

/** Mobile bottom sheet reusing ModuleDetailsPanel's "sheet" variant; portaled to document.body so fixed positioning survives the route's animating layout. */
export function RoadmapMobileDrawer({
  module,
  currentModuleId,
  nextLesson,
  isCourseComplete,
  onSelectLesson,
  onBackToLesson,
}: RoadmapMobileDrawerProps) {
  const [mounted, setMounted] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const isFirstModule = useRef(true);

  useEffect(() => setMounted(true), []);

  // Collapsed on first paint; auto-expands on later module changes (node taps) so the update is visible.
  useEffect(() => {
    if (isFirstModule.current) {
      isFirstModule.current = false;
      return;
    }
    setExpanded(true);
  }, [module?.id]);

  if (!mounted || !module) return null;

  const status = getDisplayStatus(getModuleStatus(module), module.id === currentModuleId);
  const meta = MODULE_STATUS_META[status];

  return createPortal(
    <div className="lg:hidden fixed inset-x-0 bottom-0 z-40">
      <div className="rounded-t-2xl border border-b-0 border-border bg-surface-1 shadow-2xl">
        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          aria-expanded={expanded}
          aria-controls="roadmap-drawer-content"
          aria-label={expanded ? "Collapse module details" : "Expand module details"}
          className="w-full flex items-center gap-3 px-4 py-3 text-left focus:outline-none focus:ring-2 focus:ring-primary/50 focus:ring-inset rounded-t-2xl"
        >
          <span className={`shrink-0 w-2.5 h-2.5 rounded-full ${meta.nodeBg}`} aria-hidden="true" />
          <span className="min-w-0 flex-1">
            <span className={`block text-[11px] font-semibold uppercase tracking-wide ${meta.textClass}`}>
              {meta.label}
            </span>
            <span className="block text-sm font-bold text-foreground truncate">{module.title}</span>
          </span>
          {expanded ? (
            <ChevronDown className="w-5 h-5 text-muted shrink-0" aria-hidden="true" />
          ) : (
            <ChevronUp className="w-5 h-5 text-muted shrink-0" aria-hidden="true" />
          )}
        </button>

        <AnimatePresence initial={false}>
          {expanded && (
            <motion.div
              key="content"
              id="roadmap-drawer-content"
              role="region"
              aria-label={`${module.title} details`}
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.22, ease: "easeInOut" }}
              className="overflow-y-auto border-t border-border"
              style={{ maxHeight: "65vh" }}
            >
              <ModuleDetailsPanel
                variant="sheet"
                module={module}
                currentModuleId={currentModuleId}
                nextLesson={nextLesson}
                isCourseComplete={isCourseComplete}
                onSelectLesson={onSelectLesson}
                onBackToLesson={onBackToLesson}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>,
    document.body,
  );
}
