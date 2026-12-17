// Copyright 2026 AlgoUniversity YC S21
// SPDX-License-Identifier: Apache-2.0
/** Display metadata for DisplayStatus — shared by node, connector, and details panel. */
import { CheckCircle, PlayCircle, CircleDot, Circle, type LucideIcon } from "lucide-react";
import type { ModuleStatus } from "~/lib/roadmap";

/** The four visual states — distinct from ModuleStatus, which never learns about currentModuleId. */
export type DisplayStatus = "completed" | "current" | "in-progress" | "not-started";

/** Combines raw status + isCurrent into the four visual states: completed, then current, then in-progress, else not-started. */
export function getDisplayStatus(status: ModuleStatus, isCurrent: boolean): DisplayStatus {
  if (status === "completed") return "completed";
  if (isCurrent) return "current";
  if (status === "in-progress") return "in-progress";
  return "not-started";
}

export interface ModuleStatusMeta {
  label: string;
  icon: LucideIcon;
  /** Text color used by the compact details panel and node caption. */
  textClass: string;
  /** Circular node background. */
  nodeBg: string;
  /** Node number/icon color. */
  nodeIconClass: string;
  /** Extra ring/shadow classes for the current node's glow — empty for the others. */
  nodeGlow: string;
  /** Connector segment stroke color, leaving from this status's node. */
  connectorStroke: string;
  /** Upcoming segments render dashed; completed/current render solid. */
  connectorDashed: boolean;
}

export const MODULE_STATUS_META: Record<DisplayStatus, ModuleStatusMeta> = {
  completed: {
    label: "Completed",
    icon: CheckCircle,
    textClass: "text-emerald-500",
    nodeBg: "bg-emerald-500",
    nodeIconClass: "text-white",
    nodeGlow: "",
    connectorStroke: "stroke-emerald-500",
    connectorDashed: false,
  },
  current: {
    label: "Current",
    icon: PlayCircle,
    textClass: "text-red-500",
    // red-600 (already used as --color-primary-hover) — deeper, less neon than red-500.
    nodeBg: "bg-red-600",
    nodeIconClass: "text-white",
    // Two solid rings put the hard footprint at ~140px; alphas tuned down for a refined glow.
    nodeGlow:
      "shadow-[0_0_0_5px_rgba(220,38,38,0.16),0_0_0_10px_rgba(220,38,38,0.10),0_0_24px_rgba(220,38,38,0.35)]",
    connectorStroke: "stroke-red-600",
    connectorDashed: false,
  },
  // Opaque ring (not translucent) so the connector underneath is fully hidden, not blended through.
  "in-progress": {
    label: "In Progress",
    icon: CircleDot,
    textClass: "text-accent",
    nodeBg: "bg-surface-2 border-2 border-accent",
    nodeIconClass: "text-accent",
    nodeGlow: "",
    connectorStroke: "stroke-accent",
    connectorDashed: false,
  },
  "not-started": {
    label: "Not Started",
    icon: Circle,
    textClass: "text-muted",
    nodeBg: "bg-surface-2 border border-border",
    nodeIconClass: "text-muted",
    nodeGlow: "",
    connectorStroke: "stroke-border",
    connectorDashed: true,
  },
};
