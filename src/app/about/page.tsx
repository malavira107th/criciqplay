
import ClientLayout from "@/components/ClientLayout";
export const dynamic = "force-dynamic";

import Link from "next/link";
import { Target, Heart, Users, Shield } from "lucide-react";

export const metadata = {
  title: "About Us | CRIC IQ PLAY",
  description: "Learn about CRIC IQ PLAY — a free, skill-based football strategy and team-building challenge platform.",
};

export default function AboutPage() {
  return (
    <ClientLayout>

      <main style={{ flex: 1 }}>
        {/* Hero */}
        <section
          style={{
            background: "linear-gradient(135deg, var(--color-brand-950) 0%, var(--color-brand-800) 100%)",
            color: "white",
            padding: "4rem 0",
            textAlign: "center",
          }}
        >
          <div className="container">
            <h1 style={{ fontSize: "clamp(2rem, 5vw, 3rem)", fontWeight: 800, marginBottom: "1rem" }}>
              About CRIC IQ PLAY
            </h1>
            <p style={{ fontSize: "1.125rem", color: "oklch(75% 0.06 145)", maxWidth: "600px", margin: "0 auto", lineHeight: 1.7 }}>
              We built CRIC IQ PLAY for football fans who believe that deep knowledge of the game should be rewarded — not luck, not chance.
            </p>
          </div>
        </section>

        {/* Mission */}
        <section style={{ padding: "4rem 0" }}>
          <div className="container" style={{ maxWidth: "800px" }}>
            <h2 style={{ fontSize: "1.75rem", fontWeight: 800, color: "var(--color-brand-900)", marginBottom: "1.25rem" }}>
              Our Mission
            </h2>
            <p style={{ fontSize: "1.0625rem", color: "var(--color-foreground)", lineHeight: 1.8, marginBottom: "1rem" }}>
              CRIC IQ PLAY is a free-to-play football strategy and team-building challenge platform. Our mission is simple: give football fans a meaningful way to apply their knowledge of the game in a competitive, skill-based environment.
            </p>
            <p style={{ fontSize: "1.0625rem", color: "var(--color-foreground)", lineHeight: 1.8, marginBottom: "1rem" }}>
              We believe that understanding player form, tactical positioning, and match dynamics is a genuine skill — one that deserves recognition. CRIC IQ PLAY is the platform where that skill is tested, developed, and celebrated.
            </p>
            <p style={{ fontSize: "1.0625rem", color: "var(--color-foreground)", lineHeight: 1.8 }}>
              There are no shortcuts here. No luck-based mechanics. Just football knowledge, thoughtful team selection, and real player performance data.
            </p>
          </div>
        </section>

        {/* Values */}
        <section style={{ padding: "4rem 0", backgroundColor: "var(--color-surface-2)" }}>
          <div className="container">
            <h2 style={{ fontSize: "1.75rem", fontWeight: 800, color: "var(--color-brand-900)", marginBottom: "2.5rem", textAlign: "center" }}>
              What We Stand For
            </h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "1.5rem" }}>
              {[
                {
                  icon: <Target size={24} />,
                  title: "Skill Over Chance",
                  desc: "Every decision you make on CRIC IQ PLAY is based on football knowledge. The platform rewards users who study the game, track player form, and understand team dynamics.",
                },
                {
                  icon: <Heart size={24} />,
                  title: "Passion for Football",
                  desc: "We are football fans first. CRIC IQ PLAY was created by people who love the game and wanted a smarter, more engaging way to experience it.",
                },
                {
                  icon: <Users size={24} />,
                  title: "Community First",
                  desc: "The leaderboard is global, but the community is personal. We want CRIC IQ PLAY to be a place where football fans connect, compete, and grow together.",
                },
                {
                  icon: <Shield size={24} />,
                  title: "Safe & Responsible",
                  desc: "CRIC IQ PLAY is completely free. There is no real currency involved at any point. We are committed to being a safe, transparent, and responsible platform for all users.",
                },
              ].map((value) => (
                <div key={value.title} className="card">
                  <div style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: "44px", height: "44px", backgroundColor: "var(--color-brand-50)", color: "var(--color-brand-600)", borderRadius: "10px", marginBottom: "0.875rem" }}>
                    {value.icon}
                  </div>
                  <h3 style={{ fontSize: "1rem", fontWeight: 700, marginBottom: "0.5rem", color: "var(--color-brand-900)" }}>{value.title}</h3>
                  <p style={{ fontSize: "0.9375rem", color: "var(--color-muted)", lineHeight: 1.65 }}>{value.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Company Info */}
        <section style={{ padding: "4rem 0" }}>
          <div className="container" style={{ maxWidth: "800px" }}>
            <h2 style={{ fontSize: "1.75rem", fontWeight: 800, color: "var(--color-brand-900)", marginBottom: "1.25rem" }}>
              Who We Are
            </h2>
            <p style={{ fontSize: "1.0625rem", color: "var(--color-foreground)", lineHeight: 1.8, marginBottom: "1rem" }}>
              CRIC IQ PLAY is operated by a team of football enthusiasts and technology professionals based in Gurugram, India. We are dedicated to building a platform that is fair, transparent, and genuinely fun for football fans of all backgrounds.
            </p>
            <p style={{ fontSize: "1.0625rem", color: "var(--color-foreground)", lineHeight: 1.8, marginBottom: "2rem" }}>
              Our platform is designed to be accessible to everyone — whether you follow the Premier League, La Liga, the Bundesliga, or any other competition. Football knowledge is universal, and so is CRIC IQ PLAY.
            </p>

            <div
              className="card"
              style={{
                backgroundColor: "var(--color-brand-50)",
                border: "1px solid var(--color-brand-200)",
              }}
            >
              <h3 style={{ fontSize: "1rem", fontWeight: 700, marginBottom: "0.875rem", color: "var(--color-brand-900)" }}>
                Our Office
              </h3>
              <address style={{ fontStyle: "normal", fontSize: "0.9375rem", color: "var(--color-foreground)", lineHeight: 1.7 }}>
                CRIC IQ PLAY<br />
                G 90, D Block, Baani Square<br />
                Sector 50, Gurugram<br />
                Haryana 122018, India
              </address>
              <a
                href="mailto:support@criciqplay.com"
                style={{ display: "inline-block", marginTop: "0.75rem", color: "var(--color-brand-600)", fontWeight: 600, textDecoration: "none", fontSize: "0.9375rem" }}
              >
                support@criciqplay.com
              </a>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section style={{ padding: "3rem 0", backgroundColor: "var(--color-brand-950)", color: "white", textAlign: "center" }}>
          <div className="container">
            <h2 style={{ fontSize: "1.75rem", fontWeight: 800, marginBottom: "0.75rem", color: "white" }}>
              Join the Community
            </h2>
            <p style={{ color: "oklch(70% 0.06 145)", marginBottom: "1.5rem", fontSize: "1rem" }}>
              Create your free account and start building your first team today.
            </p>
            <Link href="/register" className="btn btn-lg" style={{ backgroundColor: "var(--color-brand-500)", color: "white" }}>
              Get Started Free
            </Link>
          </div>
        </section>
      </main>
    </ClientLayout>
  );
}
