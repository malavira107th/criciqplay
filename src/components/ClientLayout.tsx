"use client";

import dynamic from "next/dynamic";
import Footer from "./Footer";
import { Suspense } from "react";

// Dynamically import Navbar with no SSR to prevent usePathname/useContext errors during static generation
const Navbar = dynamic(() => import("./Navbar"), { 
  ssr: false,
  loading: () => (
    <nav style={{ height: 64, backgroundColor: "var(--color-brand-950, #0a1a0a)" }} />
  )
});

interface ClientLayoutProps {
  children: React.ReactNode;
  showFooter?: boolean;
}

export default function ClientLayout({ children, showFooter = true }: ClientLayoutProps) {
  return (
    <>
      <Suspense fallback={<nav style={{ height: 64, backgroundColor: "var(--color-brand-950, #0a1a0a)" }} />}>
        <Navbar />
      </Suspense>
      <main style={{ minHeight: "calc(100vh - 64px)" }}>{children}</main>
      {showFooter && <Footer />}
    </>
  );
}
