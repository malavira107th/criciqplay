
import ClientLayout from "@/components/ClientLayout";
export const dynamic = "force-dynamic";


export const metadata = {
  title: "Privacy Policy | CRIC IQ PLAY",
  description: "Read the Privacy Policy for CRIC IQ PLAY. We are committed to protecting your personal data.",
};

export default function PrivacyPage() {
  const lastUpdated = "1 March 2025";

  return (
    <ClientLayout>

      <main style={{ flex: 1, padding: "3rem 0" }}>
        <div className="container" style={{ maxWidth: "760px" }}>
          <h1 style={{ fontSize: "clamp(1.75rem, 4vw, 2.25rem)", fontWeight: 800, color: "var(--color-brand-900)", marginBottom: "0.5rem" }}>
            Privacy Policy
          </h1>
          <p style={{ color: "var(--color-muted)", fontSize: "0.9375rem", marginBottom: "2.5rem" }}>
            Last updated: {lastUpdated}
          </p>

          <div style={{ display: "flex", flexDirection: "column", gap: "2rem", fontSize: "0.9375rem", lineHeight: 1.8, color: "var(--color-foreground)" }}>
            <section>
              <h2 style={{ fontSize: "1.125rem", fontWeight: 700, color: "var(--color-brand-900)", marginBottom: "0.75rem" }}>1. Introduction</h2>
              <p>CRIC IQ PLAY (&ldquo;we&rdquo;, &ldquo;us&rdquo;, or &ldquo;our&rdquo;) is committed to protecting your personal information and your right to privacy. This Privacy Policy explains how we collect, use, store, and protect your personal data when you use our Platform.</p>
              <p style={{ marginTop: "0.75rem" }}>By using CRIC IQ PLAY, you agree to the collection and use of information in accordance with this policy. If you have any questions, please contact us at support@criciqplay.com.</p>
            </section>

            <section>
              <h2 style={{ fontSize: "1.125rem", fontWeight: 700, color: "var(--color-brand-900)", marginBottom: "0.75rem" }}>2. Information We Collect</h2>
              <p>We collect the following types of information when you use the Platform:</p>
              <div style={{ marginTop: "0.75rem", display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                <div style={{ padding: "0.875rem 1rem", backgroundColor: "var(--color-surface-2)", borderRadius: "0.625rem", border: "1px solid var(--color-border)" }}>
                  <strong style={{ color: "var(--color-brand-900)" }}>Account Information</strong>
                  <p style={{ marginTop: "0.25rem", color: "var(--color-muted)" }}>Your name, email address, and username that you provide during registration. Your password is stored as a secure hash and is never stored in plain text.</p>
                </div>
                <div style={{ padding: "0.875rem 1rem", backgroundColor: "var(--color-surface-2)", borderRadius: "0.625rem", border: "1px solid var(--color-border)" }}>
                  <strong style={{ color: "var(--color-brand-900)" }}>Usage Data</strong>
                  <p style={{ marginTop: "0.25rem", color: "var(--color-muted)" }}>Information about how you use the Platform, including the teams you create, the matches you participate in, and your points history.</p>
                </div>
                <div style={{ padding: "0.875rem 1rem", backgroundColor: "var(--color-surface-2)", borderRadius: "0.625rem", border: "1px solid var(--color-border)" }}>
                  <strong style={{ color: "var(--color-brand-900)" }}>Technical Data</strong>
                  <p style={{ marginTop: "0.25rem", color: "var(--color-muted)" }}>Your IP address, browser type, device information, and session data collected automatically when you visit the Platform.</p>
                </div>
              </div>
            </section>

            <section>
              <h2 style={{ fontSize: "1.125rem", fontWeight: 700, color: "var(--color-brand-900)", marginBottom: "0.75rem" }}>3. How We Use Your Information</h2>
              <p>We use the information we collect for the following purposes:</p>
              <ul style={{ marginTop: "0.75rem", paddingLeft: "1.5rem", display: "flex", flexDirection: "column", gap: "0.375rem" }}>
                <li>To create and manage your account</li>
                <li>To provide and operate the Platform&apos;s features, including team creation and leaderboard rankings</li>
                <li>To calculate and display your points and performance statistics</li>
                <li>To respond to your enquiries and provide customer support</li>
                <li>To improve the Platform and develop new features</li>
                <li>To detect and prevent fraudulent or unauthorised use of the Platform</li>
                <li>To comply with our legal obligations</li>
              </ul>
              <p style={{ marginTop: "0.75rem" }}>We do not use your personal data for any advertising, marketing to third parties, or profiling purposes.</p>
            </section>

            <section>
              <h2 style={{ fontSize: "1.125rem", fontWeight: 700, color: "var(--color-brand-900)", marginBottom: "0.75rem" }}>4. Data Storage and Security</h2>
              <p>Your data is stored securely on servers hosted by Neon Technologies Inc. (PostgreSQL database service). We implement appropriate technical and organisational measures to protect your personal data against unauthorised access, alteration, disclosure, or destruction.</p>
              <p style={{ marginTop: "0.75rem" }}>Your password is hashed using bcrypt before storage. Session tokens are stored as HTTP-only cookies to prevent client-side access. We do not store payment information of any kind, as the Platform is entirely free.</p>
            </section>

            <section>
              <h2 style={{ fontSize: "1.125rem", fontWeight: 700, color: "var(--color-brand-900)", marginBottom: "0.75rem" }}>5. Cookies</h2>
              <p>We use a single, essential HTTP-only session cookie to maintain your login state. This cookie is strictly necessary for the Platform to function and does not track your activity across other websites. We do not use advertising cookies or third-party tracking cookies.</p>
            </section>

            <section>
              <h2 style={{ fontSize: "1.125rem", fontWeight: 700, color: "var(--color-brand-900)", marginBottom: "0.75rem" }}>6. Sharing of Information</h2>
              <p>We do not sell, trade, or rent your personal information to third parties. We may share your information only in the following limited circumstances:</p>
              <ul style={{ marginTop: "0.75rem", paddingLeft: "1.5rem", display: "flex", flexDirection: "column", gap: "0.375rem" }}>
                <li><strong>Service Providers:</strong> We use Neon Technologies for database hosting. These providers are contractually obligated to protect your data and may not use it for any other purpose.</li>
                <li><strong>Legal Requirements:</strong> We may disclose your information if required to do so by law or in response to valid requests from public authorities.</li>
                <li><strong>Business Transfers:</strong> In the event of a merger, acquisition, or sale of assets, your data may be transferred as part of that transaction. We will notify you before your data is transferred and becomes subject to a different privacy policy.</li>
              </ul>
            </section>

            <section>
              <h2 style={{ fontSize: "1.125rem", fontWeight: 700, color: "var(--color-brand-900)", marginBottom: "0.75rem" }}>7. Your Rights</h2>
              <p>Depending on your location, you may have the following rights regarding your personal data:</p>
              <ul style={{ marginTop: "0.75rem", paddingLeft: "1.5rem", display: "flex", flexDirection: "column", gap: "0.375rem" }}>
                <li><strong>Access:</strong> The right to request a copy of the personal data we hold about you</li>
                <li><strong>Correction:</strong> The right to request correction of inaccurate or incomplete data</li>
                <li><strong>Deletion:</strong> The right to request deletion of your personal data</li>
                <li><strong>Portability:</strong> The right to receive your data in a structured, machine-readable format</li>
                <li><strong>Objection:</strong> The right to object to certain types of data processing</li>
              </ul>
              <p style={{ marginTop: "0.75rem" }}>To exercise any of these rights, please contact us at support@criciqplay.com. We will respond to your request within 30 days.</p>
            </section>

            <section>
              <h2 style={{ fontSize: "1.125rem", fontWeight: 700, color: "var(--color-brand-900)", marginBottom: "0.75rem" }}>8. Data Retention</h2>
              <p>We retain your personal data for as long as your account is active or as needed to provide you with the Platform&apos;s services. If you delete your account, we will delete or anonymise your personal data within 30 days, except where we are required to retain it for legal or regulatory purposes.</p>
            </section>

            <section>
              <h2 style={{ fontSize: "1.125rem", fontWeight: 700, color: "var(--color-brand-900)", marginBottom: "0.75rem" }}>9. Children&apos;s Privacy</h2>
              <p>The Platform is not directed at children under the age of 13. We do not knowingly collect personal information from children under 13. If you believe that a child under 13 has provided us with personal information, please contact us and we will take steps to delete such information.</p>
            </section>

            <section>
              <h2 style={{ fontSize: "1.125rem", fontWeight: 700, color: "var(--color-brand-900)", marginBottom: "0.75rem" }}>10. Changes to This Policy</h2>
              <p>We may update this Privacy Policy from time to time. When we make changes, we will update the &ldquo;Last updated&rdquo; date at the top of this page. We encourage you to review this policy periodically to stay informed about how we protect your information.</p>
            </section>

            <section>
              <h2 style={{ fontSize: "1.125rem", fontWeight: 700, color: "var(--color-brand-900)", marginBottom: "0.75rem" }}>11. Contact Us</h2>
              <p>If you have any questions, concerns, or requests regarding this Privacy Policy or your personal data, please contact us:</p>
              <div style={{ marginTop: "0.75rem", padding: "1rem 1.25rem", backgroundColor: "var(--color-surface-2)", borderRadius: "0.75rem", border: "1px solid var(--color-border)" }}>
                <p style={{ fontWeight: 600, color: "var(--color-brand-900)" }}>CRIC IQ PLAY — Data Privacy</p>
                <p>G 90, D Block, Baani Square, Sector 50</p>
                <p>Gurugram, Haryana 122018, India</p>
                <a href="mailto:support@criciqplay.com" style={{ color: "var(--color-brand-600)", fontWeight: 600, textDecoration: "none" }}>support@criciqplay.com</a>
              </div>
            </section>
          </div>
        </div>
      </main>
    </ClientLayout>
  );
}
