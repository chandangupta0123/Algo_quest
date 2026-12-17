// Copyright 2026 AlgoUniversity YC S21
// SPDX-License-Identifier: Apache-2.0
"use client";

import { useRef } from "react";
import { motion, useInView } from "motion/react";
import { Shield, CheckCircle, ArrowRight } from "lucide-react";
import { Button } from "~/components/ui";

interface GuaranteeSectionProps {
  guaranteeDays?: number;
  title?: string;
  description?: string;
  bulletPoints?: string[];
  ctaText?: string;
  ctaHref?: string;
}

export function GuaranteeSection({
  guaranteeDays = 7,
  title = "100% Risk-Free Guarantee",
  description = "We're so confident you'll love this program that we offer a no-questions-asked money-back guarantee. If you're not completely satisfied within the first {days} days, we'll refund every rupee.",
  bulletPoints = [
    "No questions asked",
    "Full refund within {days} days",
    "No risk to try",
    "Keep all materials downloaded",
  ],
  ctaText = "Start Risk-Free Today",
  ctaHref = "#pricing",
}: GuaranteeSectionProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const formattedDescription = description.replace("{days}", String(guaranteeDays));
  const formattedBullets = bulletPoints.map(b => b.replace("{days}", String(guaranteeDays)));

  return (
    <section ref={ref} className="py-20 bg-surface-1">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="relative"
        >
          {/* Main card */}
          <div className="bg-gradient-to-br from-card via-card to-primary/5 border-2 border-primary/30 rounded-3xl p-8 md:p-12 text-center relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute -top-20 -right-20 w-40 h-40 bg-primary/10 rounded-full blur-3xl" />
            <div className="absolute -bottom-20 -left-20 w-40 h-40 bg-primary/10 rounded-full blur-3xl" />

            {/* Shield icon */}
            <motion.div
              initial={{ scale: 0 }}
              animate={isInView ? { scale: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.2, type: "spring" }}
              className="relative inline-block mb-6"
            >
              <div className="w-24 h-24 bg-primary/20 rounded-full flex items-center justify-center mx-auto">
                <Shield className="w-12 h-12 text-primary" />
              </div>
              {/* Guarantee badge */}
              <div className="absolute -bottom-2 -right-2 bg-success text-white text-xs font-bold px-3 py-1 rounded-full">
                {guaranteeDays}-DAY
              </div>
            </motion.div>

            {/* Title */}
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground relative">
              {title}
            </h2>

            {/* Description */}
            <p className="text-muted max-w-2xl mx-auto mb-8 text-lg leading-relaxed relative">
              {formattedDescription}
            </p>

            {/* Bullet points */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8 relative">
              {formattedBullets.map((point, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.3, delay: 0.3 + index * 0.1 }}
                  className="flex items-center gap-2 justify-center text-sm text-muted"
                >
                  <CheckCircle className="w-4 h-4 text-success flex-shrink-0" />
                  {point}
                </motion.div>
              ))}
            </div>

            {/* CTA */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.3, delay: 0.5 }}
              className="relative"
            >
              <a href={ctaHref}>
                <Button size="lg" glow className="group">
                  {ctaText}
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </a>
            </motion.div>

            {/* Trust text */}
            <p className="text-xs text-muted mt-6 relative">
              Your data is protected with industry-standard encryption
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
