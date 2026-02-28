"use client";
import { unstable_noStore as noStore } from "next/cache";
import ClientLayout from "@/components/ClientLayout";
export const dynamic = "force-dynamic";

import { useEffect, useState } from "react";


import { Trophy, Medal, Star } from "lucide-react";

interface LeaderboardEntry {
  rank: number;
  userId: number;
  username: string;
  name: string | null;
  totalPoints: number;
  teamsCount: number;
}

export default function LeaderboardPage() {
  noStore();
  const [entries, setEntries] = useState<LeaderboardEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentUserId, setCurrentUserId] = useState<number | null>(null);

  useEffect(() => {
    Promise.all([
      fetch("/api/leaderboard").then((r) => r.json()),
      fetch("/api/auth/me").then((r) => r.json()),
    ]).then(([lb, me]) => {
      setEntries(lb.leaderboard ?? []);
      setCurrentUserId(me.user?.id ?? null);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  const rankIcon = (rank: number) => {
    if (rank === 1) return <Trophy size={18} style={{ color: "oklch(70% 0.18 85)" }} />;
    if (rank === 2) return <Medal size={18} style={{ color: "oklch(65% 0.05 200)" }} />;
    if (rank === 3) return <Medal size={18} style={{ color: "oklch(58% 0.12 50)" }} />;
    return null;
  };

  return (
    <ClientLayout>

      <main style={{ flex: 1, padding: "2.5rem 0" }}>
        <div className="container" style={{ maxWidth: "800px" }}>
          {/* Header */}
          <div style={{ textAlign: "center", marginBottom: "2.5rem" }}>
            <div style={{ display: "flex", justifyContent: "center", marginBottom: "1rem" }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "center", width: "56px", height: "56px", backgroundColor: "var(--color-brand-50)", borderRadius: "16px" }}>
                <Trophy size={28} style={{ color: "var(--color-brand-600)" }} />
              </div>
            </div>
            <h1 style={{ fontSize: "clamp(1.75rem, 4vw, 2.25rem)", fontWeight: 800, color: "var(--color-brand-900)", marginBottom: "0.5rem" }}>
              Global Leaderboard
            </h1>
            <p style={{ color: "var(--color-muted)", fontSize: "1rem" }}>
              Rankings are based on total points earned across all teams and matches.
            </p>
          </div>

          {/* Top 3 Podium */}
          {!loading && entries.length >= 3 && (
            <div
              style={{
                display: "flex",
                alignItems: "flex-end",
                justifyContent: "center",
                gap: "0.75rem",
                marginBottom: "2rem",
              }}
            >
              {/* 2nd */}
              <div
                style={{
                  flex: 1,
                  maxWidth: "180px",
                  backgroundColor: "var(--color-surface)",
                  border: "1px solid var(--color-border)",
                  borderRadius: "1rem 1rem 0 0",
                  padding: "1.25rem 1rem",
                  textAlign: "center",
                  paddingTop: "2rem",
                }}
              >
                <Medal size={24} style={{ color: "oklch(65% 0.05 200)", margin: "0 auto 0.5rem" }} />
                <div style={{ fontWeight: 700, fontSize: "0.9375rem", color: "var(--color-foreground)", marginBottom: "0.25rem" }}>
                  {entries[1].name ?? entries[1].username}
                </div>
                <div style={{ fontSize: "0.8125rem", color: "var(--color-muted)", marginBottom: "0.5rem" }}>@{entries[1].username}</div>
                <div style={{ fontSize: "1.25rem", fontWeight: 800, color: "var(--color-brand-700)", fontFamily: "var(--font-display)" }}>
                  {entries[1].totalPoints}
                </div>
                <div style={{ fontSize: "0.75rem", color: "var(--color-muted)" }}>pts</div>
              </div>

              {/* 1st */}
              <div
                style={{
                  flex: 1,
                  maxWidth: "200px",
                  background: "linear-gradient(135deg, var(--color-brand-800), var(--color-brand-600))",
                  borderRadius: "1rem 1rem 0 0",
                  padding: "1.5rem 1rem 1.25rem",
                  textAlign: "center",
                  color: "white",
                }}
              >
                <Trophy size={28} style={{ color: "oklch(80% 0.18 85)", margin: "0 auto 0.5rem" }} />
                <div style={{ fontWeight: 700, fontSize: "1rem", marginBottom: "0.25rem" }}>
                  {entries[0].name ?? entries[0].username}
                </div>
                <div style={{ fontSize: "0.8125rem", color: "oklch(75% 0.06 145)", marginBottom: "0.5rem" }}>@{entries[0].username}</div>
                <div style={{ fontSize: "1.5rem", fontWeight: 800, fontFamily: "var(--font-display)", color: "oklch(80% 0.18 85)" }}>
                  {entries[0].totalPoints}
                </div>
                <div style={{ fontSize: "0.75rem", color: "oklch(70% 0.06 145)" }}>pts</div>
              </div>

              {/* 3rd */}
              <div
                style={{
                  flex: 1,
                  maxWidth: "180px",
                  backgroundColor: "var(--color-surface)",
                  border: "1px solid var(--color-border)",
                  borderRadius: "1rem 1rem 0 0",
                  padding: "1rem",
                  textAlign: "center",
                  paddingTop: "2.5rem",
                }}
              >
                <Medal size={22} style={{ color: "oklch(58% 0.12 50)", margin: "0 auto 0.5rem" }} />
                <div style={{ fontWeight: 700, fontSize: "0.9375rem", color: "var(--color-foreground)", marginBottom: "0.25rem" }}>
                  {entries[2].name ?? entries[2].username}
                </div>
                <div style={{ fontSize: "0.8125rem", color: "var(--color-muted)", marginBottom: "0.5rem" }}>@{entries[2].username}</div>
                <div style={{ fontSize: "1.125rem", fontWeight: 800, color: "var(--color-brand-700)", fontFamily: "var(--font-display)" }}>
                  {entries[2].totalPoints}
                </div>
                <div style={{ fontSize: "0.75rem", color: "var(--color-muted)" }}>pts</div>
              </div>
            </div>
          )}

          {/* Full Table */}
          {loading ? (
            <div style={{ textAlign: "center", padding: "3rem", color: "var(--color-muted)" }}>
              Loading leaderboard...
            </div>
          ) : entries.length === 0 ? (
            <div style={{ textAlign: "center", padding: "3rem", color: "var(--color-muted)" }}>
              <Star size={40} style={{ margin: "0 auto 1rem", opacity: 0.3 }} />
              <p>No rankings yet. Be the first to create a team!</p>
            </div>
          ) : (
            <div className="card" style={{ padding: 0, overflow: "hidden" }}>
              <table style={{ width: "100%", borderCollapse: "collapse" }}>
                <thead>
                  <tr style={{ backgroundColor: "var(--color-surface-2)", borderBottom: "1px solid var(--color-border)" }}>
                    <th style={{ padding: "0.875rem 1rem", textAlign: "left", fontSize: "0.8125rem", fontWeight: 600, color: "var(--color-muted)", width: "60px" }}>Rank</th>
                    <th style={{ padding: "0.875rem 1rem", textAlign: "left", fontSize: "0.8125rem", fontWeight: 600, color: "var(--color-muted)" }}>Player</th>
                    <th style={{ padding: "0.875rem 1rem", textAlign: "center", fontSize: "0.8125rem", fontWeight: 600, color: "var(--color-muted)" }}>Teams</th>
                    <th style={{ padding: "0.875rem 1rem", textAlign: "right", fontSize: "0.8125rem", fontWeight: 600, color: "var(--color-muted)" }}>Points</th>
                  </tr>
                </thead>
                <tbody>
                  {entries.map((entry, idx) => {
                    const isCurrentUser = entry.userId === currentUserId;
                    return (
                      <tr
                        key={entry.userId}
                        style={{
                          borderBottom: idx < entries.length - 1 ? "1px solid var(--color-border)" : "none",
                          backgroundColor: isCurrentUser ? "var(--color-brand-50)" : "transparent",
                          transition: "background-color 0.15s",
                        }}
                      >
                        <td style={{ padding: "1rem", textAlign: "center" }}>
                          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "0.25rem" }}>
                            {rankIcon(entry.rank) ?? (
                              <span style={{ fontWeight: 700, fontSize: "0.9375rem", color: "var(--color-muted)" }}>
                                {entry.rank}
                              </span>
                            )}
                          </div>
                        </td>
                        <td style={{ padding: "1rem" }}>
                          <div style={{ fontWeight: 600, fontSize: "0.9375rem", color: "var(--color-foreground)" }}>
                            {entry.name ?? entry.username}
                            {isCurrentUser && (
                              <span style={{ marginLeft: "0.5rem", fontSize: "0.75rem", fontWeight: 600, backgroundColor: "var(--color-brand-100)", color: "var(--color-brand-700)", padding: "0.125rem 0.5rem", borderRadius: "9999px" }}>
                                You
                              </span>
                            )}
                          </div>
                          <div style={{ fontSize: "0.8125rem", color: "var(--color-muted)" }}>@{entry.username}</div>
                        </td>
                        <td style={{ padding: "1rem", textAlign: "center", fontSize: "0.9375rem", color: "var(--color-muted)" }}>
                          {entry.teamsCount}
                        </td>
                        <td style={{ padding: "1rem", textAlign: "right" }}>
                          <span style={{ fontWeight: 800, fontSize: "1.0625rem", color: "var(--color-brand-700)", fontFamily: "var(--font-display)" }}>
                            {entry.totalPoints}
                          </span>
                          <span style={{ fontSize: "0.75rem", color: "var(--color-muted)", marginLeft: "0.25rem" }}>pts</span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </main>
    </ClientLayout>
  );
}
