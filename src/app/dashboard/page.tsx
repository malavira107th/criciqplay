"use client";
import { unstable_noStore as noStore } from "next/cache";
import ClientLayout from "@/components/ClientLayout";
export const dynamic = "force-dynamic";

import { useEffect, useState } from "react";
import Link from "next/link";


import { Trophy, Star, Users, Calendar, ChevronRight, Plus } from "lucide-react";

interface UserStats {
  id: number;
  username: string;
  name: string | null;
  totalPoints: number;
  rank: number | null;
  teamsCount: number;
}

interface Team {
  id: number;
  name: string;
  totalPoints: number;
  createdAt: string;
  match: {
    id: number;
    homeTeam: string;
    awayTeam: string;
    matchDate: string;
    status: string;
    competition: string;
  };
}

interface Match {
  id: number;
  homeTeam: string;
  awayTeam: string;
  matchDate: string;
  competition: string;
  venue: string;
}

export default function DashboardPage() {
  noStore();
  const [stats, setStats] = useState<UserStats | null>(null);
  const [teams, setTeams] = useState<Team[]>([]);
  const [upcomingMatches, setUpcomingMatches] = useState<Match[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      const meRes = await fetch("/api/auth/me");
      if (!meRes.ok) {
        window.location.href = "/login";
        return;
      }
      const meData = await meRes.json();
      if (!meData.user) {
        window.location.href = "/login";
        return;
      }

      const [teamsRes, matchesRes] = await Promise.all([
        fetch("/api/teams"),
        fetch("/api/matches?status=upcoming&limit=3"),
      ]);

      const teamsData = await teamsRes.json();
      const matchesData = await matchesRes.json();

      setStats({
        id: meData.user.id,
        username: meData.user.username,
        name: meData.user.name,
        totalPoints: meData.user.totalPoints,
        rank: meData.user.rank,
        teamsCount: teamsData.teams?.length ?? 0,
      });
      setTeams(teamsData.teams ?? []);
      setUpcomingMatches(matchesData.matches ?? []);
      setLoading(false);
    }
    load();
  }, []);

  if (loading) {
    return (
      <ClientLayout>
        <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <div style={{ textAlign: "center", color: "var(--color-muted)" }}>
            <div style={{ fontSize: "1.125rem", fontWeight: 600 }}>Loading your dashboard...</div>
          </div>
        </div>
      </ClientLayout>
    );
  }

  const displayName = stats?.name ?? stats?.username ?? "Player";

  return (
    <ClientLayout>

      <main style={{ flex: 1, padding: "2.5rem 0" }}>
        <div className="container">
          {/* Header */}
          <div style={{ marginBottom: "2rem" }}>
            <h1 style={{ fontSize: "1.875rem", fontWeight: 800, color: "var(--color-brand-900)", marginBottom: "0.25rem" }}>
              Welcome back, {displayName}
            </h1>
            <p style={{ color: "var(--color-muted)", fontSize: "1rem" }}>
              Here&apos;s how your teams are performing.
            </p>
          </div>

          {/* Stats Row */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
              gap: "1rem",
              marginBottom: "2rem",
            }}
          >
            {[
              {
                icon: <Trophy size={22} />,
                label: "Total Points",
                value: stats?.totalPoints ?? 0,
                color: "var(--color-brand-600)",
                bg: "var(--color-brand-50)",
              },
              {
                icon: <Star size={22} />,
                label: "Global Rank",
                value: stats?.rank ? `#${stats.rank}` : "—",
                color: "oklch(50% 0.15 60)",
                bg: "oklch(95% 0.06 60)",
              },
              {
                icon: <Users size={22} />,
                label: "Teams Created",
                value: stats?.teamsCount ?? 0,
                color: "oklch(45% 0.15 230)",
                bg: "oklch(93% 0.05 230)",
              },
            ].map((stat) => (
              <div
                key={stat.label}
                className="card"
                style={{ display: "flex", alignItems: "center", gap: "1rem", padding: "1.25rem" }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    width: "44px",
                    height: "44px",
                    backgroundColor: stat.bg,
                    color: stat.color,
                    borderRadius: "10px",
                    flexShrink: 0,
                  }}
                >
                  {stat.icon}
                </div>
                <div>
                  <div style={{ fontSize: "0.8125rem", color: "var(--color-muted)", fontWeight: 500 }}>
                    {stat.label}
                  </div>
                  <div
                    style={{
                      fontSize: "1.5rem",
                      fontWeight: 800,
                      fontFamily: "var(--font-display)",
                      color: "var(--color-brand-900)",
                      lineHeight: 1.1,
                    }}
                  >
                    {stat.value}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Two Column Layout */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
              gap: "1.5rem",
            }}
          >
            {/* My Teams */}
            <div className="card">
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  marginBottom: "1.25rem",
                }}
              >
                <h2 style={{ fontSize: "1.0625rem", fontWeight: 700, color: "var(--color-brand-900)" }}>
                  My Teams
                </h2>
                <Link
                  href="/matches"
                  className="btn btn-primary btn-sm"
                  style={{ display: "flex", alignItems: "center", gap: "0.375rem" }}
                >
                  <Plus size={14} />
                  New Team
                </Link>
              </div>

              {teams.length === 0 ? (
                <div
                  style={{
                    textAlign: "center",
                    padding: "2rem 1rem",
                    color: "var(--color-muted)",
                  }}
                >
                  <Users size={32} style={{ margin: "0 auto 0.75rem", opacity: 0.4 }} />
                  <p style={{ fontSize: "0.9375rem", marginBottom: "1rem" }}>
                    You haven&apos;t created any teams yet.
                  </p>
                  <Link href="/matches" className="btn btn-primary btn-sm">
                    Browse Matches
                  </Link>
                </div>
              ) : (
                <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                  {teams.slice(0, 5).map((team) => (
                    <div
                      key={team.id}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        padding: "0.875rem",
                        backgroundColor: "var(--color-surface-2)",
                        borderRadius: "0.75rem",
                        gap: "0.75rem",
                      }}
                    >
                      <div style={{ minWidth: 0 }}>
                        <div
                          style={{
                            fontWeight: 600,
                            fontSize: "0.9375rem",
                            color: "var(--color-foreground)",
                            whiteSpace: "nowrap",
                            overflow: "hidden",
                            textOverflow: "ellipsis",
                          }}
                        >
                          {team.name}
                        </div>
                        <div style={{ fontSize: "0.8125rem", color: "var(--color-muted)", marginTop: "0.125rem" }}>
                          {team.match.homeTeam} vs {team.match.awayTeam}
                        </div>
                      </div>
                      <div style={{ textAlign: "right", flexShrink: 0 }}>
                        <div
                          style={{
                            fontSize: "1.125rem",
                            fontWeight: 800,
                            color: "var(--color-brand-600)",
                            fontFamily: "var(--font-display)",
                          }}
                        >
                          {team.totalPoints}
                        </div>
                        <div style={{ fontSize: "0.75rem", color: "var(--color-muted)" }}>pts</div>
                      </div>
                    </div>
                  ))}
                  {teams.length > 5 && (
                    <Link
                      href="/my-teams"
                      style={{
                        textAlign: "center",
                        fontSize: "0.875rem",
                        color: "var(--color-brand-600)",
                        fontWeight: 600,
                        textDecoration: "none",
                        padding: "0.5rem",
                      }}
                    >
                      View all {teams.length} teams
                    </Link>
                  )}
                </div>
              )}
            </div>

            {/* Upcoming Matches */}
            <div className="card">
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  marginBottom: "1.25rem",
                }}
              >
                <h2 style={{ fontSize: "1.0625rem", fontWeight: 700, color: "var(--color-brand-900)" }}>
                  Upcoming Matches
                </h2>
                <Link
                  href="/matches"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.25rem",
                    fontSize: "0.875rem",
                    color: "var(--color-brand-600)",
                    fontWeight: 600,
                    textDecoration: "none",
                  }}
                >
                  View all <ChevronRight size={14} />
                </Link>
              </div>

              {upcomingMatches.length === 0 ? (
                <div style={{ textAlign: "center", padding: "2rem 1rem", color: "var(--color-muted)" }}>
                  <Calendar size={32} style={{ margin: "0 auto 0.75rem", opacity: 0.4 }} />
                  <p style={{ fontSize: "0.9375rem" }}>No upcoming matches at the moment.</p>
                </div>
              ) : (
                <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                  {upcomingMatches.map((match) => (
                    <Link
                      key={match.id}
                      href={`/matches/${match.id}`}
                      style={{ textDecoration: "none" }}
                    >
                      <div
                        style={{
                          padding: "1rem",
                          backgroundColor: "var(--color-surface-2)",
                          borderRadius: "0.75rem",
                          border: "1px solid var(--color-border)",
                          transition: "border-color 0.15s",
                          cursor: "pointer",
                        }}
                        onMouseEnter={(e) => {
                          (e.currentTarget as HTMLElement).style.borderColor = "var(--color-brand-300)";
                        }}
                        onMouseLeave={(e) => {
                          (e.currentTarget as HTMLElement).style.borderColor = "var(--color-border)";
                        }}
                      >
                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "space-between",
                            marginBottom: "0.375rem",
                          }}
                        >
                          <span
                            style={{
                              fontSize: "0.75rem",
                              fontWeight: 600,
                              color: "var(--color-brand-600)",
                              backgroundColor: "var(--color-brand-50)",
                              padding: "0.2rem 0.5rem",
                              borderRadius: "9999px",
                            }}
                          >
                            {match.competition}
                          </span>
                          <span style={{ fontSize: "0.75rem", color: "var(--color-muted)" }}>
                            {new Date(match.matchDate).toLocaleDateString("en-IN", {
                              day: "numeric",
                              month: "short",
                            })}
                          </span>
                        </div>
                        <div
                          style={{
                            fontWeight: 700,
                            fontSize: "0.9375rem",
                            color: "var(--color-foreground)",
                          }}
                        >
                          {match.homeTeam} vs {match.awayTeam}
                        </div>
                        <div style={{ fontSize: "0.8125rem", color: "var(--color-muted)", marginTop: "0.25rem" }}>
                          {match.venue}
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Quick Links */}
          <div
            style={{
              display: "flex",
              gap: "1rem",
              flexWrap: "wrap",
              marginTop: "1.5rem",
            }}
          >
            <Link href="/leaderboard" className="btn btn-secondary">
              <Trophy size={16} />
              View Leaderboard
            </Link>
            <Link href="/matches" className="btn btn-secondary">
              <Calendar size={16} />
              All Matches
            </Link>
          </div>
        </div>
      </main>
    </ClientLayout>
  );
}
