// Copyright 2026 AlgoUniversity YC S21
// SPDX-License-Identifier: Apache-2.0
"use client";

import { useEffect, useRef, useState } from "react";
import { ScrollReveal } from "~/components/animations";
import { Compass, Users, Code2, Check } from "lucide-react";

const STEPS = [
  {
    number: "01",
    icon: Compass,
    title: "Find your path",
    description:
      "Choose the program that matches what you want to build next.",
  },
  {
    number: "02",
    icon: Users,
    title: "Learn with people",
    description:
      "Move through a clear curriculum with mentor guidance and peer momentum.",
  },
  {
    number: "03",
    icon: Code2,
    title: "Make it real",
    description: "Put your learning to work in hands-on software projects.",
  },
];

/** Decorative mini-UI shown beside the copy for each step. */
function StepVisual({ index }: { index: number }) {
  if (index === 0) {
    return (
      <div className="space-y-3">
        <p className="text-[11px] uppercase tracking-widest text-muted">Pick a format</p>
        {["Live cohort", "Self-paced"].map((label, i) => (
          <div
            key={label}
            className={`flex items-center justify-between rounded-xl border px-4 py-3.5 ${
              i === 0 ? "border-primary bg-primary/10" : "border-border bg-surface-2"
            }`}
          >
            <span className="text-sm font-semibold text-foreground">{label}</span>
            <span
              className={`flex h-5 w-5 items-center justify-center rounded-full ${
                i === 0 ? "bg-primary text-white" : "border border-border"
              }`}
            >
              {i === 0 && <Check size={12} />}
            </span>
          </div>
        ))}
      </div>
    );
  }
  if (index === 1) {
    return (
      <div className="space-y-3">
        <p className="text-[11px] uppercase tracking-widest text-muted">Cohort thread</p>
        <div className="max-w-[85%] rounded-2xl rounded-tl-sm border border-border bg-surface-2 px-4 py-3 text-sm text-foreground">
          Walk me through your approach.
        </div>
        <div className="ml-auto max-w-[85%] rounded-2xl rounded-tr-sm bg-primary px-4 py-3 text-sm text-white">
          Starting with the brute force, then optimising.
        </div>
        <div className="flex -space-x-2 pt-1" aria-hidden="true">
          {["bg-primary", "bg-accent", "bg-success", "bg-surface-3"].map((c, i) => (
            <span key={i} className={`h-7 w-7 rounded-full border-2 border-card ${c}`} />
          ))}
        </div>
      </div>
    );
  }
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <p className="text-[11px] uppercase tracking-widest text-muted">Project</p>
        <p className="text-[11px] uppercase tracking-widest text-primary">Shipping</p>
      </div>
      {[
        { t: "Design the schema", done: true },
        { t: "Build the API", done: true },
        { t: "Deploy and share", done: false },
      ].map((task) => (
        <div
          key={task.t}
          className="flex items-center gap-3 rounded-xl border border-border bg-surface-2 px-4 py-3"
        >
          <span
            className={`flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full ${
              task.done ? "bg-primary text-white" : "border border-border"
            }`}
          >
            {task.done && <Check size={12} />}
          </span>
          <span className="text-sm text-foreground">{task.t}</span>
        </div>
      ))}
    </div>
  );
}

export function LearningJourneySection() {
  const [active, setActive] = useState(0);
  const stepRefs = useRef<(HTMLDivElement | null)[]>([]);

  // The step crossing the middle band of the viewport becomes active.
  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const idx = stepRefs.current.indexOf(entry.target as HTMLDivElement);
            if (idx !== -1) setActive(idx);
          }
        }
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    stepRefs.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="learning-model"
      className="bg-background py-20 sm:py-28 border-t border-border"
      aria-label="Learning journey"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Left: sticky on desktop */}
          <div className="lg:sticky lg:top-28 lg:self-start">
            <ScrollReveal>
              <span className="editorial-eyebrow mb-4 block">
                A Learning Journey with Momentum
              </span>
              <h2 className="font-serif text-4xl sm:text-5xl font-bold text-foreground leading-tight mb-5">
                From first question
                <br />
                to finished project.
              </h2>
              <p className="text-muted text-base leading-relaxed max-w-md">
                Structure gives you a way forward.{" "}
                <span className="text-foreground font-semibold">Community and mentorship</span>{" "}
                help you keep moving.
              </p>
            </ScrollReveal>

            {/* Visual card (desktop only; mobile shows visuals inline) */}
            <div className="hidden lg:block mt-10">
              <div className="hero-glow-card relative rounded-2xl border border-border bg-card p-6 min-h-[250px]">
                <div className="mb-5 flex items-center justify-between">
                  <span className="font-mono text-xs text-primary">
                    {STEPS[active].number} / 03
                  </span>
                  <div className="flex gap-1.5" aria-hidden="true">
                    {STEPS.map((s, i) => (
                      <span
                        key={s.number}
                        className={`h-1.5 rounded-full transition-all duration-500 ${
                          i === active ? "w-8 bg-primary" : i < active ? "w-4 bg-primary/60" : "w-4 bg-border"
                        }`}
                      />
                    ))}
                  </div>
                </div>
                {STEPS.map((s, i) => (
                  <div
                    key={s.number}
                    className={`transition-all duration-500 ${
                      i === active
                        ? "opacity-100 translate-y-0"
                        : "opacity-0 translate-y-2 pointer-events-none absolute inset-x-6 top-[68px]"
                    }`}
                    aria-hidden={i !== active}
                  >
                    <StepVisual index={i} />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: steps */}
          <div className="relative">
              <div
                className="absolute left-[19px] top-2 bottom-2 w-px bg-border hidden lg:block"
                aria-hidden="true"
              >
                <div
                  className="w-full bg-primary transition-all duration-700 ease-out"
                  style={{ height: `${((active + 1) / STEPS.length) * 100}%` }}
                />
              </div>
          <ol className="relative list-none p-0 m-0 space-y-10 lg:space-y-0">
            {STEPS.map((step, i) => {
              const Icon = step.icon;
              const isActive = i === active;
              return (
                <li key={step.number}>
                  <div
                    ref={(el) => {
                      stepRefs.current[i] = el;
                    }}
                    className="relative lg:min-h-[62vh] lg:flex lg:items-center pl-0 lg:pl-14"
                  >
                    <ScrollReveal delay={i * 0.08} className="w-full">
                      <div
                        className={`relative transition-opacity duration-500 ${
                          isActive ? "lg:opacity-100" : "lg:opacity-40"
                        }`}
                      >
                        <div
                          className={`hidden lg:flex absolute -left-14 top-0 h-10 w-10 items-center justify-center rounded-full border-2 transition-colors duration-500 ${
                            i <= active
                              ? "bg-primary border-primary text-white"
                              : "bg-surface-2 border-border text-muted"
                          }`}
                          aria-hidden="true"
                        >
                          <Icon size={18} />
                        </div>
                        <span className="text-primary font-bold text-sm font-mono block mb-3">
                          {step.number}
                        </span>
                        <h3 className="font-serif text-2xl sm:text-3xl font-bold text-foreground mb-3">
                          {step.title}
                        </h3>
                        <p className="text-muted text-base leading-relaxed max-w-sm">
                          {step.description}
                        </p>
                        <div className="lg:hidden mt-5 rounded-2xl border border-border bg-card p-5">
                          <StepVisual index={i} />
                        </div>
                      </div>
                    </ScrollReveal>
                  </div>
                </li>
              );
            })}
          </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
