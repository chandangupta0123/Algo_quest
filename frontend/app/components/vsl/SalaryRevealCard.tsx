// Copyright 2026 AlgoUniversity YC S21
// SPDX-License-Identifier: Apache-2.0
"use client";

import { useState, useRef } from "react";
import { motion, useInView } from "motion/react";
import { TrendingUp } from "lucide-react";
import { cn } from "~/lib/utils";

// Generate consistent color from company name
function getCompanyColor(name: string): string {
  const colors = [
    "bg-blue-500",
    "bg-green-500",
    "bg-purple-500",
    "bg-orange-500",
    "bg-pink-500",
    "bg-cyan-500",
    "bg-indigo-500",
    "bg-teal-500",
  ];
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  return colors[Math.abs(hash) % colors.length];
}

// Company logo component with initials fallback
function CompanyLogo({
  company,
  logoUrl,
  size = "sm",
  className,
}: {
  company: string;
  logoUrl?: string;
  size?: "sm" | "md";
  className?: string;
}) {
  const [hasError, setHasError] = useState(false);
  const sizeClasses = size === "sm" ? "w-6 h-6 text-xs" : "w-8 h-8 text-sm";

  // Use provided logo URL if available
  if (logoUrl && !hasError) {
    return (
      <img
        src={logoUrl}
        alt={company}
        className={cn("rounded object-contain", sizeClasses, className)}
        onError={() => setHasError(true)}
      />
    );
  }

  // Fallback to styled initials
  const initials = company
    .split(" ")
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div
      className={cn(
        "rounded flex items-center justify-center font-bold text-white",
        sizeClasses,
        getCompanyColor(company),
        className
      )}
    >
      {initials}
    </div>
  );
}

interface SalaryRevealCardProps {
  name: string;
  image: string;
  previousCompany: string;
  currentCompany: string;
  previousCompanyLogo?: string;
  currentCompanyLogo?: string;
  salaryBefore: string;
  salaryAfter: string;
  percentIncrease: number;
  timeline?: string;
  className?: string;
}

export function SalaryRevealCard({
  name,
  image,
  previousCompany,
  currentCompany,
  previousCompanyLogo,
  currentCompanyLogo,
  salaryBefore,
  salaryAfter,
  percentIncrease,
  timeline = "6 months",
  className,
}: SalaryRevealCardProps) {
  const [isRevealed, setIsRevealed] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5 }}
      className={cn(
        "relative bg-card border border-border rounded-2xl overflow-hidden cursor-pointer group",
        className
      )}
      onClick={() => setIsRevealed(!isRevealed)}
    >
      {/* Front */}
      <div
        className={cn(
          "p-6 transition-all duration-500",
          isRevealed ? "opacity-0 pointer-events-none" : "opacity-100"
        )}
      >
        <div className="flex items-center gap-4 mb-4">
          <img
            src={image}
            alt={name}
            className="w-12 h-12 rounded-full bg-surface-2"
          />
          <div>
            <h4 className="font-semibold text-foreground">{name}</h4>
            <p className="text-sm text-muted">{previousCompany} → {currentCompany}</p>
          </div>
        </div>

        <div className="text-center py-8">
          <div className="inline-flex items-center gap-2 bg-success/20 text-success px-4 py-2 rounded-full mb-4">
            <TrendingUp className="w-4 h-4" />
            <span className="font-bold">{percentIncrease}% increase</span>
          </div>
          <p className="text-muted text-sm">Click to reveal salary</p>
        </div>

        {/* Blur overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent pointer-events-none" />
      </div>

      {/* Back - Revealed */}
      <div
        className={cn(
          "absolute inset-0 p-6 bg-gradient-to-br from-success/5 via-card to-success/10 transition-all duration-500",
          isRevealed ? "opacity-100" : "opacity-0 pointer-events-none"
        )}
      >
        <div className="flex items-center gap-4 mb-6">
          <img
            src={image}
            alt={name}
            className="w-12 h-12 rounded-full bg-surface-2"
          />
          <div>
            <h4 className="font-semibold text-foreground">{name}</h4>
            <p className="text-xs text-muted">Achieved in {timeline}</p>
          </div>
        </div>

        <div className="space-y-4">
          {/* Before */}
          <div className="flex items-center justify-between gap-2 p-3 bg-surface-1 rounded-xl">
            <div className="flex items-center gap-2 min-w-0">
              <CompanyLogo company={previousCompany} logoUrl={previousCompanyLogo} />
              <span className="text-sm text-muted truncate">{previousCompany}</span>
            </div>
            <span className="font-bold text-muted line-through shrink-0 text-sm">{salaryBefore}</span>
          </div>

          {/* Arrow */}
          <div className="flex justify-center">
            <motion.div
              initial={{ y: -10 }}
              animate={{ y: 0 }}
              transition={{ repeat: Infinity, repeatType: "reverse", duration: 0.5 }}
              className="text-success text-2xl"
            >
              ↓
            </motion.div>
          </div>

          {/* After */}
          <div className="flex items-center justify-between gap-2 p-3 bg-success/10 border border-success/20 rounded-xl">
            <div className="flex items-center gap-2 min-w-0">
              <CompanyLogo company={currentCompany} logoUrl={currentCompanyLogo} />
              <span className="text-sm text-success truncate">{currentCompany}</span>
            </div>
            <span className="font-bold text-success text-base sm:text-lg shrink-0">{salaryAfter}</span>
          </div>
        </div>

        <p className="text-center text-xs text-muted mt-4">Click to hide</p>
      </div>
    </motion.div>
  );
}

// Grid of salary reveals
interface SalaryRevealGridProps {
  reveals: Array<{
    name: string;
    image: string;
    previousCompany: string;
    currentCompany: string;
    previousCompanyLogo?: string;
    currentCompanyLogo?: string;
    salaryBefore: string;
    salaryAfter: string;
    percentIncrease: number;
    timeline?: string;
  }>;
  title?: string;
}

export function SalaryRevealGrid({
  reveals,
  title = "Real Salary Transformations",
}: SalaryRevealGridProps) {
  return (
    <section className="py-16">
      <div className="max-w-6xl mx-auto px-4">
        {title && (
          <h3 className="text-2xl font-bold text-center mb-8 text-foreground">{title}</h3>
        )}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reveals.map((reveal, index) => (
            <SalaryRevealCard key={index} {...reveal} />
          ))}
        </div>
      </div>
    </section>
  );
}
