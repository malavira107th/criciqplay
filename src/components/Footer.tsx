import Link from "next/link";
import { Zap } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      style={{
        backgroundColor: "var(--color-brand-950)",
        color: "white",
        paddingTop: "3rem",
        paddingBottom: "2rem",
        marginTop: "auto",
      }}
    >
      <div className="container">
        {/* Top Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: "2.5rem",
            paddingBottom: "2.5rem",
            borderBottom: "1px solid oklch(25% 0.04 145)",
          }}
        >
          {/* Brand */}
          <div style={{ gridColumn: "span 1" }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "0.5rem",
                marginBottom: "1rem",
                fontFamily: "var(--font-display)",
                fontWeight: 800,
                fontSize: "1.125rem",
              }}
            >
              <span
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: "28px",
                  height: "28px",
                  backgroundColor: "var(--color-brand-500)",
                  borderRadius: "6px",
                }}
              >
                <Zap size={16} />
              </span>
              CRIC IQ PLAY
            </div>
            <p
              style={{
                fontSize: "0.875rem",
                color: "oklch(70% 0.04 145)",
                lineHeight: 1.7,
                maxWidth: "260px",
              }}
            >
              A free-to-play football knowledge and strategy challenge. Build
              your team, prove your IQ, compete on the leaderboard.
            </p>
          </div>

          {/* Platform Links */}
          <div>
            <h4
              style={{
                fontSize: "0.8125rem",
                fontWeight: 700,
                textTransform: "uppercase",
                letterSpacing: "0.08em",
                color: "oklch(55% 0.06 145)",
                marginBottom: "1rem",
              }}
            >
              Platform
            </h4>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "0.625rem" }}>
              {[
                { href: "/matches", label: "Upcoming Matches" },
                { href: "/leaderboard", label: "Leaderboard" },
                { href: "/how-it-works", label: "How It Works" },
                { href: "/register", label: "Create Account" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    style={{
                      fontSize: "0.9rem",
                      color: "oklch(70% 0.04 145)",
                      textDecoration: "none",
                      transition: "color 0.15s",
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = "white")}
                    onMouseLeave={(e) => (e.currentTarget.style.color = "oklch(70% 0.04 145)")}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h4
              style={{
                fontSize: "0.8125rem",
                fontWeight: 700,
                textTransform: "uppercase",
                letterSpacing: "0.08em",
                color: "oklch(55% 0.06 145)",
                marginBottom: "1rem",
              }}
            >
              Company
            </h4>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "0.625rem" }}>
              {[
                { href: "/about", label: "About Us" },
                { href: "/contact", label: "Contact Us" },
                { href: "/terms", label: "Terms of Use" },
                { href: "/privacy", label: "Privacy Policy" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    style={{
                      fontSize: "0.9rem",
                      color: "oklch(70% 0.04 145)",
                      textDecoration: "none",
                      transition: "color 0.15s",
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = "white")}
                    onMouseLeave={(e) => (e.currentTarget.style.color = "oklch(70% 0.04 145)")}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4
              style={{
                fontSize: "0.8125rem",
                fontWeight: 700,
                textTransform: "uppercase",
                letterSpacing: "0.08em",
                color: "oklch(55% 0.06 145)",
                marginBottom: "1rem",
              }}
            >
              Contact
            </h4>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.625rem" }}>
              <a
                href="mailto:support@criciqplay.com"
                style={{
                  fontSize: "0.9rem",
                  color: "oklch(70% 0.04 145)",
                  textDecoration: "none",
                }}
              >
                support@criciqplay.com
              </a>
              <p
                style={{
                  fontSize: "0.875rem",
                  color: "oklch(55% 0.04 145)",
                  lineHeight: 1.6,
                }}
              >
                G 90, D Block, Baani Square,
                <br />
                Sector 50, Gurugram,
                <br />
                Haryana 122018, India
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "0.75rem",
            paddingTop: "1.5rem",
          }}
        >
          <p style={{ fontSize: "0.8125rem", color: "oklch(45% 0.04 145)" }}>
            &copy; {currentYear} CRIC IQ PLAY. All rights reserved.
          </p>
          <p style={{ fontSize: "0.8125rem", color: "oklch(45% 0.04 145)" }}>
            This platform is free to use and is purely skill-based. No real
            currency is involved.
          </p>
        </div>
      </div>
    </footer>
  );
}
