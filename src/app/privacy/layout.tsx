import { cookies } from "next/headers";

// Calling cookies() here forces this route to be dynamically rendered at runtime.
// This prevents Next.js from attempting static prerendering, which would fail
// because client components use React hooks that require a browser context.
export const dynamic = "force-dynamic";

export default function Layout({ children }: { children: React.ReactNode }) {
  cookies(); // opt into dynamic rendering
  return <>{children}</>;
}
