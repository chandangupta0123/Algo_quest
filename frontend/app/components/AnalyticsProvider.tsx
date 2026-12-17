// Copyright 2026 AlgoUniversity YC S21
// SPDX-License-Identifier: Apache-2.0
import { useEffect, useRef } from "react";
import { useLocation } from "react-router";
import { useAuth } from "~/lib/auth";
import {
  initAnalytics,
  identifyUser,
  resetAnalytics,
  trackPageview,
} from "~/lib/analytics";

export function AnalyticsProvider({ children }: { children: React.ReactNode }) {
  const location = useLocation();
  const { user, isLoading } = useAuth();
  const wasIdentified = useRef(false);

  useEffect(() => {
    initAnalytics();
  }, []);

  // Runs on the initial load and on every route change (path or query).
  useEffect(() => {
    trackPageview();
  }, [location.pathname, location.search]);

  useEffect(() => {
    if (isLoading) return;
    if (user) {
      identifyUser({
        id: user.id,
        email: user.email,
        name: user.name,
      });
      wasIdentified.current = true;
    } else if (wasIdentified.current) {
      resetAnalytics();
      wasIdentified.current = false;
    }
  }, [user, isLoading]);

  return <>{children}</>;
}
