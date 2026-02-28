
import ClientLayout from "@/components/ClientLayout";
export const dynamic = "force-dynamic";

import Link from "next/link";
import { UserPlus, Search, Users, Trophy, HelpCircle } from "lucide-react";

export const metadata = {
  title: "How It Works | CRIC IQ PLAY",
  description: "Learn how to build your football team, earn points, and compete on the CRIC IQ PLAY leaderboard.",
};

export default function HowItWorksPage() {
  const steps = [
    {
      icon: <UserPlus size={28} />,
      step: "Step 1",
      title: "Create a Free Account",
      desc: "Sign up in under a minute using your email address. No credit card required. No subscription fees. CRIC IQ PLAY is completely free to use.",
      detail: "Your account gives you access to all upcoming matches, the global leaderboard, and your personal dashboard where you can track all your teams and points.",
    },
    {
      icon: <Search size={28} />,
      step: "Step 2",
      title: "Browse Upcoming Matches",
      desc: "Head to the Matches page to see all upcoming fixtures. Each match shows the competing teams, competition name, date, and venue.",
      detail: "Click on any upcoming match to see the full squad of available players, along with their season statistics including goals, assists, clean sheets, and form ratings.",
    },
    {
      icon: <Users size={28} />,
      step: "Step 3",
      title: "Build Your 11-Player Team",
      desc: "Select exactly 11 players from the match squad using the 1-4-4-2 formation: 1 Goalkeeper, 4 Defenders, 4 Midfielders, and 2 Forwards.",
      detail: "Use player statistics and form data to make informed selections. Think about which players are in good form, which teams have strong defensive records, and which forwards are likely to score.",
    },
    {
      icon: <Trophy size={28} />,
      step: "Step 4",
      title: "Earn Points & Climb the Leaderboard",
      desc: "After the match is played, your team is automatically scored based on how each of your selected players actually performed.",
      detail: "Points are awarded for goals, assists, clean sheets, saves, and playing time. Cards reduce your score. The better your player knowledge, the higher your team will score.",
    },
  ];

  const scoringRules = [
    { category: "All Players", rules: [{ action: "Playing up to 60 minutes", pts: "+1" }, { action: "Playing 60+ minutes", pts: "+2" }, { action: "Yellow card", pts: "-1" }, { action: "Red card", pts: "-3" }] },
    { category: "Goalkeepers", rules: [{ action: "Goal scored", pts: "+10" }, { action: "Assist", pts: "+3" }, { action: "Clean sheet", pts: "+6" }, { action: "Save (per 3 saves)", pts: "+1" }, { action: "Penalty save", pts: "+5" }] },
    { category: "Defenders", rules: [{ action: "Goal scored", pts: "+6" }, { action: "Assist", pts: "+3" }, { action: "Clean sheet", pts: "+4" }] },
    { category: "Midfielders", rules: [{ action: "Goal scored", pts: "+5" }, { action: "Assist", pts: "+3" }, { action: "Clean sheet", pts: "+1" }] },
    { category: "Forwards", rules: [{ action: "Goal scored", pts: "+4" }, { action: "Assist", pts: "+3" }] },
  ];

  const faqs = [
    {
      q: "Is CRIC IQ PLAY free to use?",
      a: "Yes, completely. There are no subscription fees, no hidden charges, and no real currency involved at any point. The platform is free for everyone.",
    },
    {
      q: "How many teams can I create per match?",
      a: "You can create one team per match. Choose your 11 players carefully — you cannot change your selection after submitting.",
    },
    {
      q: "When are points updated?",
      a: "Points are updated after the match is completed. Our team manually enters the player performance data, which then automatically calculates your team's total score.",
    },
    {
      q: "What formation must I use?",
      a: "All teams must follow the 1-4-4-2 formation: 1 Goalkeeper, 4 Defenders, 4 Midfielders, and 2 Forwards. This applies to every match.",
    },
    {
      q: "How is the leaderboard calculated?",
      a: "The global leaderboard ranks users by their total points accumulated across all teams and all matches. The more matches you participate in and the better your selections, the higher you rank.",
    },
    {
      q: "Can I see other users' teams?",
      a: "Currently, team selections are private. You can see other users' total points on the leaderboard, but not their individual player picks.",
    },
  ];

  return (
    <ClientLayout>

      <main style={{ flex: 1 }}>
        {/* Hero */}
        <section style={{ background: "linear-gradient(135deg, var(--color-brand-950) 0%, var(--color-brand-800) 100%)", color: "white", padding: "4rem 0", textAlign: "center" }}>
          <div className="container">
            <h1 style={{ fontSize: "clamp(2rem, 5vw, 3rem)", fontWeight: 800, marginBottom: "1rem" }}>How It Works</h1>
            <p style={{ fontSize: "1.125rem", color: "oklch(75% 0.06 145)", maxWidth: "560px", margin: "0 auto", lineHeight: 1.7 }}>
              Building a team on CRIC IQ PLAY is straightforward. Here&apos;s everything you need to know to get started and compete.
            </p>
          </div>
        </section>

        {/* Steps */}
        <section style={{ padding: "4rem 0" }}>
          <div className="container" style={{ maxWidth: "800px" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
              {steps.map((step, i) => (
                <div
                  key={step.step}
                  style={{
                    display: "flex",
                    gap: "1.5rem",
                    alignItems: "flex-start",
                  }}
                >
                  <div style={{ flexShrink: 0, display: "flex", flexDirection: "column", alignItems: "center" }}>
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", width: "56px", height: "56px", backgroundColor: "var(--color-brand-600)", color: "white", borderRadius: "14px" }}>
                      {step.icon}
                    </div>
                    {i < steps.length - 1 && (
                      <div style={{ width: "2px", flex: 1, minHeight: "2rem", backgroundColor: "var(--color-border)", margin: "0.75rem 0" }} />
                    )}
                  </div>
                  <div style={{ paddingTop: "0.625rem" }}>
                    <span style={{ fontSize: "0.8125rem", fontWeight: 700, color: "var(--color-brand-600)", textTransform: "uppercase", letterSpacing: "0.06em" }}>{step.step}</span>
                    <h2 style={{ fontSize: "1.25rem", fontWeight: 800, color: "var(--color-brand-900)", margin: "0.25rem 0 0.625rem" }}>{step.title}</h2>
                    <p style={{ fontSize: "1rem", color: "var(--color-foreground)", lineHeight: 1.7, marginBottom: "0.625rem" }}>{step.desc}</p>
                    <p style={{ fontSize: "0.9375rem", color: "var(--color-muted)", lineHeight: 1.7 }}>{step.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Scoring */}
        <section style={{ padding: "4rem 0", backgroundColor: "var(--color-surface-2)" }}>
          <div className="container">
            <div style={{ textAlign: "center", marginBottom: "2.5rem" }}>
              <h2 style={{ fontSize: "1.75rem", fontWeight: 800, color: "var(--color-brand-900)", marginBottom: "0.5rem" }}>Full Scoring System</h2>
              <p style={{ color: "var(--color-muted)", fontSize: "1rem" }}>Every point is earned based on real player performance data.</p>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "1.25rem" }}>
              {scoringRules.map((cat) => (
                <div key={cat.category} className="card">
                  <h3 style={{ fontSize: "0.9375rem", fontWeight: 700, color: "var(--color-brand-700)", marginBottom: "1rem", paddingBottom: "0.625rem", borderBottom: "1px solid var(--color-border)" }}>
                    {cat.category}
                  </h3>
                  <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                    {cat.rules.map((rule) => (
                      <div key={rule.action} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: "0.875rem" }}>
                        <span style={{ color: "var(--color-foreground)" }}>{rule.action}</span>
                        <span style={{ fontWeight: 700, color: rule.pts.startsWith("-") ? "oklch(50% 0.15 25)" : "var(--color-brand-600)" }}>{rule.pts}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section style={{ padding: "4rem 0" }}>
          <div className="container" style={{ maxWidth: "700px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "2rem" }}>
              <HelpCircle size={24} style={{ color: "var(--color-brand-600)" }} />
              <h2 style={{ fontSize: "1.75rem", fontWeight: 800, color: "var(--color-brand-900)" }}>Frequently Asked Questions</h2>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
              {faqs.map((faq) => (
                <div key={faq.q} className="card" style={{ padding: "1.25rem 1.5rem" }}>
                  <h3 style={{ fontSize: "1rem", fontWeight: 700, color: "var(--color-brand-900)", marginBottom: "0.5rem" }}>{faq.q}</h3>
                  <p style={{ fontSize: "0.9375rem", color: "var(--color-muted)", lineHeight: 1.65 }}>{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section style={{ padding: "3rem 0", backgroundColor: "var(--color-brand-950)", color: "white", textAlign: "center" }}>
          <div className="container">
            <h2 style={{ fontSize: "1.75rem", fontWeight: 800, marginBottom: "0.75rem", color: "white" }}>Ready to Play?</h2>
            <p style={{ color: "oklch(70% 0.06 145)", marginBottom: "1.5rem" }}>Create your free account and build your first team today.</p>
            <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
              <Link href="/register" className="btn btn-lg" style={{ backgroundColor: "var(--color-brand-500)", color: "white" }}>Create Free Account</Link>
              <Link href="/matches" className="btn btn-lg" style={{ backgroundColor: "transparent", color: "white", border: "1.5px solid oklch(52% 0.20 145 / 0.5)" }}>Browse Matches</Link>
            </div>
          </div>
        </section>
      </main>
    </ClientLayout>
  );
}
