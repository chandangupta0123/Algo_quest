// Copyright 2026 AlgoUniversity YC S21
// SPDX-License-Identifier: Apache-2.0
import { useEffect, useRef, useCallback, useState } from "react";
import { api } from "~/lib/api";
import type { User } from "~/lib/api";
import { AnalyticsEvent, track } from "~/lib/analytics";

interface Options {
  user: User | null;
  lessonId?: number | null;
  cohortSlug?: string;
}

export function useScreenProtection({ user, lessonId, cohortSlug }: Options) {
  const [isBlackedOut, setIsBlackedOut] = useState(false);
  // Keep a ref so callbacks always see the latest value without stale closure issues
  const blackoutRef = useRef(false);

  const logEvent = useCallback(
    (eventType: string, metadata: Record<string, unknown> = {}) => {
      track(AnalyticsEvent.SECURITY_EVENT_DETECTED, { event_type: eventType, lesson_id: lessonId ?? undefined, cohort_slug: cohortSlug });
      if (!user) return;
      api
        .logSecurityEvent({
          event_type: eventType,
          lesson_id: lessonId ?? undefined,
          cohort_slug: cohortSlug,
          metadata,
        })
        .catch(() => {});
    },
    [user, lessonId, cohortSlug]
  );

  const activateBlackout = useCallback(() => {
    if (blackoutRef.current) return;
    blackoutRef.current = true;
    setIsBlackedOut(true);
  }, []);

  const deactivateBlackout = useCallback(() => {
    if (!blackoutRef.current) return;
    blackoutRef.current = false;
    setIsBlackedOut(false);
  }, []);

  // ── Intercept browser-native getDisplayMedia (Zoom, Meet, browser share) ──
  useEffect(() => {
    if (typeof navigator === "undefined" || !navigator.mediaDevices?.getDisplayMedia) return;

    const original = navigator.mediaDevices.getDisplayMedia.bind(navigator.mediaDevices);

    navigator.mediaDevices.getDisplayMedia = async function (
      constraints?: DisplayMediaStreamOptions
    ) {
      logEvent("screen_share_attempt");
      // Black out BEFORE the stream starts so the first captured frame is black
      activateBlackout();

      let stream: MediaStream;
      try {
        stream = await original(constraints);
      } catch (err) {
        // User cancelled the picker — restore content
        deactivateBlackout();
        throw err;
      }

      logEvent("screen_share_active");

      const track = stream.getVideoTracks()[0];
      if (track) {
        track.addEventListener("ended", () => {
          deactivateBlackout();
          logEvent("screen_share_ended");
        });
      }

      return stream;
    };

    return () => {
      navigator.mediaDevices.getDisplayMedia = original;
    };
  }, [logEvent, activateBlackout, deactivateBlackout]);

  // ── Tab visibility (switching tabs / minimise) ──
  useEffect(() => {
    const handleVisibility = () => {
      if (document.visibilityState === "hidden") {
        logEvent("tab_hidden");
      }
    };
    document.addEventListener("visibilitychange", handleVisibility);
    return () => document.removeEventListener("visibilitychange", handleVisibility);
  }, [logEvent]);

  // ── Window blur (focus moved to another app) ──
  useEffect(() => {
    const handleBlur = () => logEvent("window_blur");
    window.addEventListener("blur", handleBlur);
    return () => window.removeEventListener("blur", handleBlur);
  }, [logEvent]);

  // ── Keyboard: PrintScreen flash-blackout + block Ctrl+S/P/U ──
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "PrintScreen") {
        e.preventDefault();
        logEvent("printscreen_attempt");
        activateBlackout();
        // Flash black for 2 s then restore
        setTimeout(deactivateBlackout, 2000);
        return;
      }

      if ((e.ctrlKey || e.metaKey) && ["s", "p", "u"].includes(e.key.toLowerCase())) {
        e.preventDefault();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [logEvent, activateBlackout, deactivateBlackout]);

  return { isBlackedOut };
}
