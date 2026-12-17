// Copyright 2026 AlgoUniversity YC S21
// SPDX-License-Identifier: Apache-2.0
"use client";

import { ScrollReveal } from "~/components/animations";
import { Code2, Cpu, Monitor } from "lucide-react";

const PROGRAMS = [
  {
    icon: Code2,
    duration: "4 weeks",
    title: "Dev Season",
    description:
      "Build production-ready applications and sharpen your software engineering skills.",
    tags: ["Live cohort", "Mentor-guided"],
    tagIcons: [Monitor, Monitor],
    enrollmentStatus: "Enrollment closed",
  },
  {
    icon: Cpu,
    duration: "8 weeks",
    title: "AI Development Cohort",
    description:
      "Build intelligent applications using modern AI technologies.",
    tags: ["Live cohort", "Build with AI"],
    tagIcons: [Monitor, Cpu],
    enrollmentStatus: "Enrollment closed",
  },
];

export function ChoosePathSection() {
  return (
    <section
      id="programs"
      className="bg-background py-20 sm:py-28"
      aria-label="Choose your path"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-14 items-end">
            <div>
              <span className="editorial-eyebrow mb-4 block">
                Choose Your Next Chapter
              </span>
              <h2 className="font-serif text-4xl sm:text-5xl font-bold text-foreground leading-tight">
                Two focused paths.
                <br />
                One stronger you.
              </h2>
            </div>
            <div className="md:pl-8">
              <p className="text-muted text-sm sm:text-base leading-relaxed max-w-md">
                Start with the work you want to do. Each cohort is built around a{" "}
                <span className="text-foreground font-semibold">clear timeline</span>, mentor guidance, and making—not
                just watching.
              </p>
            </div>
          </div>
        </ScrollReveal>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

          {/* Program Cards */}
          {PROGRAMS.map((program, i) => {
            const Icon = program.icon;
            return (
              <ScrollReveal key={program.title} delay={i * 0.08}>
                <article className="group relative h-full bg-card border border-border rounded-2xl p-6 flex flex-col transition-all duration-300 hover:border-primary/40 hover:shadow-lg hover:-translate-y-0.5">
                  {/* Top row */}
                  <div className="flex items-start justify-between mb-5">
                    <div className="w-9 h-9 rounded-lg border border-border bg-surface-2 flex items-center justify-center">
                      <Icon size={17} className="text-muted" />
                    </div>
                    <span className="text-[11px] text-muted bg-surface-2 border border-border px-2.5 py-1 rounded-full">
                      {program.duration}
                    </span>
                  </div>

                  <h3 className="text-card-foreground font-bold text-xl mb-2">{program.title}</h3>
                  <p className="text-muted text-sm leading-relaxed mb-5 flex-1">
                    {program.description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {program.tags.map((tag) => (
                      <span
                        key={tag}
                        className="inline-flex items-center gap-1.5 text-[11px] text-muted border border-border bg-surface-2 px-2.5 py-1 rounded-full"
                      >
                        <Monitor size={10} className="opacity-60" />
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Footer */}
                  <div className="flex items-center justify-between pt-4 border-t border-border mt-auto">
                    <span className="text-xs text-primary font-medium flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                      {program.enrollmentStatus}
                    </span>
                  </div>
                </article>
              </ScrollReveal>
            );
          })}

        </div>
      </div>
    </section>
  );
}
