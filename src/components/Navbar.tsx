"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, Trophy, Zap } from "lucide-react";

interface User {
  id: number;
  username: string;
  email: string;
}

const navLinks = [
  { href: "/matches", label: "Matches" },
  { href: "/leaderboard", label: "Leaderboard" },
  { href: "/how-it-works", label: "How It Works" },
  { href: "/about", label: "About" },
];

export default function Navbar() {
  const [user, setUser] = useState<User | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    // Check auth
    fetch("/api/auth/me")
      .then((r) => r.json())
      .then((d) => { if (d.user) setUser(d.user); })
      .catch(() => {});

    // Scroll handler
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    setUser(null);
    window.location.href = "/";
  };

  const navBg = scrolled
    ? "oklch(8% 0.04 145 / 0.98)"
    : "oklch(8% 0.04 145 / 0.95)";

  return (
    <nav
      style={{
        position: "sticky",
        top: 0,
        zIndex: 100,
        backgroundColor: navBg,
        backdropFilter: "blur(12px)",
        borderBottom: "1px solid oklch(25% 0.06 145 / 0.5)",
        transition: "background-color 0.2s ease",
      }}
    >
      <div
        className="container"
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          height: 64,
          maxWidth: 1200,
          margin: "0 auto",
          padding: "0 1.5rem",
        }}
      >
        {/* Logo */}
        <Link
          href="/"
          style={{
            display: "flex",
            alignItems: "center",
            gap: "0.5rem",
            textDecoration: "none",
          }}
        >
          <div
            style={{
              width: 36,
              height: 36,
              borderRadius: "10px",
              background: "linear-gradient(135deg, oklch(52% 0.20 145), oklch(42% 0.18 145))",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Zap size={20} color="white" fill="white" />
          </div>
          <span
            style={{
              fontFamily: "var(--font-display)",
              fontWeight: 800,
              fontSize: "1.125rem",
              color: "white",
              letterSpacing: "-0.01em",
            }}
          >
            CRIC IQ PLAY
          </span>
        </Link>

        {/* Desktop Nav */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "0.25rem",
          }}
          className="desktop-nav"
        >
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              style={{
                padding: "0.4375rem 0.875rem",
                borderRadius: "0.5rem",
                fontSize: "0.9375rem",
                fontWeight: 500,
                color: "oklch(75% 0.06 145)",
                textDecoration: "none",
                transition: "color 0.15s, background-color 0.15s",
              }}
              onMouseEnter={(e) => {
                (e.target as HTMLAnchorElement).style.color = "white";
                (e.target as HTMLAnchorElement).style.backgroundColor = "oklch(20% 0.06 145)";
              }}
              onMouseLeave={(e) => {
                (e.target as HTMLAnchorElement).style.color = "oklch(75% 0.06 145)";
                (e.target as HTMLAnchorElement).style.backgroundColor = "transparent";
              }}
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Auth Buttons */}
        <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
          {user ? (
            <>
              <Link
                href="/dashboard"
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "0.375rem",
                  padding: "0.375rem 0.875rem",
                  borderRadius: "0.5rem",
                  fontSize: "0.9375rem",
                  fontWeight: 600,
                  color: "oklch(75% 0.12 145)",
                  textDecoration: "none",
                  backgroundColor: "oklch(20% 0.06 145)",
                }}
              >
                <Trophy size={16} />
                {user.username}
              </Link>
              <button
                onClick={handleLogout}
                style={{
                  padding: "0.375rem 0.875rem",
                  borderRadius: "0.5rem",
                  fontSize: "0.9375rem",
                  fontWeight: 500,
                  color: "oklch(60% 0.06 145)",
                  background: "transparent",
                  border: "1px solid oklch(30% 0.06 145)",
                  cursor: "pointer",
                }}
              >
                Sign Out
              </button>
            </>
          ) : (
            <>
              <Link
                href="/login"
                style={{
                  padding: "0.4375rem 0.875rem",
                  borderRadius: "0.5rem",
                  fontSize: "0.9375rem",
                  fontWeight: 500,
                  color: "oklch(75% 0.06 145)",
                  textDecoration: "none",
                }}
              >
                Sign In
              </Link>
              <Link
                href="/register"
                className="btn btn-primary btn-sm"
                style={{ fontSize: "0.9375rem" }}
              >
                Get Started
              </Link>
            </>
          )}

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            style={{
              display: "none",
              padding: "0.375rem",
              background: "transparent",
              border: "none",
              color: "white",
              cursor: "pointer",
              borderRadius: "0.375rem",
            }}
            className="mobile-menu-btn"
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div
          style={{
            borderTop: "1px solid oklch(20% 0.06 145)",
            padding: "1rem 1.5rem",
            display: "flex",
            flexDirection: "column",
            gap: "0.25rem",
          }}
        >
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              style={{
                padding: "0.625rem 0.875rem",
                borderRadius: "0.5rem",
                fontSize: "1rem",
                fontWeight: 500,
                color: "oklch(75% 0.06 145)",
                textDecoration: "none",
              }}
            >
              {link.label}
            </Link>
          ))}
          <div style={{ height: 1, backgroundColor: "oklch(20% 0.06 145)", margin: "0.5rem 0" }} />
          {user ? (
            <>
              <Link
                href="/dashboard"
                onClick={() => setMenuOpen(false)}
                style={{
                  padding: "0.625rem 0.875rem",
                  borderRadius: "0.5rem",
                  fontSize: "1rem",
                  fontWeight: 600,
                  color: "oklch(72% 0.18 145)",
                  textDecoration: "none",
                }}
              >
                Dashboard
              </Link>
              <button
                onClick={() => { setMenuOpen(false); handleLogout(); }}
                style={{
                  padding: "0.625rem 0.875rem",
                  borderRadius: "0.5rem",
                  fontSize: "1rem",
                  fontWeight: 500,
                  color: "oklch(60% 0.06 145)",
                  background: "transparent",
                  border: "none",
                  cursor: "pointer",
                  textAlign: "left",
                }}
              >
                Sign Out
              </button>
            </>
          ) : (
            <>
              <Link
                href="/login"
                onClick={() => setMenuOpen(false)}
                style={{
                  padding: "0.625rem 0.875rem",
                  borderRadius: "0.5rem",
                  fontSize: "1rem",
                  fontWeight: 500,
                  color: "oklch(75% 0.06 145)",
                  textDecoration: "none",
                }}
              >
                Sign In
              </Link>
              <Link
                href="/register"
                onClick={() => setMenuOpen(false)}
                className="btn btn-primary"
                style={{ marginTop: "0.25rem" }}
              >
                Get Started Free
              </Link>
            </>
          )}
        </div>
      )}
    </nav>
  );
}
