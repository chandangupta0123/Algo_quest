// Copyright 2026 AlgoUniversity YC S21
// SPDX-License-Identifier: Apache-2.0
"use client";

import { useState } from "react";
import { Rocket, Zap, Package, Briefcase, Users, Target, Award, TrendingUp, Code, Brain, Play, X } from "lucide-react";
import { Container, Section } from "~/components/ui";
import { ScrollReveal, StaggerContainer, StaggerItem } from "~/components/animations";
import type { WhyDifferentConfig, WhyDifferentCard } from "~/lib/api";

// Map icon names to Lucide components
const iconMap: Record<string, React.ComponentType<{ className?: string; size?: number }>> = {
  Rocket,
  Zap,
  Package,
  Briefcase,
  Users,
  Target,
  Award,
  TrendingUp,
  Code,
  Brain,
};

interface WhyDifferentSectionProps {
  config?: WhyDifferentConfig | null;
  cards: WhyDifferentCard[];
}

export function WhyDifferentSection({ config, cards }: WhyDifferentSectionProps) {
  const [showVideoModal, setShowVideoModal] = useState(false);

  if (cards.length === 0) return null;

  return (
    <Section variant="default" padding="lg" className="bg-gradient-to-b from-gray-900 to-black">
      <Container>
        <ScrollReveal>
          <h2 className="text-3xl lg:text-5xl font-bold text-white text-center mb-12 lg:mb-16">
            Why Elevate is <span className="text-primary">Different</span>
          </h2>
        </ScrollReveal>

        {/* Video Section */}
        {config?.videoUrl && (
          <ScrollReveal>
            <div className="max-w-5xl mx-auto mb-16 lg:mb-24">
              <div
                className="relative rounded-2xl overflow-hidden bg-black/50 aspect-video shadow-[0_0_30px_rgba(168,85,247,0.3)] cursor-pointer group"
                onClick={() => setShowVideoModal(true)}
              >
                {config.videoThumbnail && (
                  <img
                    src={config.videoThumbnail}
                    alt="Why we started AlgoUniversity"
                    className="w-full h-full object-cover"
                  />
                )}
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center group-hover:bg-black/50 transition-colors">
                  <button
                    className="w-20 h-20 lg:w-24 lg:h-24 rounded-full bg-gradient-to-r from-primary to-purple-500 flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-[0_0_30px_rgba(168,85,247,0.6)]"
                    aria-label="Play video"
                  >
                    <Play className="w-10 h-10 lg:w-12 lg:h-12 text-white fill-white ml-1" />
                  </button>
                </div>
              </div>

              {/* Presenter Info */}
              {config.presenterName && (
                <div className="mt-4 flex items-center gap-4">
                  <div className="h-px flex-1 bg-gradient-to-r from-transparent via-white/20 to-transparent" />
                  <div className="text-center px-4">
                    <div className="text-white font-bold text-lg mb-1">{config.presenterName}</div>
                    {config.presenterTitle && (
                      <div className="text-gray-400 text-sm">{config.presenterTitle}</div>
                    )}
                  </div>
                  <div className="h-px flex-1 bg-gradient-to-r from-transparent via-white/20 to-transparent" />
                </div>
              )}
            </div>
          </ScrollReveal>
        )}

        {/* Cards Grid */}
        <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 lg:gap-8">
          {cards.map((card, index) => {
            const IconComponent = iconMap[card.iconName] || Rocket;
            return (
              <StaggerItem key={index}>
                <div className="bg-gradient-to-br from-black/80 to-gray-900/80 border border-white/10 rounded-xl p-6 lg:p-8 hover:border-primary hover:shadow-[0_0_30px_rgba(168,85,247,0.3)] transition-all group h-full">
                  <div className="w-14 h-14 bg-primary rounded-lg flex items-center justify-center mb-6 shadow-[0_0_20px_rgba(168,85,247,0.6)] group-hover:scale-110 transition-transform">
                    <IconComponent size={28} className="text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">{card.title}</h3>
                  <p className="text-gray-300 leading-relaxed">{card.description}</p>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </Container>

      {/* Video Modal */}
      {showVideoModal && config?.videoUrl && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
          onClick={() => setShowVideoModal(false)}
        >
          <div
            className="relative w-full max-w-5xl aspect-video"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setShowVideoModal(false)}
              className="absolute -top-12 right-0 text-white hover:text-primary transition-colors"
              aria-label="Close video"
            >
              <X className="w-8 h-8" />
            </button>
            <iframe
              width="100%"
              height="100%"
              src={`${config.videoUrl}?autoplay=1&rel=0`}
              title="Why Elevate is Different?"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              className="w-full h-full rounded-xl"
            />
          </div>
        </div>
      )}
    </Section>
  );
}
