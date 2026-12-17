// Copyright 2026 AlgoUniversity YC S21
// SPDX-License-Identifier: Apache-2.0
import { Trophy, Snowflake } from "lucide-react";
import type { CtfScoreboard } from "~/lib/api";
import { formatDateTime } from "~/lib/ctf";

const COLORS = ["#ef4444", "#f59e0b", "#22c55e", "#06b6d4", "#8b5cf6", "#ec4899", "#14b8a6", "#eab308", "#6366f1", "#f97316"];

function TimelineChart({ board }: { board: CtfScoreboard }) {
  const series = board.rows.slice(0, 10).map((r, i) => ({
    name: r.team, color: COLORS[i % COLORS.length],
    pts: (board.timeline[String(r.team_id)] ?? []).map((p) => ({ x: new Date(p.t).getTime(), y: p.score })),
  })).filter((s) => s.pts.length > 0);
  if (series.length === 0) return null;
  const xs = series.flatMap((s) => s.pts.map((p) => p.x));
  const ys = series.flatMap((s) => s.pts.map((p) => p.y));
  const minX = Math.min(...xs), maxX = Math.max(...xs, minX + 1), maxY = Math.max(...ys, 1);
  const W = 640, H = 220, P = 28;
  const sx = (x: number) => P + ((x - minX) / (maxX - minX)) * (W - P * 2);
  const sy = (y: number) => H - P - (y / maxY) * (H - P * 2);
  return (
    <div className="rounded-xl border border-border bg-card p-4">
      <h3 className="text-sm font-semibold mb-3">Top teams over time</h3>
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" role="img" aria-label="Score progression of the top teams">
        <line x1={P} y1={H - P} x2={W - P} y2={H - P} stroke="currentColor" opacity="0.2" />
        <line x1={P} y1={P} x2={P} y2={H - P} stroke="currentColor" opacity="0.2" />
        <text x={P - 4} y={P} fontSize="9" textAnchor="end" fill="currentColor" opacity="0.5">{maxY}</text>
        <text x={P - 4} y={H - P} fontSize="9" textAnchor="end" fill="currentColor" opacity="0.5">0</text>
        {series.map((s) => (
          <polyline key={s.name} fill="none" stroke={s.color} strokeWidth="2" strokeLinejoin="round"
            points={[{ x: minX, y: 0 }, ...s.pts].map((p) => `${sx(p.x)},${sy(p.y)}`).join(" ")} />
        ))}
      </svg>
      <div className="flex flex-wrap gap-x-4 gap-y-1 mt-2 text-xs text-muted">
        {series.map((s) => (
          <span key={s.name} className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full" style={{ background: s.color }} />{s.name}
          </span>
        ))}
      </div>
    </div>
  );
}

export function Scoreboard({ board }: { board: CtfScoreboard | null }) {
  if (!board) return <p className="text-muted text-sm py-8 text-center">Loading scoreboard…</p>;
  return (
    <div className="space-y-4">
      {board.frozen && (
        <div className="flex items-center gap-2 text-sm rounded-lg border border-sky-400/30 bg-sky-400/10 text-sky-300 px-3 py-2">
          <Snowflake className="w-4 h-4" /> The scoreboard is frozen. Final standings are revealed when the event ends.
        </div>
      )}
      <TimelineChart board={board} />
      <div className="rounded-xl border border-border overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-surface-2 text-muted text-left">
            <tr>
              <th className="px-4 py-2.5 w-16">#</th>
              <th className="px-4 py-2.5">Team</th>
              <th className="px-4 py-2.5 text-right">Solves</th>
              <th className="px-4 py-2.5 text-right">Score</th>
              <th className="px-4 py-2.5 text-right hidden md:table-cell">Last solve</th>
            </tr>
          </thead>
          <tbody>
            {board.rows.length === 0 && (
              <tr><td colSpan={5} className="px-4 py-10 text-center text-muted">No solves yet. Be the first!</td></tr>
            )}
            {board.rows.map((r) => (
              <tr key={r.team_id} className={`border-t border-border ${r.team_id === board.my_team_id ? "bg-primary/10" : ""}`}>
                <td className="px-4 py-2.5 font-mono">{r.rank <= 3 ? <Trophy className={`w-4 h-4 ${["text-yellow-400", "text-zinc-300", "text-amber-600"][r.rank - 1]}`} aria-label={`Rank ${r.rank}`} /> : r.rank}</td>
                <td className="px-4 py-2.5 font-medium">{r.team}{r.team_id === board.my_team_id && <span className="ml-2 text-xs text-primary">(you)</span>}</td>
                <td className="px-4 py-2.5 text-right tabular-nums">{r.solves}</td>
                <td className="px-4 py-2.5 text-right tabular-nums font-semibold">{r.score}</td>
                <td className="px-4 py-2.5 text-right text-muted hidden md:table-cell">{formatDateTime(r.last_solve_at)}</td>
              </tr>
            ))}
            {board.my_row && board.my_row.rank > board.rows.length && (
              <tr className="border-t border-border bg-primary/10">
                <td className="px-4 py-2.5 font-mono">{board.my_row.rank}</td>
                <td className="px-4 py-2.5 font-medium">{board.my_row.team} <span className="text-xs text-primary">(you)</span></td>
                <td className="px-4 py-2.5 text-right">{board.my_row.solves}</td>
                <td className="px-4 py-2.5 text-right font-semibold">{board.my_row.score}</td>
                <td className="hidden md:table-cell" />
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
