
import ClientLayout from "@/components/ClientLayout";
export const dynamic = "force-dynamic";

import { Mail, MapPin, Clock } from "lucide-react";

export const metadata = {
  title: "Contact Us | CRIC IQ PLAY",
  description: "Get in touch with the CRIC IQ PLAY team. We're here to help with any questions about our football strategy platform.",
};

export default function ContactPage() {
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
              Contact Us
            </h1>
            <p style={{ fontSize: "1.125rem", color: "oklch(75% 0.06 145)", maxWidth: "520px", margin: "0 auto", lineHeight: 1.7 }}>
              Have a question, feedback, or need help? We&apos;d love to hear from you.
            </p>
          </div>
        </section>

        {/* Content */}
        <section style={{ padding: "4rem 0" }}>
          <div className="container" style={{ maxWidth: "900px" }}>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
                gap: "2rem",
                alignItems: "start",
              }}
            >
              {/* Contact Info */}
              <div>
                <h2 style={{ fontSize: "1.375rem", fontWeight: 800, color: "var(--color-brand-900)", marginBottom: "1.5rem" }}>
                  Get in Touch
                </h2>

                <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
                  <div style={{ display: "flex", gap: "1rem", alignItems: "flex-start" }}>
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", width: "40px", height: "40px", backgroundColor: "var(--color-brand-50)", color: "var(--color-brand-600)", borderRadius: "10px", flexShrink: 0 }}>
                      <Mail size={18} />
                    </div>
                    <div>
                      <div style={{ fontWeight: 600, fontSize: "0.9375rem", color: "var(--color-brand-900)", marginBottom: "0.25rem" }}>Email Support</div>
                      <a
                        href="mailto:support@criciqplay.com"
                        style={{ color: "var(--color-brand-600)", fontWeight: 600, textDecoration: "none", fontSize: "0.9375rem" }}
                      >
                        support@criciqplay.com
                      </a>
                      <p style={{ fontSize: "0.875rem", color: "var(--color-muted)", marginTop: "0.25rem", lineHeight: 1.5 }}>
                        For account issues, technical problems, or general enquiries.
                      </p>
                    </div>
                  </div>

                  <div style={{ display: "flex", gap: "1rem", alignItems: "flex-start" }}>
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", width: "40px", height: "40px", backgroundColor: "var(--color-brand-50)", color: "var(--color-brand-600)", borderRadius: "10px", flexShrink: 0 }}>
                      <MapPin size={18} />
                    </div>
                    <div>
                      <div style={{ fontWeight: 600, fontSize: "0.9375rem", color: "var(--color-brand-900)", marginBottom: "0.25rem" }}>Our Office</div>
                      <address style={{ fontStyle: "normal", fontSize: "0.9375rem", color: "var(--color-foreground)", lineHeight: 1.7 }}>
                        CRIC IQ PLAY<br />
                        G 90, D Block, Baani Square<br />
                        Sector 50, Gurugram<br />
                        Haryana 122018, India
                      </address>
                    </div>
                  </div>

                  <div style={{ display: "flex", gap: "1rem", alignItems: "flex-start" }}>
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", width: "40px", height: "40px", backgroundColor: "var(--color-brand-50)", color: "var(--color-brand-600)", borderRadius: "10px", flexShrink: 0 }}>
                      <Clock size={18} />
                    </div>
                    <div>
                      <div style={{ fontWeight: 600, fontSize: "0.9375rem", color: "var(--color-brand-900)", marginBottom: "0.25rem" }}>Support Hours</div>
                      <p style={{ fontSize: "0.9375rem", color: "var(--color-foreground)", lineHeight: 1.6 }}>
                        Monday to Friday<br />
                        10:00 AM – 6:00 PM IST
                      </p>
                      <p style={{ fontSize: "0.875rem", color: "var(--color-muted)", marginTop: "0.25rem" }}>
                        We typically respond within 24 hours.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* FAQ Quick Links */}
              <div className="card" style={{ backgroundColor: "var(--color-surface-2)" }}>
                <h2 style={{ fontSize: "1.125rem", fontWeight: 700, color: "var(--color-brand-900)", marginBottom: "1.25rem" }}>
                  Common Questions
                </h2>
                <div style={{ display: "flex", flexDirection: "column", gap: "0.875rem" }}>
                  {[
                    { q: "How do I create a team?", a: "Go to Matches, select an upcoming fixture, choose your 11 players, name your team, and submit." },
                    { q: "Is the platform free?", a: "Yes. CRIC IQ PLAY is completely free. There are no charges, fees, or real currency involved." },
                    { q: "How are points calculated?", a: "Points are based on real player performance: goals, assists, clean sheets, saves, and playing time." },
                    { q: "How do I reset my password?", a: "Contact us at support@criciqplay.com with your registered email and we will assist you." },
                    { q: "Can I delete my account?", a: "Yes. Send a request to support@criciqplay.com and we will process your account deletion within 7 working days." },
                  ].map((item) => (
                    <div key={item.q} style={{ paddingBottom: "0.875rem", borderBottom: "1px solid var(--color-border)" }}>
                      <div style={{ fontWeight: 600, fontSize: "0.9375rem", color: "var(--color-brand-900)", marginBottom: "0.25rem" }}>{item.q}</div>
                      <div style={{ fontSize: "0.875rem", color: "var(--color-muted)", lineHeight: 1.6 }}>{item.a}</div>
                    </div>
                  ))}
                </div>
                <p style={{ fontSize: "0.875rem", color: "var(--color-muted)", marginTop: "1rem" }}>
                  For more answers, visit our{" "}
                  <a href="/how-it-works" style={{ color: "var(--color-brand-600)", fontWeight: 600, textDecoration: "none" }}>
                    How It Works
                  </a>{" "}
                  page.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </ClientLayout>
  );
}
