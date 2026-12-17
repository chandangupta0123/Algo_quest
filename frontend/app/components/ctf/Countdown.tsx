// Copyright 2026 AlgoUniversity YC S21
// SPDX-License-Identifier: Apache-2.0
import { useEffect, useState } from "react";
import { formatCountdown } from "~/lib/ctf";

/** Ticking countdown to `target`. Renders nothing server-side to avoid hydration drift. */
export function Countdown({ target, prefix = "" }: { target: string | null; prefix?: string }) {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    setNow(Date.now());
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);
  if (!target || now === null) return null;
  return <span className="tabular-nums">{prefix}{formatCountdown(new Date(target).getTime() - now)}</span>;
}
