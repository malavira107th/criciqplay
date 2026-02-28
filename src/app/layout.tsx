import type { Metadata } from "next";
import { Suspense } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "CRIC IQ PLAY — Football Strategy & Team Building Challenge",
  description:
    "Build your dream 11-player football team from real upcoming matches, earn points based on actual player performance, and compete on a global leaderboard. Free to play. Skill-based.",
  keywords: [
    "football strategy",
    "team building",
    "football knowledge",
    "skill-based game",
    "football leaderboard",
    "player performance",
    "football challenge",
  ],
  openGraph: {
    title: "CRIC IQ PLAY — Football Strategy & Team Building Challenge",
    description:
      "Build your dream 11-player football team, earn points based on real player performance, and compete on a global leaderboard. Free to play.",
    type: "website",
    locale: "en_IN",
    siteName: "CRIC IQ PLAY",
  },
  twitter: {
    card: "summary_large_image",
    title: "CRIC IQ PLAY — Football Strategy & Team Building Challenge",
    description:
      "Build your dream 11-player football team and compete on a global leaderboard. Free to play. Skill-based.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Suspense fallback={null}>{children}</Suspense>
      </body>
    </html>
  );
}
