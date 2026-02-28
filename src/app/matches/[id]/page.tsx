"use client";
import { unstable_noStore as noStore } from "next/cache";
import ClientLayout from "@/components/ClientLayout";
export const dynamic = "force-dynamic";

import { useEffect, useState, use } from "react";
import Link from "next/link";


import { Users, CheckCircle2, AlertCircle, ChevronLeft, Trophy } from "lucide-react";

interface Player {
  id: number;
  name: string;
  position: string;
  teamName: string;
  nationality: string;
  seasonGoals: number;
  seasonAssists: number;
  seasonCleanSheets: number;
  formRating: number;
}

interface Match {
  id: number;
  homeTeam: string;
  awayTeam: string;
  matchDate: string;
  competition: string;
  venue: string;
  status: string;
  homeScore: number | null;
  awayScore: number | null;
  players: Player[];
}

const POSITION_ORDER = ["GK", "DEF", "MID", "FWD"];
const POSITION_LABELS: Record<string, string> = {
  GK: "Goalkeeper",
  DEF: "Defender",
  MID: "Midfielder",
  FWD: "Forward",
};
const POSITION_LIMITS: Record<string, number> = {
  GK: 1,
  DEF: 4,
  MID: 4,
  FWD: 2,
};

export default function MatchDetailPage({ params }: { params: Promise<{ id: string }> }) {
  noStore();
  const { id } = use(params);
  const [match, setMatch] = useState<Match | null>(null);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState<Set<number>>(new Set());
  const [teamName, setTeamName] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [activePosition, setActivePosition] = useState<string>("GK");
  const [isLoggedIn, setIsLoggedIn] = useState<boolean | null>(null);

  useEffect(() => {
    fetch("/api/auth/me")
      .then((r) => r.json())
      .then((d) => setIsLoggedIn(!!d.user))
      .catch(() => setIsLoggedIn(false));
  }, []);

  useEffect(() => {
    fetch(`/api/matches/${id}`)
      .then((r) => r.json())
      .then((d) => {
        setMatch(d.match);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [id]);

  function togglePlayer(playerId: number, position: string) {
    setError("");
    const newSelected = new Set(selected);
    if (newSelected.has(playerId)) {
      newSelected.delete(playerId);
    } else {
      if (newSelected.size >= 11) {
        setError("You can only select 11 players.");
        return;
      }
      // Check position limit
      const playersInPosition = match?.players
        .filter((p) => newSelected.has(p.id) && p.position === position)
        .length ?? 0;
      const limit = POSITION_LIMITS[position] ?? 99;
      if (playersInPosition >= limit) {
        setError(`You can only select ${limit} ${POSITION_LABELS[position] ?? position}(s).`);
        return;
      }
      newSelected.add(playerId);
    }
    setSelected(newSelected);
  }

  async function handleSubmit() {
    if (!isLoggedIn) {
      window.location.href = "/login";
      return;
    }
    if (selected.size !== 11) {
      setError("Please select exactly 11 players.");
      return;
    }
    if (!teamName.trim()) {
      setError("Please enter a name for your team.");
      return;
    }
    setSubmitting(true);
    setError("");
    try {
      const res = await fetch("/api/teams", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          matchId: Number(id),
          name: teamName.trim(),
          playerIds: Array.from(selected),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Failed to create team. Please try again.");
        return;
      }
      setSuccess(true);
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  if (loading) {
    return (
      <ClientLayout>
        <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", color: "var(--color-muted)" }}>
          Loading match details...
        </div>
      </ClientLayout>
    );
  }

  if (!match) {
    return (
      <ClientLayout>
        <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", gap: "1rem", color: "var(--color-muted)" }}>
          <p>Match not found.</p>
          <Link href="/matches" className="btn btn-primary btn-sm">Back to Matches</Link>
        </div>
      </ClientLayout>
    );
  }

  if (success) {
    return (
      <ClientLayout>
        <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", padding: "2rem" }}>
          <div style={{ textAlign: "center", maxWidth: "420px" }}>
            <div style={{ display: "flex", justifyContent: "center", marginBottom: "1.25rem" }}>
              <CheckCircle2 size={56} style={{ color: "var(--color-brand-600)" }} />
            </div>
            <h2 style={{ fontSize: "1.5rem", fontWeight: 800, color: "var(--color-brand-900)", marginBottom: "0.75rem" }}>
              Team Created!
            </h2>
            <p style={{ color: "var(--color-muted)", marginBottom: "1.75rem", lineHeight: 1.6 }}>
              Your team <strong>&ldquo;{teamName}&rdquo;</strong> has been submitted for{" "}
              <strong>{match.homeTeam} vs {match.awayTeam}</strong>. Points will be updated after the match.
            </p>
            <div style={{ display: "flex", gap: "0.75rem", justifyContent: "center", flexWrap: "wrap" }}>
              <Link href="/dashboard" className="btn btn-primary">Go to Dashboard</Link>
              <Link href="/matches" className="btn btn-secondary">More Matches</Link>
            </div>
          </div>
        </div>
      </ClientLayout>
    );
  }

  const playersByPosition = POSITION_ORDER.reduce<Record<string, Player[]>>((acc, pos) => {
    acc[pos] = match.players.filter((p) => p.position === pos);
    return acc;
  }, {});

  const selectedCount = selected.size;
  const positionCounts = POSITION_ORDER.reduce<Record<string, number>>((acc, pos) => {
    acc[pos] = match.players.filter((p) => selected.has(p.id) && p.position === pos).length;
    return acc;
  }, {});

  return (
    <ClientLayout>

      <main style={{ flex: 1, padding: "2rem 0 3rem" }}>
        <div className="container">
          {/* Back */}
          <Link
            href="/matches"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.375rem",
              fontSize: "0.875rem",
              color: "var(--color-muted)",
              textDecoration: "none",
              marginBottom: "1.5rem",
            }}
          >
            <ChevronLeft size={15} />
            Back to Matches
          </Link>

          {/* Match Header */}
          <div
            className="card"
            style={{
              background: "linear-gradient(135deg, var(--color-brand-900) 0%, var(--color-brand-700) 100%)",
              color: "white",
              marginBottom: "1.5rem",
              padding: "2rem",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.75rem" }}>
              <span style={{ fontSize: "0.8125rem", fontWeight: 600, backgroundColor: "oklch(42% 0.18 145 / 0.3)", padding: "0.25rem 0.625rem", borderRadius: "9999px", color: "oklch(80% 0.12 145)" }}>
                {match.competition}
              </span>
              <span style={{ fontSize: "0.8125rem", color: "oklch(65% 0.06 145)" }}>
                {new Date(match.matchDate).toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "long", year: "numeric" })}
              </span>
            </div>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "1.5rem", flexWrap: "wrap" }}>
              <span style={{ fontSize: "clamp(1.25rem, 3vw, 1.75rem)", fontWeight: 800, fontFamily: "var(--font-display)" }}>{match.homeTeam}</span>
              {match.status === "completed" && match.homeScore !== null && match.awayScore !== null ? (
                <span style={{ fontSize: "clamp(1.5rem, 4vw, 2.25rem)", fontWeight: 800, fontFamily: "var(--font-display)", color: "oklch(72% 0.18 145)" }}>
                  {match.homeScore} – {match.awayScore}
                </span>
              ) : (
                <span style={{ fontSize: "1rem", color: "oklch(65% 0.06 145)", fontWeight: 600 }}>vs</span>
              )}
              <span style={{ fontSize: "clamp(1.25rem, 3vw, 1.75rem)", fontWeight: 800, fontFamily: "var(--font-display)" }}>{match.awayTeam}</span>
            </div>
            <p style={{ textAlign: "center", fontSize: "0.875rem", color: "oklch(65% 0.06 145)", marginTop: "0.5rem" }}>{match.venue}</p>
          </div>

          {match.status !== "upcoming" ? (
            <div className="card" style={{ textAlign: "center", padding: "2.5rem" }}>
              <Trophy size={40} style={{ margin: "0 auto 1rem", color: "var(--color-brand-500)" }} />
              <h3 style={{ fontSize: "1.125rem", fontWeight: 700, marginBottom: "0.5rem", color: "var(--color-brand-900)" }}>
                {match.status === "completed" ? "Match Completed" : "Match In Progress"}
              </h3>
              <p style={{ color: "var(--color-muted)", marginBottom: "1.25rem" }}>
                Team building is only available for upcoming matches.
              </p>
              <Link href="/leaderboard" className="btn btn-primary btn-sm">View Leaderboard</Link>
            </div>
          ) : (
            <div style={{ display: "grid", gridTemplateColumns: "1fr 320px", gap: "1.5rem", alignItems: "start" }} className="match-grid">
              <style>{`@media (max-width: 900px) { .match-grid { grid-template-columns: 1fr !important; } }`}</style>

              {/* Player Selection */}
              <div>
                {/* Position Tabs */}
                <div style={{ display: "flex", gap: "0.375rem", marginBottom: "1.25rem", flexWrap: "wrap" }}>
                  {POSITION_ORDER.map((pos) => (
                    <button
                      key={pos}
                      onClick={() => setActivePosition(pos)}
                      className="btn btn-sm"
                      style={{
                        backgroundColor: activePosition === pos ? "var(--color-brand-600)" : "transparent",
                        color: activePosition === pos ? "white" : "var(--color-foreground)",
                        border: `1.5px solid ${activePosition === pos ? "var(--color-brand-600)" : "var(--color-border)"}`,
                      }}
                    >
                      {POSITION_LABELS[pos]} ({positionCounts[pos]}/{POSITION_LIMITS[pos]})
                    </button>
                  ))}
                </div>

                {/* Players List */}
                <div style={{ display: "flex", flexDirection: "column", gap: "0.625rem" }}>
                  {(playersByPosition[activePosition] ?? []).map((player) => {
                    const isSelected = selected.has(player.id);
                    return (
                      <div
                        key={player.id}
                        onClick={() => togglePlayer(player.id, player.position)}
                        style={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          padding: "0.875rem 1rem",
                          backgroundColor: isSelected ? "var(--color-brand-50)" : "var(--color-surface)",
                          border: `1.5px solid ${isSelected ? "var(--color-brand-400)" : "var(--color-border)"}`,
                          borderRadius: "0.875rem",
                          cursor: "pointer",
                          transition: "all 0.15s",
                          gap: "0.75rem",
                        }}
                      >
                        <div style={{ display: "flex", alignItems: "center", gap: "0.875rem", minWidth: 0 }}>
                          {/* Position Badge */}
                          <span
                            className={`badge pos-${player.position.toLowerCase()}`}
                            style={{ flexShrink: 0, fontSize: "0.6875rem" }}
                          >
                            {player.position}
                          </span>
                          <div style={{ minWidth: 0 }}>
                            <div style={{ fontWeight: 600, fontSize: "0.9375rem", color: "var(--color-foreground)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                              {player.name}
                            </div>
                            <div style={{ fontSize: "0.8125rem", color: "var(--color-muted)" }}>
                              {player.teamName} &bull; {player.nationality}
                            </div>
                          </div>
                        </div>
                        <div style={{ display: "flex", alignItems: "center", gap: "1.25rem", flexShrink: 0 }}>
                          {/* Stats */}
                          <div style={{ display: "flex", gap: "0.875rem", fontSize: "0.8125rem" }}>
                            <span style={{ textAlign: "center" }}>
                              <div style={{ fontWeight: 700, color: "var(--color-brand-700)" }}>{player.seasonGoals}</div>
                              <div style={{ color: "var(--color-muted)" }}>G</div>
                            </span>
                            <span style={{ textAlign: "center" }}>
                              <div style={{ fontWeight: 700, color: "var(--color-brand-700)" }}>{player.seasonAssists}</div>
                              <div style={{ color: "var(--color-muted)" }}>A</div>
                            </span>
                            <span style={{ textAlign: "center" }}>
                              <div style={{ fontWeight: 700, color: "oklch(45% 0.15 230)" }}>{player.formRating.toFixed(1)}</div>
                              <div style={{ color: "var(--color-muted)" }}>Form</div>
                            </span>
                          </div>
                          {/* Checkbox */}
                          <div
                            style={{
                              width: "22px",
                              height: "22px",
                              borderRadius: "6px",
                              border: `2px solid ${isSelected ? "var(--color-brand-500)" : "var(--color-border)"}`,
                              backgroundColor: isSelected ? "var(--color-brand-500)" : "transparent",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              flexShrink: 0,
                            }}
                          >
                            {isSelected && (
                              <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                                <path d="M2 6l3 3 5-5" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                              </svg>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Team Summary Sidebar */}
              <div style={{ position: "sticky", top: "80px" }}>
                <div className="card">
                  <h3 style={{ fontSize: "1rem", fontWeight: 700, marginBottom: "1.25rem", color: "var(--color-brand-900)" }}>
                    Your Team ({selectedCount}/11)
                  </h3>

                  {/* Progress */}
                  <div style={{ marginBottom: "1.25rem" }}>
                    <div style={{ height: "6px", backgroundColor: "var(--color-border)", borderRadius: "9999px", overflow: "hidden" }}>
                      <div
                        style={{
                          height: "100%",
                          width: `${(selectedCount / 11) * 100}%`,
                          backgroundColor: selectedCount === 11 ? "var(--color-brand-500)" : "var(--color-brand-400)",
                          borderRadius: "9999px",
                          transition: "width 0.3s",
                        }}
                      />
                    </div>
                    <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.75rem", color: "var(--color-muted)", marginTop: "0.375rem" }}>
                      <span>{selectedCount} selected</span>
                      <span>{11 - selectedCount} remaining</span>
                    </div>
                  </div>

                  {/* Position Summary */}
                  <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem", marginBottom: "1.25rem" }}>
                    {POSITION_ORDER.map((pos) => (
                      <div key={pos} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: "0.875rem" }}>
                        <span style={{ color: "var(--color-muted)" }}>{POSITION_LABELS[pos]}</span>
                        <span style={{ fontWeight: 600, color: positionCounts[pos] === POSITION_LIMITS[pos] ? "var(--color-brand-600)" : "var(--color-foreground)" }}>
                          {positionCounts[pos]}/{POSITION_LIMITS[pos]}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Team Name */}
                  <div style={{ marginBottom: "1rem" }}>
                    <label className="label" htmlFor="teamName">Team Name</label>
                    <input
                      id="teamName"
                      type="text"
                      className="input"
                      placeholder="e.g. My Dream XI"
                      value={teamName}
                      onChange={(e) => setTeamName(e.target.value)}
                      maxLength={50}
                    />
                  </div>

                  {error && (
                    <div style={{ display: "flex", alignItems: "flex-start", gap: "0.5rem", backgroundColor: "oklch(94% 0.05 25)", border: "1px solid oklch(85% 0.08 25)", borderRadius: "0.625rem", padding: "0.625rem 0.875rem", marginBottom: "1rem", fontSize: "0.8125rem", color: "oklch(38% 0.15 25)" }}>
                      <AlertCircle size={14} style={{ flexShrink: 0, marginTop: "1px" }} />
                      {error}
                    </div>
                  )}

                  {isLoggedIn === false ? (
                    <Link href="/login" className="btn btn-primary" style={{ width: "100%", justifyContent: "center" }}>
                      Sign In to Submit
                    </Link>
                  ) : (
                    <button
                      onClick={handleSubmit}
                      disabled={submitting || selectedCount !== 11 || !teamName.trim()}
                      className="btn btn-primary"
                      style={{ width: "100%", justifyContent: "center" }}
                    >
                      {submitting ? "Submitting..." : (
                        <>
                          <Users size={16} />
                          Submit Team
                        </>
                      )}
                    </button>
                  )}

                  <p style={{ fontSize: "0.75rem", color: "var(--color-muted)", textAlign: "center", marginTop: "0.75rem", lineHeight: 1.5 }}>
                    Formation: 1 GK · 4 DEF · 4 MID · 2 FWD
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
    </ClientLayout>
  );
}
