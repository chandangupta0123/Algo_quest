// Copyright 2026 AlgoUniversity YC S21
// SPDX-License-Identifier: Apache-2.0
"use client";

import { useState } from "react";
import { ScrollReveal } from "~/components/animations";
import { Check } from "lucide-react";

const FEATURES = [
  "Mentor guidance",
  "Hands-on projects",
  "A community of learners",
];

export function FormatSection() {
  const [activeTab, setActiveTab] = useState<"live" | "self">("live");

  return (
    <section
      className="bg-surface-1 py-20 sm:py-28 border-t border-border"
      aria-label="Learning format"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 xl:gap-20 items-center">

          {/* Left */}
          <ScrollReveal direction="fadeRight">
            <div>
              <span className="editorial-eyebrow mb-5 block">A Format That Fits</span>
              <h2 className="font-serif text-4xl sm:text-5xl font-bold text-foreground leading-tight mb-6">
                Guided when you need it.
                <br />
                Flexible when you {"don't"}.
              </h2>
              <p className="text-muted text-sm sm:text-base leading-relaxed max-w-md mb-8">
                Learn alongside a cohort or move at your own pace. Either way, the{" "}
                <span className="text-foreground font-semibold">aim stays practical</span>: understand the idea,
                apply it, and grow your engineering confidence.
              </p>

              {/* Toggle */}
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setActiveTab("live")}
                  className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                    activeTab === "live"
                      ? "bg-primary text-white"
                      : "bg-surface-2 text-muted hover:text-foreground border border-border"
                  }`}
                  aria-pressed={activeTab === "live"}
                >
                  Live cohorts
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab("self")}
                  className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                    activeTab === "self"
                      ? "bg-primary text-white"
                      : "bg-surface-2 text-muted hover:text-foreground border border-border"
                  }`}
                  aria-pressed={activeTab === "self"}
                >
                  Self-paced
                </button>
              </div>
            </div>
          </ScrollReveal>

          {/* Right: Feature card */}
          <ScrollReveal delay={0.12} direction="fadeLeft">
            <div className="bg-card text-card-foreground border border-border rounded-2xl p-7 sm:p-8 relative overflow-hidden shadow-lg">

              <span className="text-[10px] uppercase tracking-[0.15em] text-primary font-semibold mb-4 block">
                Learn in Good Company
              </span>

              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-foreground mb-3 leading-snug">
                Show up. Build together.
              </h3>

              <p className="text-muted text-sm leading-relaxed mb-8 max-w-sm">
                {activeTab === "live"
                  ? "Live cohorts create a shared pace for learning, practice, and mentor-led guidance—so you're never figuring it all out alone."
                  : "Self-paced courses let you move on your schedule, with the same structured content and real-world projects—on your own terms."}
              </p>

              {/* Features */}
              <div className="flex flex-wrap gap-x-6 gap-y-2.5">
                {FEATURES.map((feat) => (
                  <div key={feat} className="flex items-center gap-2 text-xs text-muted">
                    <Check size={13} className="text-primary flex-shrink-0" />
                    {feat}
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>

        </div>
      </div>
    </section>
  );
}
