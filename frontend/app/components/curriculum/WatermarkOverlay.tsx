// Copyright 2026 AlgoUniversity YC S21
// SPDX-License-Identifier: Apache-2.0
import { useCanvasWatermark } from "~/hooks/useCanvasWatermark";
interface WatermarkOverlayProps {
  userName: string;
  userEmail: string;
  userPhone?: string;
}
/**
 * WatermarkOverlay — canvas-based, security-hardened watermark.
 *
 * - CSS `display:none` / `visibility:hidden` has NO effect on drawn canvas pixels.
 * - MutationObserver re-inserts the canvas if deleted via DevTools.
 * - Canvas re-attaches to the fullscreen element on fullscreen API events.
 * - Per-session cryptographic fingerprint + phone number for forensic tracing.
 */
export function WatermarkOverlay({ userName, userEmail, userPhone }: WatermarkOverlayProps) {
  const { containerRef } = useCanvasWatermark({
    userName,
    userEmail,
    userPhone,
    opacity: 0.33,
  });
  return (
    <div
      ref={containerRef}
      className="absolute inset-0 pointer-events-none overflow-hidden"
      style={{ zIndex: 10 }}
      aria-hidden="true"
    />
  );
}
