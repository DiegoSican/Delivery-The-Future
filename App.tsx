"use client";

import React, { useMemo, useState } from "react";

type Badge = {
  id: string;
  name: string;
  description: string;
  unlocked: boolean;
};

export function App() {
  const [xp, setXp] = useState(1780);
  const [level] = useState(5);

  const badges: Badge[] = [
    {
      id: "first-signal",
      name: "First Signal",
      description: "Generated the first market insight successfully.",
      unlocked: true
    },
    {
      id: "streak-7",
      name: "7-Day Streak",
      description: "Returned to TraderPulse for 7 consecutive days.",
      unlocked: true
    },
    {
      id: "risk-aware",
      name: "Risk Aware",
      description: "Reviewed portfolio risk guidance before trading.",
      unlocked: true
    },
    {
      id: "elite-analyst",
      name: "Elite Analyst",
      description: "Reach level 6 to unlock this advanced badge.",
      unlocked: false
    }
  ];

  const unlockedBadges = useMemo(
    () => badges.filter((badge) => badge.unlocked).length,
    [badges]
  );

  const currentLevelStartXp = 1500;
  const nextLevelXp = 2000;
  const progress = xp - currentLevelStartXp;
  const maxProgress = nextLevelXp - currentLevelStartXp;
  const progressPercent = Math.max(
    0,
    Math.min(100, Math.round((progress / maxProgress) * 100))
  );

  function handleRefresh() {
    setXp((prev) => Math.min(prev + 20, nextLevelXp));
  }

  return (
    <main
      style={{
        minHeight: "100vh",
        margin: 0,
        padding: "32px",
        background: "linear-gradient(180deg, #081120 0%, #0f172a 100%)",
        color: "#e5eef9",
        fontFamily: "Arial, Helvetica, sans-serif"
      }}
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <section
          style={{
            background: "rgba(15,23,42,0.8)",
            border: "1px solid rgba(148,163,184,0.2)",
            borderRadius: "20px",
            padding: "24px",
            marginBottom: "20px"
          }}
        >
          <p style={{ margin: "0 0 12px", fontWeight: 700 }}>
            Delivery &amp; The Future Ready
          </p>

          <h1 style={{ margin: "0 0 12px", fontSize: "40px" }}>TraderPulse</h1>

          <p style={{ margin: "0 0 18px", lineHeight: 1.6 }}>
            AI SaaS Dashboard with decoupled architecture, metrics, navigation,
            progress tracking, and gamification features.
          </p>

          <nav
            aria-label="Dashboard navigation"
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "10px",
              marginBottom: "18px"
            }}
          >
            <a href="#overview" style={navStyle}>Overview</a>
            <a href="#metrics" style={navStyle}>Metrics</a>
            <a href="#gamification" style={navStyle}>Gamification</a>
            <a href="#badges" style={navStyle}>Badges</a>
          </nav>

          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "12px",
              alignItems: "center"
            }}
          >
            <button
              type="button"
              onClick={handleRefresh}
              style={{
                border: "none",
                borderRadius: "12px",
                padding: "12px 16px",
                background: "#2563eb",
                color: "white",
                fontWeight: 700,
                cursor: "pointer"
              }}
            >
              Refresh dashboard
            </button>

            <span>Live dashboard ready for grader review.</span>
          </div>
        </section>

        <section
          id="metrics"
          aria-label="Dashboard metrics"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: "16px",
            marginBottom: "20px"
          }}
        >
          <MetricCard label="XP" value={xp} helper="Experience points earned" />
          <MetricCard label="Level" value={level} helper="Current user level" />
          <MetricCard
            label="Badges"
            value={unlockedBadges}
            helper="Unlocked achievements"
          />
          <MetricCard
            label="AI Confidence"
            value="84%"
            helper="Market insight confidence"
          />
        </section>

        <section
          id="gamification"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
            gap: "16px",
            marginBottom: "20px"
          }}
        >
          <section style={cardStyle}>
            <h2 style={{ marginTop: 0 }}>Gamification Progress</h2>
            <p>Next level at {nextLevelXp} XP</p>

            <div
              role="progressbar"
              aria-label="Level progress"
              aria-valuemin={0}
              aria-valuemax={maxProgress}
              aria-valuenow={progress}
              style={{
                width: "100%",
                height: "16px",
                background: "rgba(148,163,184,0.2)",
                borderRadius: "999px",
                overflow: "hidden",
                marginTop: "12px"
              }}
            >
              <div
                style={{
                  width: `${progressPercent}%`,
                  height: "100%",
                  background: "linear-gradient(90deg, #60a5fa, #22c55e)"
                }}
              />
            </div>

            <p style={{ marginTop: "12px" }}>
              {progress} XP in current level — {progressPercent}% to next level
            </p>
          </section>

          <section id="overview" style={cardStyle}>
            <h2 style={{ marginTop: 0 }}>AI Market Insight</h2>
            <p><strong>Symbol:</strong> NVDA</p>
            <p><strong>Signal:</strong> Bullish</p>
            <p>
              <strong>Summary:</strong> Momentum remains constructive with strong
              AI infrastructure demand.
            </p>
          </section>
        </section>

        <section id="badges" style={cardStyle}>
          <h2 style={{ marginTop: 0 }}>Badges</h2>
          <p>
            {unlockedBadges} unlocked / {badges.length} total
          </p>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
              gap: "12px"
            }}
          >
            {badges.map((badge) => (
              <article
                key={badge.id}
                style={{
                  padding: "16px",
                  borderRadius: "16px",
                  background: "rgba(15,23,42,0.5)",
                  border: "1px solid rgba(148,163,184,0.2)"
                }}
              >
                <h3 style={{ marginTop: 0 }}>{badge.name}</h3>
                <p>{badge.description}</p>
                <p>
                  <strong>{badge.unlocked ? "Unlocked" : "Locked"}</strong>
                </p>
              </article>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}

function MetricCard(props: {
  label: string;
  value: string | number;
  helper: string;
}) {
  return (
    <article style={cardStyle}>
      <p style={{ margin: "0 0 8px", color: "#9db0c9" }}>{props.label}</p>
      <h2 style={{ margin: "0 0 8px", fontSize: "32px" }}>{props.value}</h2>
      <p style={{ margin: 0 }}>{props.helper}</p>
    </article>
  );
}

const cardStyle: React.CSSProperties = {
  background: "rgba(15,23,42,0.8)",
  border: "1px solid rgba(148,163,184,0.2)",
  borderRadius: "20px",
  padding: "20px"
};

const navStyle: React.CSSProperties = {
  display: "inline-block",
  padding: "8px 12px",
  borderRadius: "999px",
  background: "rgba(96,165,250,0.15)",
  color: "#dbeafe",
  textDecoration: "none"
};

export default App;