// Copyright 2026 AlgoUniversity YC S21
// SPDX-License-Identifier: Apache-2.0
/**
 * Learning Roadmap — shared derivation helpers.
 *
 * Pure functions only (no fetching, no React). Everything here derives from
 * a CurriculumResponse (api.getCurriculum), so it works identically for any
 * cohort — nothing here is aware of specific module/lesson names.
 */
import type { CurriculumResponse, CurriculumModule, CurriculumLesson } from "~/lib/api";

export type ModuleStatus = "completed" | "in-progress" | "upcoming";

export interface OverallProgress {
  percent: number;
  completedLessons: number;
  totalLessons: number;
}

/**
 * The curriculum endpoint's module queryset has no guaranteed ORDER BY, so
 * order is never assumed — every helper below sorts defensively before use.
 */
function sortByOrder<T extends { order: number }>(items: T[]): T[] {
  return [...items].sort((a, b) => a.order - b.order);
}

/**
 * Modules with their lessons, both sorted by `order`. Exported so the
 * roadmap UI renders in the same order this file's own derivations use —
 * one sort implementation, not a second copy living in a component.
 */
export function getSortedModules(curriculum: CurriculumResponse): CurriculumModule[] {
  return sortByOrder(curriculum.modules).map((m) => ({
    ...m,
    lessons: sortByOrder(m.lessons),
  }));
}

export function isLessonComplete(lesson: CurriculumLesson): boolean {
  return lesson.completed === true;
}

/**
 * Status is derived purely from lesson-completion counts, never from
 * position in the list. There is no backend rule that actually restricts
 * access to a later module before an earlier one is finished, so there is
 * no separate "locked" state — an untouched module is simply "upcoming".
 */
export function getModuleStatus(module: CurriculumModule): ModuleStatus {
  const lessons = module.lessons;
  if (lessons.length === 0) return "upcoming";

  const completedCount = lessons.filter(isLessonComplete).length;
  if (completedCount === lessons.length) return "completed";
  if (completedCount > 0) return "in-progress";
  return "upcoming";
}

export function getOverallProgress(curriculum: CurriculumResponse): OverallProgress {
  return getLessonsProgress(curriculum.modules.flatMap((m) => m.lessons));
}

/** Same shape as getOverallProgress, scoped to a single module's lessons. */
export function getModuleProgress(module: CurriculumModule): OverallProgress {
  return getLessonsProgress(module.lessons);
}

function getLessonsProgress(lessons: CurriculumLesson[]): OverallProgress {
  const totalLessons = lessons.length;
  const completedLessons = lessons.filter(isLessonComplete).length;
  const percent = totalLessons > 0 ? Math.round((completedLessons / totalLessons) * 100) : 0;

  return { percent, completedLessons, totalLessons };
}

/**
 * The module most relevant to show as "where you are": the first
 * in-progress module, or failing that the first untouched one (i.e. what
 * to start next), or failing that the last module once everything is done.
 */
export function getCurrentModule(curriculum: CurriculumResponse): CurriculumModule | null {
  const modules = getSortedModules(curriculum);
  if (modules.length === 0) return null;

  const inProgress = modules.find((m) => getModuleStatus(m) === "in-progress");
  if (inProgress) return inProgress;

  const upcoming = modules.find((m) => getModuleStatus(m) === "upcoming");
  if (upcoming) return upcoming;

  return modules[modules.length - 1];
}

/**
 * Resolves which module the details panel should show: the explicitly
 * selected one if it still exists, otherwise the current module. Centralizing
 * this fallback here (rather than in the route) keeps "selected" and
 * "current" independent — the route just passes through whatever the user
 * clicked, without needing to know the fallback rule itself.
 */
export function getSelectedModule(
  curriculum: CurriculumResponse,
  selectedModuleId: number | null,
): CurriculumModule | null {
  if (selectedModuleId !== null) {
    // Search the sorted list, not raw curriculum.modules — the module's own
    // lessons must come back in the same order the timeline/panel render in.
    const found = getSortedModules(curriculum).find((m) => m.id === selectedModuleId);
    if (found) return found;
  }
  return getCurrentModule(curriculum);
}

/**
 * First incomplete lesson across all modules, in module/lesson order.
 * Null means every lesson is complete (or there are no lessons at all).
 */
export function getNextLesson(curriculum: CurriculumResponse): CurriculumLesson | null {
  const modules = getSortedModules(curriculum);
  for (const module of modules) {
    const next = module.lessons.find((l) => !isLessonComplete(l));
    if (next) return next;
  }
  return null;
}
