// Copyright 2026 AlgoUniversity YC S21
// SPDX-License-Identifier: Apache-2.0
"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Users, TrendingUp, Award, Briefcase } from "lucide-react";
import { cn } from "~/lib/utils";

interface SocialProofStats {
  totalEnrolled: number;
  completionRate: number;
  companiesHiring: number;
  averageRating: number;
}

interface SocialProofBarProps {
  className?: string;
  stats?: SocialProofStats | null;
}

export function SocialProofBar({ className, stats }: SocialProofBarProps) {
  // Use provided stats or defaults
  const totalEnrolled = stats?.totalEnrolled ?? 5247;
  const completionRate = stats?.completionRate ?? 94;
  const averageRating = stats?.averageRating ?? 4.9;
  const [currentlyViewing, setCurrentlyViewing] = useState(127);
  const [recentEnrollment, setRecentEnrollment] = useState<{
    name: string;
    location: string;
    time: string;
  } | null>(null);

  // Simulate live viewing count fluctuation
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentlyViewing((prev) => {
        const change = Math.floor(Math.random() * 5) - 2;
        return Math.max(100, Math.min(200, prev + change));
      });
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  // Simulate recent enrollments
  useEffect(() => {
    const names = [
      { name: "Rahul S.", location: "Mumbai" },
      { name: "Priya K.", location: "Bangalore" },
      { name: "Amit G.", location: "Delhi" },
      { name: "Sneha R.", location: "Hyderabad" },
      { name: "Vikram P.", location: "Pune" },
      { name: "Ananya M.", location: "Chennai" },
    ];

    const showNotification = () => {
      const randomPerson = names[Math.floor(Math.random() * names.length)];
      const times = ["just now", "2 minutes ago", "5 minutes ago"];
      const randomTime = times[Math.floor(Math.random() * times.length)];

      setRecentEnrollment({
        name: randomPerson.name,
        location: randomPerson.location,
        time: randomTime,
      });

      setTimeout(() => {
        setRecentEnrollment(null);
      }, 4000);
    };

    // Show first notification after 5 seconds
    const firstTimeout = setTimeout(showNotification, 5000);

    // Then show every 15-30 seconds
    const interval = setInterval(showNotification, 15000 + Math.random() * 15000);

    return () => {
      clearTimeout(firstTimeout);
      clearInterval(interval);
    };
  }, []);

  return (
    <>
      {/* Main bar */}
      <div
        className={cn(
          "bg-surface-1 border-y border-border py-4",
          className
        )}
      >
        <div className="max-w-7xl mx-auto px-4 flex flex-wrap items-center justify-center gap-6 md:gap-12">
          {/* Live viewers */}
          <div className="flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-success opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-success"></span>
            </span>
            <span className="text-sm text-muted">
              <span className="font-bold text-foreground">{currentlyViewing}</span> viewing now
            </span>
          </div>

          {/* Divider */}
          <div className="hidden md:block w-px h-4 bg-border" />

          {/* Stats */}
          <div className="flex items-center gap-2 text-sm text-muted">
            <Users className="w-4 h-4 text-primary" />
            <span><span className="font-bold text-foreground">{totalEnrolled.toLocaleString()}</span> enrolled</span>
          </div>

          <div className="hidden md:block w-px h-4 bg-border" />

          <div className="flex items-center gap-2 text-sm text-muted">
            <TrendingUp className="w-4 h-4 text-success" />
            <span><span className="font-bold text-foreground">{completionRate}%</span> completion rate</span>
          </div>

          <div className="hidden md:block w-px h-4 bg-border" />

          <div className="flex items-center gap-2 text-sm text-muted">
            <Award className="w-4 h-4 text-yellow-500" />
            <span><span className="font-bold text-foreground">{averageRating}/5</span> rating</span>
          </div>
        </div>
      </div>

      {/* Recent enrollment popup */}
      <AnimatePresence>
        {recentEnrollment && (
          <motion.div
            initial={{ x: -100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -100, opacity: 0 }}
            className="fixed bottom-28 left-4 z-40 md:bottom-8"
          >
            <div className="bg-card border border-border rounded-xl p-4 shadow-lg flex items-center gap-3 max-w-xs">
              <div className="w-10 h-10 bg-success/20 rounded-full flex items-center justify-center flex-shrink-0">
                <Briefcase className="w-5 h-5 text-success" />
              </div>
              <div>
                <p className="text-sm font-medium text-foreground">
                  {recentEnrollment.name} from {recentEnrollment.location}
                </p>
                <p className="text-xs text-muted">
                  Enrolled {recentEnrollment.time}
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

// Compact version for headers
export function SocialProofCompact({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center gap-4 text-sm", className)}>
      <div className="flex items-center gap-1.5">
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-success opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-success"></span>
        </span>
        <span className="text-muted">
          <span className="text-foreground font-medium">127</span> online
        </span>
      </div>
      <div className="w-px h-3 bg-border" />
      <span className="text-muted">
        <span className="text-foreground font-medium">5,247</span> enrolled
      </span>
    </div>
  );
}
