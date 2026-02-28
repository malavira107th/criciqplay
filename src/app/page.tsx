import Link from "next/link";
import ClientLayout from "@/components/ClientLayout";
export const dynamic = "force-dynamic";


import {
  Trophy,
  Users,
  BarChart3,
  Zap,
  Star,
  Shield,
  ChevronRight,
  CheckCircle2,
} from "lucide-react";

export default function HomePage() {
  return (
    <ClientLayout>

      {/* Hero */}
      <section
        style={{
          background: "linear-gradient(135deg, var(--color-brand-950) 0%, var(--color-brand-800) 50%, var(--color-brand-700) 100%)",
          color: "white",
          padding: "5rem 0 6rem",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div aria-hidden style={{ position: "absolute", top: "-80px", right: "-80px", width: "400px", height: "400px", borderRadius: "50%", background: "oklch(42% 0.18 145 / 0.15)", pointerEvents: "none" }} />
        <div aria-hidden style={{ position: "absolute", bottom: "-60px", left: "-60px", width: "300px", height: "300px", borderRadius: "50%", background: "oklch(42% 0.18 145 / 0.10)", pointerEvents: "none" }} />
        <div className="container" style={{ position: "relative", textAlign: "center" }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", backgroundColor: "oklch(42% 0.18 145 / 0.25)", border: "1px solid oklch(52% 0.20 145 / 0.4)", borderRadius: "9999px", padding: "0.375rem 1rem", fontSize: "0.8125rem", fontWeight: 600, color: "oklch(80% 0.12 145)", marginBottom: "1.75rem" }}>
            <Zap size={13} />
            Free to Play &bull; Skill-Based &bull; No Gambling
          </div>
          <h1 style={{ fontSize: "clamp(2.25rem, 6vw, 4rem)", fontWeight: 800, lineHeight: 1.1, marginBottom: "1.5rem", maxWidth: "800px", marginLeft: "auto", marginRight: "auto" }}>
            Build Your Dream Team.<br />
            <span style={{ color: "oklch(72% 0.18 145)" }}>Prove Your Football IQ.</span>
          </h1>
          <p style={{ fontSize: "clamp(1rem, 2.5vw, 1.25rem)", color: "oklch(78% 0.06 145)", maxWidth: "600px", marginLeft: "auto", marginRight: "auto", marginBottom: "2.5rem", lineHeight: 1.7 }}>
            Select 11 players from real upcoming matches, earn points based on actual performance, and compete on a global leaderboard. It&apos;s all about strategy and knowledge.
          </p>
          <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
            <Link href="/register" className="btn btn-lg" style={{ backgroundColor: "var(--color-brand-400)", color: "white" }}>
              Get Started Free <ChevronRight size={18} />
            </Link>
            <Link href="/how-it-works" className="btn btn-lg" style={{ backgroundColor: "transparent", color: "white", border: "1.5px solid oklch(52% 0.20 145 / 0.5)" }}>
              How It Works
            </Link>
          </div>
          <div style={{ display: "flex", justifyContent: "center", gap: "2.5rem", flexWrap: "wrap", marginTop: "3.5rem", paddingTop: "2.5rem", borderTop: "1px solid oklch(42% 0.18 145 / 0.3)" }}>
            {[{ value: "4+", label: "Live Matches" }, { value: "80+", label: "Real Players" }, { value: "Free", label: "Always Free" }].map((stat) => (
              <div key={stat.label} style={{ textAlign: "center" }}>
                <div style={{ fontSize: "1.75rem", fontWeight: 800, fontFamily: "var(--font-display)", color: "oklch(72% 0.18 145)" }}>{stat.value}</div>
                <div style={{ fontSize: "0.875rem", color: "oklch(60% 0.06 145)" }}>{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section style={{ padding: "5rem 0", backgroundColor: "var(--color-background)" }}>
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: "3rem" }}>
            <h2 style={{ fontSize: "clamp(1.75rem, 4vw, 2.5rem)", marginBottom: "0.75rem", color: "var(--color-brand-900)" }}>Why CRIC IQ PLAY?</h2>
            <p style={{ color: "var(--color-muted)", maxWidth: "520px", margin: "0 auto", fontSize: "1.0625rem" }}>A platform built for true football enthusiasts who want to put their knowledge to the test.</p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "1.5rem" }}>
            {[
              { icon: <Trophy size={24} />, title: "Real Match Data", desc: "Every point you earn is based on how real players actually perform in real matches. No guesswork — just football knowledge." },
              { icon: <BarChart3 size={24} />, title: "Skill-Based Scoring", desc: "Goals, assists, clean sheets, saves — your team's score reflects genuine player performance across every metric that matters." },
              { icon: <Users size={24} />, title: "Global Leaderboard", desc: "Compete with football fans worldwide. Climb the ranks by consistently picking the right players and formations." },
              { icon: <Zap size={24} />, title: "Free to Play", desc: "CRIC IQ PLAY is completely free. No hidden costs, no subscriptions, no pay-to-win mechanics. Just pure football strategy." },
              { icon: <Star size={24} />, title: "Player Insights", desc: "Access season statistics, form ratings, and position data to make informed decisions when building your team." },
              { icon: <Shield size={24} />, title: "Safe & Compliant", desc: "No real currency involved. This is an educational and entertainment platform designed for football fans of all ages." },
            ].map((f) => (
              <div key={f.title} className="card">
                <div style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: "48px", height: "48px", backgroundColor: "var(--color-brand-50)", color: "var(--color-brand-600)", borderRadius: "12px", marginBottom: "1rem" }}>{f.icon}</div>
                <h3 style={{ fontSize: "1.0625rem", fontWeight: 700, marginBottom: "0.5rem", color: "var(--color-brand-900)" }}>{f.title}</h3>
                <p style={{ fontSize: "0.9375rem", color: "var(--color-muted)", lineHeight: 1.65 }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section style={{ padding: "5rem 0", backgroundColor: "var(--color-brand-950)", color: "white" }}>
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: "3rem" }}>
            <h2 style={{ fontSize: "clamp(1.75rem, 4vw, 2.5rem)", marginBottom: "0.75rem", color: "white" }}>How It Works</h2>
            <p style={{ color: "oklch(65% 0.06 145)", maxWidth: "480px", margin: "0 auto", fontSize: "1.0625rem" }}>Three simple steps to start competing.</p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "2rem" }}>
            {[
              { step: "01", title: "Create Your Account", desc: "Sign up for free in under a minute. No credit card, no subscription required." },
              { step: "02", title: "Pick Your 11 Players", desc: "Browse upcoming matches and select 11 players using real form and stats data. Build the best team you can." },
              { step: "03", title: "Earn Points & Compete", desc: "After the match, your team is scored based on real player performance. Climb the leaderboard and prove your football IQ." },
            ].map((item) => (
              <div key={item.step} style={{ backgroundColor: "oklch(18% 0.07 145 / 0.6)", border: "1px solid oklch(33% 0.15 145 / 0.3)", borderRadius: "1.25rem", padding: "2rem" }}>
                <div style={{ fontSize: "2.5rem", fontWeight: 800, fontFamily: "var(--font-display)", color: "oklch(52% 0.20 145)", marginBottom: "1rem", lineHeight: 1 }}>{item.step}</div>
                <h3 style={{ fontSize: "1.125rem", fontWeight: 700, marginBottom: "0.625rem", color: "white" }}>{item.title}</h3>
                <p style={{ fontSize: "0.9375rem", color: "oklch(65% 0.06 145)", lineHeight: 1.65 }}>{item.desc}</p>
              </div>
            ))}
          </div>
          <div style={{ textAlign: "center", marginTop: "2.5rem" }}>
            <Link href="/how-it-works" className="btn btn-lg" style={{ backgroundColor: "var(--color-brand-500)", color: "white" }}>Learn More <ChevronRight size={18} /></Link>
          </div>
        </div>
      </section>

      {/* Scoring Preview */}
      <section style={{ padding: "5rem 0", backgroundColor: "var(--color-surface-2)" }}>
        <div className="container">
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "3rem", alignItems: "center" }}>
            <div>
              <h2 style={{ fontSize: "clamp(1.75rem, 4vw, 2.25rem)", marginBottom: "1rem", color: "var(--color-brand-900)" }}>Points Based on Real Performance</h2>
              <p style={{ color: "var(--color-muted)", fontSize: "1.0625rem", lineHeight: 1.7, marginBottom: "1.5rem" }}>Every action on the pitch translates directly into points for your team. The more you know about football, the better your selections will be.</p>
              <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "0.625rem" }}>
                {["Goals, assists, and clean sheets all contribute", "Goalkeeper saves earn bonus points", "Cards reduce your team's score", "Playing time and bonus points included"].map((item) => (
                  <li key={item} style={{ display: "flex", alignItems: "flex-start", gap: "0.625rem", fontSize: "0.9375rem", color: "var(--color-foreground)" }}>
                    <CheckCircle2 size={18} style={{ color: "var(--color-brand-600)", flexShrink: 0, marginTop: "2px" }} />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="card">
              <h3 style={{ fontSize: "1rem", fontWeight: 700, marginBottom: "1.25rem", color: "var(--color-brand-900)" }}>Scoring System</h3>
              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.875rem" }}>
                <thead>
                  <tr>
                    <th style={{ textAlign: "left", padding: "0.5rem 0", color: "var(--color-muted)", fontWeight: 600, borderBottom: "1px solid var(--color-border)" }}>Action</th>
                    <th style={{ textAlign: "right", padding: "0.5rem 0", color: "var(--color-muted)", fontWeight: 600, borderBottom: "1px solid var(--color-border)" }}>Points</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { action: "Playing 60+ minutes", pts: "+2" },
                    { action: "Goal scored (FWD)", pts: "+4" },
                    { action: "Goal scored (MID)", pts: "+5" },
                    { action: "Goal scored (DEF/GK)", pts: "+6/+10" },
                    { action: "Assist", pts: "+3" },
                    { action: "Clean sheet (GK)", pts: "+6" },
                    { action: "Clean sheet (DEF)", pts: "+4" },
                    { action: "GK saves (per 3)", pts: "+1" },
                    { action: "Yellow card", pts: "-1" },
                    { action: "Red card", pts: "-3" },
                  ].map((row, i) => (
                    <tr key={row.action} style={{ backgroundColor: i % 2 === 0 ? "transparent" : "var(--color-surface-2)" }}>
                      <td style={{ padding: "0.5rem 0.25rem", color: "var(--color-foreground)" }}>{row.action}</td>
                      <td style={{ padding: "0.5rem 0.25rem", textAlign: "right", fontWeight: 700, color: row.pts.startsWith("-") ? "oklch(50% 0.15 25)" : "var(--color-brand-600)" }}>{row.pts}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: "5rem 0", background: "linear-gradient(135deg, var(--color-brand-700) 0%, var(--color-brand-600) 100%)", color: "white", textAlign: "center" }}>
        <div className="container">
          <h2 style={{ fontSize: "clamp(1.75rem, 4vw, 2.5rem)", marginBottom: "1rem", color: "white" }}>Ready to Prove Your Football IQ?</h2>
          <p style={{ fontSize: "1.0625rem", color: "oklch(88% 0.08 145)", maxWidth: "500px", margin: "0 auto 2rem", lineHeight: 1.7 }}>Join thousands of football fans already competing on CRIC IQ PLAY. It&apos;s free, it&apos;s fun, and it&apos;s all about skill.</p>
          <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
            <Link href="/register" className="btn btn-lg" style={{ backgroundColor: "white", color: "var(--color-brand-700)" }}>Create Free Account <ChevronRight size={18} /></Link>
            <Link href="/matches" className="btn btn-lg" style={{ backgroundColor: "transparent", color: "white", border: "1.5px solid oklch(80% 0.12 145 / 0.5)" }}>Browse Matches</Link>
          </div>
        </div>
      </section>
    </ClientLayout>
  );
}
