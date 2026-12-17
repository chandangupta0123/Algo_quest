// Copyright 2026 AlgoUniversity YC S21
// SPDX-License-Identifier: Apache-2.0
"use client";

import { ArrowRight } from "lucide-react";
import { Container, Section, Button } from "~/components/ui";
import { ScrollReveal } from "~/components/animations";
import { AnalyticsEvent, track } from "~/lib/analytics";

interface CTASectionProps {
  title?: string;
  description?: string;
  buttonText?: string;
  href?: string;
}

export function CTASection({
  title = "Ready to Transform Your Career?",
  description = "Join thousands of professionals who have accelerated their careers with our cohort programs.",
  buttonText = "Get Started Today",
  href = "#cohorts",
}: CTASectionProps) {
  return (
    <Section variant="dark" padding="lg">
      <Container size="md">
        <ScrollReveal>
          <div className="text-center">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">{title}</h2>
            <p className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto">
              {description}
            </p>
            <a href={href} onClick={() => track(AnalyticsEvent.CTA_CLICKED, { cta: "primary", location: "cta_section", label: buttonText })}>
              <Button
                size="lg"
                className="bg-primary hover:bg-primary/90 text-white shadow-[0_0_30px_rgba(168,85,247,0.5)] hover:shadow-[0_0_40px_rgba(168,85,247,0.7)]"
              >
                {buttonText}
                <ArrowRight className="w-5 h-5" />
              </Button>
            </a>
          </div>
        </ScrollReveal>
      </Container>
    </Section>
  );
}
