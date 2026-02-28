import { cookies } from "next/headers";

/**
 * Server component that forces dynamic rendering for its children.
 * By calling cookies(), Next.js marks this route as dynamic and skips
 * static generation, preventing the useContext/usePathname SSR errors.
 */
export default function DynamicPage({ children }: { children: React.ReactNode }) {
  // Calling cookies() opts this page into dynamic rendering
  // This prevents Next.js from attempting static prerendering
  cookies();
  return <>{children}</>;
}
