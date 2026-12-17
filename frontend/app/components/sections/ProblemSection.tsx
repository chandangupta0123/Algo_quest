// Copyright 2026 AlgoUniversity YC S21
// SPDX-License-Identifier: Apache-2.0
"use client";

import { Frown, XCircle, RefreshCw, Compass, AlertCircle, TrendingDown, Clock, HelpCircle } from "lucide-react";
import { Container, Section } from "~/components/ui";
import { ScrollReveal, StaggerContainer, StaggerItem } from "~/components/animations";

// Icon mapping for dynamic icons
const iconMap: Record<string, React.ReactNode> = {
  Frown: <Frown className="w-8 h-8 lg:w-10 lg:h-10" />,
  XCircle: <XCircle className="w-8 h-8 lg:w-10 lg:h-10" />,
  RefreshCw: <RefreshCw className="w-8 h-8 lg:w-10 lg:h-10" />,
  Compass: <Compass className="w-8 h-8 lg:w-10 lg:h-10" />,
  AlertCircle: <AlertCircle className="w-8 h-8 lg:w-10 lg:h-10" />,
  TrendingDown: <TrendingDown className="w-8 h-8 lg:w-10 lg:h-10" />,
  Clock: <Clock className="w-8 h-8 lg:w-10 lg:h-10" />,
  HelpCircle: <HelpCircle className="w-8 h-8 lg:w-10 lg:h-10" />,
};

export interface PainPoint {
  iconName: string;
  title: string;
  description: string;
}

interface ProblemSectionProps {
  painPoints: PainPoint[];
  title?: string;
  subtitle?: string;
}

export function ProblemSection({
  painPoints,
  title = "Sounds Familiar?",
  subtitle = "Most developers stay stuck because they lack a clear path, mentorship, and real-world projects.",
}: ProblemSectionProps) {
  return (
    <Section variant="muted" padding="lg">
      <Container>
        <ScrollReveal>
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">
              {title}
            </h2>
            <p className="text-muted max-w-2xl mx-auto">
              {subtitle}
            </p>
          </div>
        </ScrollReveal>

        <StaggerContainer className="grid md:grid-cols-2 gap-6 lg:gap-8 max-w-6xl mx-auto">
          {painPoints.map((item, index) => (
            <StaggerItem key={index}>
              <div className="flex items-start gap-4 lg:gap-5 p-6 lg:p-8 bg-card border border-border rounded-2xl hover:border-primary/30 transition-colors">
                <div className="w-12 h-12 lg:w-16 lg:h-16 bg-primary/10 rounded-xl flex items-center justify-center text-primary flex-shrink-0">
                  {iconMap[item.iconName] || <AlertCircle className="w-8 h-8 lg:w-10 lg:h-10" />}
                </div>
                <div>
                  <h3 className="text-lg lg:text-xl font-semibold text-foreground mb-1 lg:mb-2">
                    {item.title}
                  </h3>
                  <p className="text-muted lg:text-lg">{item.description}</p>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </Container>
    </Section>
  );
}
