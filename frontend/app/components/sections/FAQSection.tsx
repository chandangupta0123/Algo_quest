// Copyright 2026 AlgoUniversity YC S21
// SPDX-License-Identifier: Apache-2.0
"use client";

import { useState } from "react";
import { ScrollReveal } from "~/components/animations";
import { ChevronDown } from "lucide-react";
import { cn } from "~/lib/utils";

interface FAQItem {
  question: string;
  answer: string;
}

const DEFAULT_FAQS: FAQItem[] = [
  {
    question: "Are enrollments open right now?",
    answer:
      "Enrollment is currently closed. Join the update list and we'll let you know when the next cohort is announced.",
  },
  {
    question: "What is the difference between a live cohort and a self-paced course?",
    answer:
      "A live cohort runs on a fixed schedule with a group of peers, real-time mentor sessions, and shared deadlines that keep you accountable. A self-paced course gives you the same curriculum on your own timeline—ideal if you have an irregular schedule.",
  },
  {
    question: "Who are the programs for?",
    answer:
      "Our programs are designed for students and early-career developers who want to move beyond tutorials and build real software. Whether you are preparing for your first internship or a job switch, there is a path for you.",
  },
  {
    question: "How much prior experience do I need?",
    answer:
      "Basic programming fundamentals are helpful, but not required for Dev Season. You should be comfortable writing simple functions and understanding loops and conditionals. The AI Development Cohort benefits from some prior web development exposure.",
  },
  {
    question: "What will I build during the program?",
    answer:
      "In Dev Season you build a full-stack Online Judge—a production-grade application with authentication, problem sets, code submission, and a leaderboard. In the AI Development Cohort you build AI-integrated applications using modern APIs and toolchains.",
  },
];

interface FAQSectionProps {
  faqs?: FAQItem[];
}

function AccordionItem({
  item,
  isOpen,
  onToggle,
}: {
  item: FAQItem;
  isOpen: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="border-b border-border last:border-b-0">
      <button
        type="button"
        onClick={onToggle}
        className="w-full flex items-center justify-between py-5 text-left gap-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-inset rounded group"
        aria-expanded={isOpen}
      >
        <span
          className={cn(
            "text-base font-medium transition-colors duration-200",
            isOpen ? "text-foreground" : "text-muted hover:text-foreground"
          )}
        >
          {item.question}
        </span>
        <ChevronDown
          size={18}
          className={cn(
            "flex-shrink-0 text-muted transition-transform duration-300",
            isOpen && "rotate-180 text-primary"
          )}
          aria-hidden="true"
        />
      </button>

      <div
        className="accordion-content"
        style={{
          maxHeight: isOpen ? "400px" : "0px",
          opacity: isOpen ? 1 : 0,
        }}
        aria-hidden={!isOpen}
      >
        <p className="pb-5 text-sm text-muted leading-relaxed max-w-xl">
          {item.answer}
        </p>
      </div>
    </div>
  );
}

export function FAQSection({ faqs }: FAQSectionProps) {
  const items = faqs ?? DEFAULT_FAQS;
  const [openIndex, setOpenIndex] = useState<number>(0);

  const toggle = (i: number) => setOpenIndex(openIndex === i ? -1 : i);

  return (
    <section
      id="faq"
      className="bg-surface-1 py-20 sm:py-28 border-t border-border"
      aria-label="Frequently asked questions"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-[340px,1fr] gap-12 xl:gap-20">

          {/* Left */}
          <ScrollReveal direction="fadeRight">
            <div className="lg:sticky lg:top-28 self-start">
              <span className="editorial-eyebrow mb-4 block">Good Questions</span>
              <h2 className="font-serif text-4xl sm:text-5xl font-bold text-foreground leading-tight mb-5">
                Before you
                <br />
                choose a path.
              </h2>
              <p className="text-muted text-sm leading-relaxed max-w-xs">
                Everything you need to know to take your next step with confidence.
              </p>
            </div>
          </ScrollReveal>

          {/* Right: Accordion */}
          <ScrollReveal delay={0.1}>
            <div role="list" aria-label="FAQ items">
              {items.map((item, i) => (
                <div key={item.question} role="listitem">
                  <AccordionItem
                    item={item}
                    isOpen={openIndex === i}
                    onToggle={() => toggle(i)}
                  />
                </div>
              ))}
            </div>
          </ScrollReveal>

        </div>
      </div>
    </section>
  );
}
