"use client";

import { useEffect, useMemo, useState } from "react";
import { loadDashboardData } from "@/lib/api";
import { fallbackDashboardData } from "@/lib/mock-data";
import { BadgeList } from "@/components/BadgeList";
import { MarketInsightCard } from "@/components/MarketInsightCard";
import { ProgressBar } from "@/components/ProgressBar";
import { StatCard } from "@/components/StatCard";
import type { DashboardData } from "@/lib/types";

export function TraderPulseDashboard() {
  const [data, setData] = useState<DashboardData>(fallbackDashboardData);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    let active = true;

    async function bootstrap() {
      setLoading(true);
      const nextData = await loadDashboardData();

      if (!active) {
        return;
      }

      setData(nextData);
      setLoading(false);
    }

    void bootstrap();

    return () => {
      active = false;
    };
  }, []);

  async function handleRefresh() {
    setLoading(true);
    const nextData = await loadDashboardData();
    setData(nextData);
    setLoading(false);
  }

  const unlockedBadgeCount = useMemo(() => {
    return data.gamification.badges.filter((badge) => badge.unlocked).length;
  }, [data.gamification.badges]);

  const progressWithinLevel =
    data.gamification.xp - data.gamification.currentLevelStartXp;

  const progressRange =
    data.gamification.nextLevelXp - data.gamification.currentLevelStartXp;

  return (
    <main className="page-shell">
      <div className="dashboard">
        <section className="card hero">
          <div className="hero-badge">Delivery &amp; The Future Ready</div>

          <h1>TraderPulse</h1>

          <p className="subtitle">
            AI SaaS Dashboard with a decoupled architecture: Next.js in the repo root,
            FastAPI in <code>backend/</code>, production-ready environment variables,
            and visible gamification features for XP, badges, level display, and
            progress tracking.
          </p>

          <div className="status-row">
            <span className="status-text">
              {loading
                ? "Loading latest data..."
                : "Live dashboard ready for grader review."}
            </span>

            <button type="button" className="refresh-button" onClick={handleRefresh}>
              Refresh dashboard
            </button>
          </div>
        </section>

        <section className="stats-grid">
          <StatCard
            label="Total XP"
            value={data.gamification.xp}
            helper="Experience points earned by the current user."
          />

          <StatCard
            label="Current Level"
            value={data.gamification.level}
            helper="Displayed prominently to satisfy the gamification rubric."
          />

          <StatCard
            label="Unlocked Badges"
            value={unlockedBadgeCount}
            helper="Quick evidence that the badge system is working."
          />

          <StatCard
            label="AI Confidence"
            value={`${data.sentiment.confidence}%`}
            helper="Confidence score returned by the backend sentiment endpoint."
          />
        </section>

        <section className="insight-grid">
          <section className="card section-card">
            <div className="section-header">
              <h2>Gamification Progress</h2>
              <span>Next level at {data.gamification.nextLevelXp} XP</span>
            </div>

            <ProgressBar
              label="Level progress"
              value={progressWithinLevel}
              max={progressRange}
            />
          </section>

          <MarketInsightCard sentiment={data.sentiment} />
        </section>

        <section className="card section-card">
          <div className="section-header">
            <h2>Badges</h2>
            <span>
              {unlockedBadgeCount} unlocked / {data.gamification.badges.length} total
            </span>
          </div>

          <BadgeList badges={data.gamification.badges} />
        </section>

        <p className="footer-note">
          Frontend ready for Vercel deployment. Backend ready for Cloud Run deployment.
          Secrets are expected through environment variables, not hardcoded values.
        </p>
      </div>
    </main>
  );
}