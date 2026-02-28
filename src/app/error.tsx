"use client";

export default function Error({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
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
      <div style={{ fontSize: "5rem", fontWeight: 900, color: "#166534", lineHeight: 1 }}>
        500
      </div>
      <h1 style={{ fontSize: "1.5rem", fontWeight: 700, color: "#14532d", margin: 0 }}>
        Something went wrong
      </h1>
      <p style={{ color: "#6b7280", maxWidth: "400px", margin: 0 }}>
        An unexpected error occurred. Please try again.
      </p>
      <div style={{ display: "flex", gap: "1rem" }}>
        <button
          onClick={reset}
          style={{
            backgroundColor: "#16a34a",
            color: "white",
            padding: "0.75rem 1.5rem",
            borderRadius: "0.5rem",
            border: "none",
            cursor: "pointer",
            fontWeight: 600,
          }}
        >
          Try Again
        </button>
        <a
          href="/"
          style={{
            backgroundColor: "white",
            color: "#166534",
            padding: "0.75rem 1.5rem",
            borderRadius: "0.5rem",
            border: "1px solid #16a34a",
            textDecoration: "none",
            fontWeight: 600,
          }}
        >
          Go Home
        </a>
      </div>
    </div>
  );
}
