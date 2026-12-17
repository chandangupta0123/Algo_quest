// Copyright 2026 AlgoUniversity YC S21
// SPDX-License-Identifier: Apache-2.0
import { useState } from "react";
import { Map as MapIcon } from "lucide-react";
import type { CurriculumResponse } from "~/lib/api";
import {
  getCurrentModule,
  getNextLesson,
  getOverallProgress,
  getSelectedModule,
  getSortedModules,
} from "~/lib/roadmap";
import { RoadmapTimeline } from "~/components/roadmap/RoadmapTimeline";
import { ModuleDetailsPanel } from "~/components/roadmap/ModuleDetailsPanel";
import { RoadmapMobileDrawer } from "~/components/roadmap/RoadmapMobileDrawer";

interface RoadmapViewProps {
  /** Curriculum route already redirects unenrolled users, so no isEnrolled check here. */
  curriculum: CurriculumResponse;
  /** Jumps to a lesson and switches back to the lesson view. */
  onSelectLesson: (lessonId: number) => void;
  /** Switches back to the lesson view without changing the loaded lesson. */
  onBackToLesson: () => void;
}

export function RoadmapView({ curriculum, onSelectLesson, onBackToLesson }: RoadmapViewProps) {
  const [selectedModuleId, setSelectedModuleId] = useState<number | null>(null);

  const { modules } = curriculum;
  const progress = getOverallProgress(curriculum);
  const currentModule = getCurrentModule(curriculum);
  const selectedModule = getSelectedModule(curriculum, selectedModuleId);
  const nextLesson = getNextLesson(curriculum);
  const isCourseComplete = progress.totalLessons > 0 && nextLesson === null;

  if (modules.length === 0) {
    return (
      <div className="max-w-2xl mx-auto rounded-2xl border border-border bg-surface-1 px-6 py-10 text-center">
        <MapIcon className="w-8 h-8 text-muted mx-auto mb-3" />
        <p className="text-foreground font-semibold mb-1">Your roadmap is being built</p>
        <p className="text-sm text-muted">
          Course content hasn&apos;t been published yet — check back soon.
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-screen-2xl mx-auto pb-24 lg:pb-0">
      {/* Roadmap is the hero content — no summary header; those numbers live in the timeline/panel. */}
      <div className="grid grid-cols-1 lg:grid-cols-[7fr_3fr] gap-10 items-start">
        <RoadmapTimeline
          modules={getSortedModules(curriculum)}
          currentModuleId={currentModule?.id ?? null}
          selectedModuleId={selectedModule?.id ?? null}
          onSelectModule={setSelectedModuleId}
        />

        {/* Desktop only — mobile uses RoadmapMobileDrawer instead of stacking below lg. */}
        <div className="hidden lg:block lg:sticky lg:top-6">
          <ModuleDetailsPanel
            module={selectedModule}
            currentModuleId={currentModule?.id ?? null}
            nextLesson={nextLesson}
            isCourseComplete={isCourseComplete}
            onSelectLesson={onSelectLesson}
            onBackToLesson={onBackToLesson}
          />
        </div>
      </div>

      <RoadmapMobileDrawer
        module={selectedModule}
        currentModuleId={currentModule?.id ?? null}
        nextLesson={nextLesson}
        isCourseComplete={isCourseComplete}
        onSelectLesson={onSelectLesson}
        onBackToLesson={onBackToLesson}
      />
    </div>
  );
}
