// Copyright 2026 AlgoUniversity YC S21
// SPDX-License-Identifier: Apache-2.0
"use client";

import { useEffect, useState } from "react";
import { Link } from "react-router";
import { Flag, Trophy, Users, Swords, Clock, ChevronRight, Loader2, Target } from "lucide-react";
import { Container } from "~/components/ui";
import { CtfHeader } from "~/components/ctf/CtfHeader";
import { Countdown } from "~/components/ctf/Countdown";
import { api, type CtfEvent, type CtfGlobalLeaderboard } from "~/lib/api";
import { useAuth } from "~/lib/auth";
import { CATEGORY_META, PHASE_META, formatDateTime } from "~/lib/ctf";

export function meta() {
  return [
    { title: "CTF Arena | AlgoUniversity" },
    { name: "description", content: "Practice security challenges and compete in Capture The Flag events on AlgoUniversity." },
  ];
}

function EventCard({ ev }: { ev: CtfEvent }) {
  const phase = PHASE_META[ev.phase];
  return (
    <Link
      to={`/ctf/${ev.slug}`}
      className="group block rounded-2xl border border-border bg-card p-5 hover:border-primary/50 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
    >
      <div className="flex items-center justify-between gap-2 mb-3">
        <span className={`text-xs px-2 py-0.5 rounded-full border ${phase.color}`}>{phase.label}</span>
        <span className="text-xs text-muted inline-flex items-center gap-1">
          {ev.team_mode === "team" ? <><Users className="w-3.5 h-3.5" /> Teams of up to {ev.max_team_size}</> : <><Target className="w-3.5 h-3.5" /> Solo</>}
        </span>
      </div>
      <h3 className="text-lg font-semibold group-hover:text-primary transition-colors">{ev.title}</h3>
      {ev.tagline && <p className="text-sm text-muted mt-1 line-clamp-2">{ev.tagline}</p>}
      <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted">
        <span className="inline-flex items-center gap-1"><Flag className="w-3.5 h-3.5" />{ev.challenge_count} challenges</span>
        <span className="inline-flex items-center gap-1"><Users className="w-3.5 h-3.5" />{ev.participant_count} players</span>
        {ev.phase === "upcoming" && <span className="inline-flex items-center gap-1 text-sky-300"><Clock className="w-3.5 h-3.5" />Starts in <Countdown target={ev.starts_at} /></span>}
        {ev.phase === "live" && ev.ends_at && <span className="inline-flex items-center gap-1 text-green-300"><Clock className="w-3.5 h-3.5" />Ends in <Countdown target={ev.ends_at} /></span>}
        {ev.phase === "ended" && <span>Ended {formatDateTime(ev.ends_at)}</span>}
      </div>
    </Link>
  );
}

