"use client";
import { unstable_noStore as noStore } from "next/cache";
import ClientLayout from "@/components/ClientLayout";
export const dynamic = "force-dynamic";

import { useEffect, useState } from "react";
import Link from "next/link";


import { Users, Trophy, Calendar, ChevronRight, Plus } from "lucide-react";

interface TeamPlayer {
  id: number;
  name: string;
  position: string;
  teamName: string;
  points: number;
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
  players: TeamPlayer[];
}

const POSITION_COLORS: Record<string, string> = {
  GK: "oklch(45% 0.15 60)",
  DEF: "oklch(38% 0.15 230)",
  MID: "oklch(40% 0.15 145)",
  FWD: "oklch(45% 0.15 25)",
};
const POSITION_BG: Record<string, string> = {
  GK: "oklch(92% 0.06 60)",
  DEF: "oklch(91% 0.05 230)",
  MID: "oklch(91% 0.05 145)",
  FWD: "oklch(92% 0.06 25)",
};

export default function MyTeamsPage() {
  noStore();
  const [teams, setTeams] = useState<Team[]>([]);
  const [loading, setLoading] = useState(true);
  const [expandedTeam, setExpandedTeam] = useState<number | null>(null);

  useEffect(() => {
    fetch("/api/auth/me").then((r) => r.json()).then((d) => {
      if (!d.user) { window.location.href = "/login"; return; }
      fetch("/api/teams").then((r) => r.json()).then((td) => {
        setTeams(td.teams ?? []);
        setLoading(false);
      }).catch(() => setLoading(false));
    }).catch(() => { window.location.href = "/login"; });
  }, []);

  if (loading) {
    return (
      <ClientLayout>
        <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", color: "var(--color-muted)" }}>
          Loading your teams...
        </div>
      </ClientLayout>
    );
  }

  return (
    <ClientLayout>

      <main style={{ flex: 1, padding: "2.5rem 0" }}>
        <div className="container">
          {/* Header */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "2rem", flexWrap: "wrap", gap: "1rem" }}>
            <div>
              <h1 style={{ fontSize: "clamp(1.5rem, 4vw, 2rem)", fontWeight: 800, color: "var(--color-brand-900)", marginBottom: "0.25rem" }}>
                My Teams
              </h1>
              <p style={{ color: "var(--color-muted)", fontSize: "0.9375rem" }}>
                {teams.length} team{teams.length !== 1 ? "s" : ""} created
              </p>
            </div>
            <Link href="/matches" className="btn btn-primary" style={{ display: "flex", alignItems: "center", gap: "0.375rem" }}>
              <Plus size={16} />
              New Team
            </Link>
          </div>

          {teams.length === 0 ? (
            <div style={{ textAlign: "center", padding: "4rem 2rem" }}>
              <Users size={48} style={{ margin: "0 auto 1.25rem", color: "var(--color-brand-300)" }} />
              <h2 style={{ fontSize: "1.25rem", fontWeight: 700, color: "var(--color-brand-900)", marginBottom: "0.75rem" }}>
                No teams yet
              </h2>
              <p style={{ color: "var(--color-muted)", marginBottom: "1.5rem", maxWidth: "380px", margin: "0 auto 1.5rem" }}>
                Browse upcoming matches and create your first team to start earning points.
              </p>
              <Link href="/matches" className="btn btn-primary">Browse Matches</Link>
            </div>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
              {teams.map((team) => {
                const isExpanded = expandedTeam === team.id;
                const statusColor = team.match.status === "completed"
                  ? { bg: "oklch(93% 0.01 145)", color: "oklch(40% 0.02 145)" }
                  : team.match.status === "live"
                  ? { bg: "oklch(93% 0.08 145)", color: "oklch(30% 0.15 145)" }
                  : { bg: "oklch(93% 0.05 230)", color: "oklch(33% 0.15 230)" };

                return (
                  <div key={team.id} className="card" style={{ padding: 0, overflow: "hidden" }}>
                    {/* Team Header */}
                    <div
                      style={{ padding: "1.25rem 1.5rem", cursor: "pointer" }}
                      onClick={() => setExpandedTeam(isExpanded ? null : team.id)}
                    >
                      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "1rem", flexWrap: "wrap" }}>
                        <div style={{ minWidth: 0 }}>
                          <div style={{ display: "flex", alignItems: "center", gap: "0.625rem", marginBottom: "0.375rem", flexWrap: "wrap" }}>
                            <span style={{ fontWeight: 700, fontSize: "1rem", color: "var(--color-foreground)" }}>{team.name}</span>
                            <span style={{ fontSize: "0.75rem", fontWeight: 600, backgroundColor: statusColor.bg, color: statusColor.color, padding: "0.2rem 0.5rem", borderRadius: "9999px" }}>
                              {team.match.status.charAt(0).toUpperCase() + team.match.status.slice(1)}
                            </span>
                          </div>
                          <div style={{ display: "flex", alignItems: "center", gap: "1rem", fontSize: "0.8125rem", color: "var(--color-muted)", flexWrap: "wrap" }}>
                            <span style={{ display: "flex", alignItems: "center", gap: "0.25rem" }}>
                              <Trophy size={12} />
                              {team.match.competition}
                            </span>
                            <span style={{ display: "flex", alignItems: "center", gap: "0.25rem" }}>
                              <Users size={12} />
                              {team.match.homeTeam} vs {team.match.awayTeam}
                            </span>
                            <span style={{ display: "flex", alignItems: "center", gap: "0.25rem" }}>
                              <Calendar size={12} />
                              {new Date(team.match.matchDate).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
                            </span>
                          </div>
                        </div>
                        <div style={{ display: "flex", alignItems: "center", gap: "1rem", flexShrink: 0 }}>
                          <div style={{ textAlign: "right" }}>
                            <div style={{ fontSize: "1.625rem", fontWeight: 800, color: "var(--color-brand-700)", fontFamily: "var(--font-display)", lineHeight: 1 }}>
                              {team.totalPoints}
                            </div>
                            <div style={{ fontSize: "0.75rem", color: "var(--color-muted)" }}>points</div>
                          </div>
                          <ChevronRight
                            size={18}
                            style={{
                              color: "var(--color-muted)",
                              transform: isExpanded ? "rotate(90deg)" : "none",
                              transition: "transform 0.2s",
                            }}
                          />
                        </div>
                      </div>
                    </div>

                    {/* Expanded Player List */}
                    {isExpanded && team.players.length > 0 && (
                      <div style={{ borderTop: "1px solid var(--color-border)", padding: "1rem 1.5rem" }}>
                        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: "0.5rem" }}>
                          {team.players.map((player) => (
                            <div
                              key={player.id}
                              style={{
                                display: "flex",
                                alignItems: "center",
                                gap: "0.625rem",
                                padding: "0.5rem 0.75rem",
                                backgroundColor: "var(--color-surface-2)",
                                borderRadius: "0.625rem",
                              }}
                            >
                              <span
                                style={{
                                  fontSize: "0.6875rem",
                                  fontWeight: 700,
                                  backgroundColor: POSITION_BG[player.position] ?? "var(--color-surface-2)",
                                  color: POSITION_COLORS[player.position] ?? "var(--color-muted)",
                                  padding: "0.15rem 0.4rem",
                                  borderRadius: "4px",
                                  flexShrink: 0,
                                }}
                              >
                                {player.position}
                              </span>
                              <span style={{ fontSize: "0.875rem", fontWeight: 600, color: "var(--color-foreground)", flex: 1, minWidth: 0, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                                {player.name}
                              </span>
                              {player.points > 0 && (
                                <span style={{ fontSize: "0.8125rem", fontWeight: 700, color: "var(--color-brand-600)", flexShrink: 0 }}>
                                  +{player.points}
                                </span>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </main>
    </ClientLayout>
  );
}
