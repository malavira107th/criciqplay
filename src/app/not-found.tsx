// No next/link import — plain anchor avoids triggering the App Router
// ErrorBoundary which calls usePathname() during static prerendering.
export default function NotFound() {
  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexDirection: "column",
        gap: "1.5rem",
        fontFamily: "system-ui, sans-serif",
        backgroundColor: "#f9fafb",
        padding: "2rem",
        textAlign: "center",
      }}
    >
      <div
        style={{
          fontSize: "5rem",
          fontWeight: 900,
          color: "#166534",
          lineHeight: 1,
        }}
      >
        404
      </div>
      <h1 style={{ fontSize: "1.5rem", fontWeight: 700, color: "#14532d", margin: 0 }}>
        Page Not Found
      </h1>
      <p style={{ color: "#6b7280", maxWidth: "400px", margin: 0 }}>
        The page you&apos;re looking for doesn&apos;t exist or has been moved.
      </p>
      <a
        href="/"
        style={{
          backgroundColor: "#16a34a",
          color: "white",
          padding: "0.75rem 1.5rem",
          borderRadius: "0.5rem",
          textDecoration: "none",
          fontWeight: 600,
          fontSize: "0.9375rem",
        }}
      >
        Back to Home
      </a>
    </div>
  );
}
