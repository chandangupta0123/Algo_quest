// Copyright 2026 AlgoUniversity YC S21
// SPDX-License-Identifier: Apache-2.0
import { useMemo } from "react";
import { MODULE_STATUS_META, type DisplayStatus } from "~/lib/roadmapStatus";

interface RoadmapConnectorProps {
  /** One status per node, in path order — segment i's color/dash comes from statuses[i]. */
  statuses: DisplayStatus[];
  /** Horizontal bow per segment, normalized 0-100; 0 = straight spine, >0 = S-curve. */
  amplitude: number;
  /** Node column's center in the same 0-100 space; caller's wrapper maps it to real pixels. */
  centerX?: number;
}

const ROW = 100;

/** Cubic-bezier segments anchored at centerX, alternating bow sides, in a normalized 100-wide space. */
function buildSegments(count: number, amplitude: number, centerX: number): string[] {
  const segments: string[] = [];
  for (let i = 0; i < count - 1; i++) {
    const y0 = i * ROW + ROW / 2;
    const y1 = (i + 1) * ROW + ROW / 2;
    const midY = (y0 + y1) / 2;
    const bow = i % 2 === 0 ? amplitude : -amplitude;
    segments.push(
      `M ${centerX} ${y0} C ${centerX + bow} ${midY}, ${centerX + bow} ${midY}, ${centerX} ${y1}`,
    );
  }
  return segments;
}

/** Decorative connector behind the roadmap's single-axis milestone nodes. */
export function RoadmapConnector({ statuses, amplitude, centerX = 50 }: RoadmapConnectorProps) {
  const count = statuses.length;
  const segments = useMemo(
    () => buildSegments(count, amplitude, centerX),
    [count, amplitude, centerX],
  );

  if (count < 2) return null;

  return (
    <svg
      className="absolute inset-0 w-full h-full pointer-events-none"
      viewBox={`0 0 100 ${count * ROW}`}
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      {segments.map((d, i) => {
        const meta = MODULE_STATUS_META[statuses[i]];
        return (
          <path
            key={i}
            d={d}
            fill="none"
            strokeWidth={3.5}
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
            strokeDasharray={meta.connectorDashed ? "7 7" : undefined}
            className={`${meta.connectorStroke} transition-colors duration-500`}
          />
        );
      })}
    </svg>
  );
}
