// Copyright 2026 AlgoUniversity YC S21
// SPDX-License-Identifier: Apache-2.0
"use client";

import { ScrollReveal } from "~/components/animations";
import { BrandLogo } from "~/components/ui/BrandLogo";

const VIDEO_EMBED_URL =
  "https://www.youtube.com/embed/shdZxDCQffU?si=z-VMzTZA8dxfomvp&rel=0&modestbranding=1";

export function VideoSection() {
  return (
    <section
      id="how-it-works"
      className="bg-surface-1 py-20 sm:py-28 border-t border-border"
      aria-label="See it in action video"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12 items-end">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <span className="editorial-eyebrow">See It in Action</span>
                <span className="text-border hidden sm:inline">•</span>
                <span className="hidden sm:inline-flex">
                  <BrandLogo size="inline" />
                </span>
              </div>
              <h2 className="font-serif text-4xl sm:text-5xl font-bold text-foreground leading-tight">
                {"Don't"} just learn it.
                <br />
                Build it.
              </h2>
            </div>
            <div className="md:pl-8">
              <p className="text-muted text-sm sm:text-base leading-relaxed max-w-md">
                Learners work on practical, real-world projects, discover modern
                development workflows, and build alongside mentors and peers.
                No passive watching—active making from day one.
              </p>
            </div>
          </div>
        </ScrollReveal>

        {/* Video embed */}
        <ScrollReveal delay={0.1}>
          <div className="relative rounded-2xl overflow-hidden border border-border shadow-2xl bg-black">
            {/* Aspect ratio wrapper */}
            <div className="relative w-full" style={{ paddingTop: "56.25%" }}>
              <iframe
                src={VIDEO_EMBED_URL}
                title="AlgoQuest — Don't just learn it. Build it."
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                loading="lazy"
                className="absolute inset-0 w-full h-full border-0"
              />
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

