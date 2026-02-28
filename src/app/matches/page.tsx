"use client";
import { unstable_noStore as noStore } from "next/cache";
import ClientLayout from "@/components/ClientLayout";
export const dynamic = "force-dynamic";

import { useEffect, useState } from "react";
import Link from "next/link";


import { Calendar, MapPin, ChevronRight, Search } from "lucide-react";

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
}

const STATUS_LABELS: Record<string, string> = {
  upcoming: "Upcoming",
  live: "Live",
  completed: "Completed",
};

const STATUS_COLORS: Record<string, { bg: string; color: string }> = {
  upcoming: { bg: "oklch(93% 0.05 230)", color: "oklch(33% 0.15 230)" },
  live: { bg: "oklch(93% 0.08 145)", color: "oklch(30% 0.15 145)" },
  completed: { bg: "oklch(93% 0.01 145)", color: "oklch(40% 0.02 145)" },
};

export default function MatchesPage() {
  noStore();
  const [matches, setMatches] = useState<Match[]>([]);
  const [filter, setFilter] = useState<"all" | "upcoming" | "live" | "completed">("all");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/matches")
      .then((r) => r.json())
      .then((d) => {
        setMatches(d.matches ?? []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const filtered = matches.filter((m) => {
    const matchesFilter = filter === "all" || m.status === filter;
    const matchesSearch =
      search.trim() === "" ||
      m.homeTeam.toLowerCase().includes(search.toLowerCase()) ||
      m.awayTeam.toLowerCase().includes(search.toLowerCase()) ||
      m.competition.toLowerCase().includes(search.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <ClientLayout>

      <main style={{ flex: 1, padding: "2.5rem 0" }}>
        <div className="container">
          {/* Header */}
          <div style={{ marginBottom: "2rem" }}>
            <h1
              style={{
                fontSize: "clamp(1.75rem, 4vw, 2.25rem)",
                fontWeight: 800,
                color: "var(--color-brand-900)",
                marginBottom: "0.5rem",
              }}
            >
              Matches
            </h1>
            <p style={{ color: "var(--color-muted)", fontSize: "1rem" }}>
              Browse upcoming and recent matches. Select a match to build your team.
            </p>
          </div>

          {/* Filters */}
          <div
            style={{
              display: "flex",
              gap: "0.75rem",
              flexWrap: "wrap",
              alignItems: "center",
              marginBottom: "1.5rem",
            }}
          >
            {/* Status Filter */}
            <div style={{ display: "flex", gap: "0.375rem", flexWrap: "wrap" }}>
              {(["all", "upcoming", "live", "completed"] as const).map((s) => (
                <button
                  key={s}
                  onClick={() => setFilter(s)}
                  className="btn btn-sm"
                  style={{
                    backgroundColor: filter === s ? "var(--color-brand-600)" : "transparent",
                    color: filter === s ? "white" : "var(--color-foreground)",
                    border: `1.5px solid ${filter === s ? "var(--color-brand-600)" : "var(--color-border)"}`,
                  }}
                >
                  {s.charAt(0).toUpperCase() + s.slice(1)}
                </button>
              ))}
            </div>

            {/* Search */}
            <div style={{ position: "relative", marginLeft: "auto" }}>
              <Search
                size={15}
                style={{
                  position: "absolute",
                  left: "0.75rem",
                  top: "50%",
                  transform: "translateY(-50%)",
                  color: "var(--color-muted)",
                }}
              />
              <input
                type="text"
                placeholder="Search teams or competition..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="input"
                style={{ paddingLeft: "2.25rem", width: "260px", maxWidth: "100%" }}
              />
            </div>
          </div>

          {/* Match Grid */}
          {loading ? (
            <div style={{ textAlign: "center", padding: "4rem", color: "var(--color-muted)" }}>
              Loading matches...
            </div>
          ) : filtered.length === 0 ? (
            <div style={{ textAlign: "center", padding: "4rem", color: "var(--color-muted)" }}>
              <Calendar size={40} style={{ margin: "0 auto 1rem", opacity: 0.4 }} />
              <p>No matches found.</p>
            </div>
          ) : (
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))",
                gap: "1.25rem",
              }}
            >
              {filtered.map((match) => {
                const statusStyle = STATUS_COLORS[match.status] ?? STATUS_COLORS.completed;
                return (
                  <Link
                    key={match.id}
                    href={`/matches/${match.id}`}
                    style={{ textDecoration: "none" }}
                  >
                    <div
                      className="card"
                      style={{
                        cursor: "pointer",
                        transition: "box-shadow 0.2s, border-color 0.2s",
                        height: "100%",
                      }}
                      onMouseEnter={(e) => {
                        (e.currentTarget as HTMLElement).style.boxShadow =
                          "0 6px 20px oklch(42% 0.18 145 / 0.10)";
                        (e.currentTarget as HTMLElement).style.borderColor =
                          "var(--color-brand-300)";
                      }}
                      onMouseLeave={(e) => {
                        (e.currentTarget as HTMLElement).style.boxShadow = "none";
                        (e.currentTarget as HTMLElement).style.borderColor =
                          "var(--color-border)";
                      }}
                    >
                      {/* Competition + Status */}
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          marginBottom: "1rem",
                        }}
                      >
                        <span
                          style={{
                            fontSize: "0.75rem",
                            fontWeight: 600,
                            color: "var(--color-brand-600)",
                            backgroundColor: "var(--color-brand-50)",
                            padding: "0.25rem 0.625rem",
                            borderRadius: "9999px",
                          }}
                        >
                          {match.competition}
                        </span>
                        <span
                          style={{
                            fontSize: "0.75rem",
                            fontWeight: 600,
                            backgroundColor: statusStyle.bg,
                            color: statusStyle.color,
                            padding: "0.25rem 0.625rem",
                            borderRadius: "9999px",
                          }}
                        >
                          {STATUS_LABELS[match.status] ?? match.status}
                        </span>
                      </div>

                      {/* Teams */}
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          gap: "0.75rem",
                          marginBottom: "1rem",
                        }}
                      >
                        <span
                          style={{
                            fontWeight: 700,
                            fontSize: "1rem",
                            color: "var(--color-foreground)",
                            flex: 1,
                          }}
                        >
                          {match.homeTeam}
                        </span>
                        {match.status === "completed" &&
                        match.homeScore !== null &&
                        match.awayScore !== null ? (
                          <span
                            style={{
                              fontWeight: 800,
                              fontSize: "1.125rem",
                              color: "var(--color-brand-700)",
                              fontFamily: "var(--font-display)",
                              flexShrink: 0,
                            }}
                          >
                            {match.homeScore} – {match.awayScore}
                          </span>
                        ) : (
                          <span
                            style={{
                              fontWeight: 700,
                              fontSize: "0.875rem",
                              color: "var(--color-muted)",
                              flexShrink: 0,
                            }}
                          >
                            vs
                          </span>
                        )}
                        <span
                          style={{
                            fontWeight: 700,
                            fontSize: "1rem",
                            color: "var(--color-foreground)",
                            flex: 1,
                            textAlign: "right",
                          }}
                        >
                          {match.awayTeam}
                        </span>
                      </div>

                      {/* Meta */}
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          fontSize: "0.8125rem",
                          color: "var(--color-muted)",
                        }}
                      >
                        <span style={{ display: "flex", alignItems: "center", gap: "0.25rem" }}>
                          <Calendar size={13} />
                          {new Date(match.matchDate).toLocaleDateString("en-IN", {
                            day: "numeric",
                            month: "short",
                            year: "numeric",
                          })}
                        </span>
                        <span
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "0.25rem",
                            color: "var(--color-brand-600)",
                            fontWeight: 600,
                          }}
                        >
                          {match.status === "upcoming" ? "Build Team" : "View Details"}
                          <ChevronRight size={13} />
                        </span>
                      </div>

                      {match.venue && (
                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "0.25rem",
                            fontSize: "0.8125rem",
                            color: "var(--color-muted)",
                            marginTop: "0.375rem",
                          }}
                        >
                          <MapPin size={12} />
                          {match.venue}
                        </div>
                      )}
                    </div>
                  </Link>
                );
              })}
            </div>
          )}
        </div>
      </main>
    </ClientLayout>
  );
}