export default function CtfHubPage() {
  const { isAuthenticated, isLoading: authLoading } = useAuth();
  const [events, setEvents] = useState<CtfEvent[] | null>(null);
  const [board, setBoard] = useState<CtfGlobalLeaderboard | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    if (authLoading) return;
    api.getCtfEvents().then((r) => setEvents(r.events)).catch(() => setError(true));
    api.getCtfLeaderboard().then(setBoard).catch(() => setBoard({ rows: [], me: null }));
  }, [authLoading, isAuthenticated]);

  const practice = events?.find((e) => e.kind === "practice");
  const competitions = events?.filter((e) => e.kind === "competition") ?? [];
  const live = competitions.filter((e) => e.phase !== "ended");
  const past = competitions.filter((e) => e.phase === "ended");

  return (
    <div className="min-h-screen bg-background text-foreground">
      <CtfHeader />
      <Container className="py-10 space-y-12">
        <section className="rounded-3xl border border-border bg-gradient-to-br from-primary/15 via-surface-1 to-surface-1 p-8 md:p-12">
          <p className="text-xs uppercase tracking-widest text-primary mb-3">Capture The Flag</p>
          <h1 className="text-3xl md:text-5xl font-bold max-w-2xl">Break things. Learn how they break. Win flags.</h1>
          <p className="text-muted mt-4 max-w-xl">
            Hands-on security and algorithm challenges. Train at your own pace in the practice arena, or team up and compete in live events.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            {practice && (
              <Link to={`/ctf/${practice.slug}`} className="inline-flex items-center gap-2 rounded-lg bg-primary text-primary-foreground px-5 py-2.5 text-sm font-medium hover:bg-primary-hover transition-colors">
                <Swords className="w-4 h-4" /> Enter practice arena ({practice.challenge_count} challenges)
              </Link>
            )}
            {!isAuthenticated && !authLoading && (
              <Link to="/signin" className="inline-flex items-center rounded-lg border border-border px-5 py-2.5 text-sm hover:bg-surface-2 transition-colors">Sign in to play</Link>
            )}
          </div>
        </section>

        {error && <p className="text-error text-sm">Couldn't load events. Please refresh.</p>}
        {!events && !error && <div className="flex justify-center py-10"><Loader2 className="w-6 h-6 animate-spin text-muted" /></div>}

        {events && (
          <>
            <section aria-labelledby="live-events">
              <h2 id="live-events" className="text-xl font-semibold mb-4">Live &amp; upcoming competitions</h2>
              {live.length === 0 ? (
                <p className="text-sm text-muted rounded-xl border border-dashed border-border p-8 text-center">No competitions scheduled right now. Warm up in the practice arena and check back soon!</p>
              ) : (
                <div className="grid gap-4 md:grid-cols-2">{live.map((e) => <EventCard key={e.slug} ev={e} />)}</div>
              )}
            </section>

            {past.length > 0 && (
              <section aria-labelledby="past-events">
                <h2 id="past-events" className="text-xl font-semibold mb-4">Past competitions</h2>
                <div className="grid gap-4 md:grid-cols-2">{past.map((e) => <EventCard key={e.slug} ev={e} />)}</div>
              </section>
            )}
          </>
        )}

        <section aria-labelledby="leaderboard" className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <h2 id="leaderboard" className="text-xl font-semibold mb-4 inline-flex items-center gap-2"><Trophy className="w-5 h-5 text-accent" /> All-time leaderboard</h2>
            <div className="rounded-xl border border-border overflow-hidden">
              <table className="w-full text-sm">
                <thead className="bg-surface-2 text-muted text-left"><tr><th className="px-4 py-2.5 w-16">#</th><th className="px-4 py-2.5">Player</th><th className="px-4 py-2.5 text-right">Solved</th><th className="px-4 py-2.5 text-right">Points</th></tr></thead>
                <tbody>
                  {(board?.rows ?? []).length === 0 && <tr><td colSpan={4} className="px-4 py-8 text-center text-muted">{board ? "No solves yet." : "Loading…"}</td></tr>}
                  {board?.rows.slice(0, 20).map((r) => (
                    <tr key={r.rank} className="border-t border-border"><td className="px-4 py-2.5 font-mono">{r.rank}</td><td className="px-4 py-2.5">{r.name}</td><td className="px-4 py-2.5 text-right tabular-nums">{r.solved}</td><td className="px-4 py-2.5 text-right tabular-nums font-semibold">{r.score}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <div>
            <h2 className="text-xl font-semibold mb-4">Your stats</h2>
            <div className="rounded-xl border border-border bg-card p-5">
              {board?.me ? (
                <>
                  <div className="flex gap-6">
                    <div><p className="text-3xl font-bold tabular-nums">{board.me.score}</p><p className="text-xs text-muted">points</p></div>
                    <div><p className="text-3xl font-bold tabular-nums">{board.me.solved}</p><p className="text-xs text-muted">solved</p></div>
                  </div>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {Object.entries(board.me.by_category).map(([cat, n]) => {
                      const meta = CATEGORY_META[cat as keyof typeof CATEGORY_META];
                      return <span key={cat} className={`text-xs px-2 py-0.5 rounded-full border ${meta?.color ?? ""}`}>{meta?.label ?? cat} · {n}</span>;
                    })}
                    {Object.keys(board.me.by_category).length === 0 && <p className="text-sm text-muted">Solve your first challenge to get on the board.</p>}
                  </div>
                </>
              ) : (
                <p className="text-sm text-muted">Sign in to track your solves and climb the leaderboard.</p>
              )}
              <Link to="/ctf/practice" className="mt-5 inline-flex items-center gap-1 text-sm text-primary hover:underline">Start solving <ChevronRight className="w-4 h-4" /></Link>
            </div>
          </div>
        </section>
      </Container>
    </div>
  );
}
