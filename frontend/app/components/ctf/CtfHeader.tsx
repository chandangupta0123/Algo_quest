// Copyright 2026 AlgoUniversity YC S21
// SPDX-License-Identifier: Apache-2.0
import { Link } from "react-router";
import { Flag, ArrowLeft } from "lucide-react";
import { Container } from "~/components/ui";
import { useAuth } from "~/lib/auth";

export function CtfHeader({ backTo, backLabel, right }: { backTo?: string; backLabel?: string; right?: React.ReactNode }) {
  const { isAuthenticated } = useAuth();
  return (
    <div className="border-b border-border bg-background/80 sticky top-0 z-30 backdrop-blur-md">
      <Container>
        <div className="flex items-center justify-between py-4 gap-4">
          <div className="flex items-center gap-4 min-w-0">
            <Link
              to={backTo ?? (isAuthenticated ? "/dashboard" : "/")}
              className="text-muted hover:text-foreground transition-colors text-sm inline-flex items-center gap-1.5 shrink-0"
            >
              <ArrowLeft className="w-4 h-4" />
              <span className="hidden sm:inline">{backLabel ?? (isAuthenticated ? "Dashboard" : "Home")}</span>
            </Link>
            <Link to="/ctf" className="inline-flex items-center gap-2 font-semibold truncate">
              <Flag className="w-5 h-5 text-primary" />
              <span>CTF Arena</span>
            </Link>
          </div>
          <div className="flex items-center gap-2">{right}</div>
        </div>
      </Container>
    </div>
  );
}
