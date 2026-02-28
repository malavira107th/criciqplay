
import ClientLayout from "@/components/ClientLayout";
export const dynamic = "force-dynamic";


export const metadata = {
  title: "Terms of Use | CRIC IQ PLAY",
  description: "Read the Terms of Use for CRIC IQ PLAY, the free football strategy and team-building platform.",
};

export default function TermsPage() {
  const lastUpdated = "1 March 2025";

  return (
    <ClientLayout>

      <main style={{ flex: 1, padding: "3rem 0" }}>
        <div className="container" style={{ maxWidth: "760px" }}>
          <h1 style={{ fontSize: "clamp(1.75rem, 4vw, 2.25rem)", fontWeight: 800, color: "var(--color-brand-900)", marginBottom: "0.5rem" }}>
            Terms of Use
          </h1>
          <p style={{ color: "var(--color-muted)", fontSize: "0.9375rem", marginBottom: "2.5rem" }}>
            Last updated: {lastUpdated}
          </p>

          <div style={{ display: "flex", flexDirection: "column", gap: "2rem", fontSize: "0.9375rem", lineHeight: 1.8, color: "var(--color-foreground)" }}>
            <section>
              <h2 style={{ fontSize: "1.125rem", fontWeight: 700, color: "var(--color-brand-900)", marginBottom: "0.75rem" }}>1. Acceptance of Terms</h2>
              <p>By accessing or using CRIC IQ PLAY (&ldquo;the Platform&rdquo;), you agree to be bound by these Terms of Use. If you do not agree to these terms, please do not use the Platform. These terms apply to all users of the Platform, including visitors, registered users, and any other persons who access the Platform.</p>
            </section>

            <section>
              <h2 style={{ fontSize: "1.125rem", fontWeight: 700, color: "var(--color-brand-900)", marginBottom: "0.75rem" }}>2. About the Platform</h2>
              <p>CRIC IQ PLAY is a free-to-play, skill-based football strategy and team-building challenge platform. Users create virtual football teams by selecting real players from upcoming matches and earn points based on those players&apos; actual in-match performance. The Platform is designed for entertainment and educational purposes only.</p>
              <p style={{ marginTop: "0.75rem" }}>CRIC IQ PLAY does not involve any form of real-currency transactions, wagering, or financial exchange of any kind. No real money is required to participate, and no real money is awarded to users under any circumstances.</p>
            </section>

            <section>
              <h2 style={{ fontSize: "1.125rem", fontWeight: 700, color: "var(--color-brand-900)", marginBottom: "0.75rem" }}>3. Eligibility</h2>
              <p>You must be at least 13 years of age to use the Platform. By creating an account, you confirm that you meet this age requirement. Users under the age of 18 should use the Platform only with the knowledge and consent of a parent or legal guardian.</p>
            </section>

            <section>
              <h2 style={{ fontSize: "1.125rem", fontWeight: 700, color: "var(--color-brand-900)", marginBottom: "0.75rem" }}>4. Account Registration</h2>
              <p>To access certain features of the Platform, you must create an account. You agree to provide accurate, current, and complete information during registration and to keep your account information updated. You are responsible for maintaining the confidentiality of your account credentials and for all activity that occurs under your account.</p>
              <p style={{ marginTop: "0.75rem" }}>You may not create more than one account per person. Accounts created using false or misleading information may be suspended or permanently removed.</p>
            </section>

            <section>
              <h2 style={{ fontSize: "1.125rem", fontWeight: 700, color: "var(--color-brand-900)", marginBottom: "0.75rem" }}>5. Permitted Use</h2>
              <p>You may use the Platform solely for your personal, non-commercial, entertainment purposes in accordance with these Terms. You agree not to:</p>
              <ul style={{ marginTop: "0.75rem", paddingLeft: "1.5rem", display: "flex", flexDirection: "column", gap: "0.375rem" }}>
                <li>Use the Platform for any unlawful purpose or in violation of any applicable laws or regulations</li>
                <li>Attempt to gain unauthorised access to any part of the Platform or its underlying systems</li>
                <li>Use automated tools, bots, or scripts to interact with the Platform</li>
                <li>Reproduce, distribute, or commercially exploit any content from the Platform without prior written permission</li>
                <li>Impersonate any person or entity, or misrepresent your affiliation with any person or entity</li>
                <li>Engage in any conduct that disrupts or interferes with the normal operation of the Platform</li>
              </ul>
            </section>

            <section>
              <h2 style={{ fontSize: "1.125rem", fontWeight: 700, color: "var(--color-brand-900)", marginBottom: "0.75rem" }}>6. Skill-Based Nature of the Platform</h2>
              <p>CRIC IQ PLAY is a skill-based platform. Team performance is determined entirely by real player statistics from actual football matches. Success on the Platform depends on the user&apos;s knowledge of football, player form, and tactical understanding. There is no element of chance or randomness in how points are awarded.</p>
            </section>

            <section>
              <h2 style={{ fontSize: "1.125rem", fontWeight: 700, color: "var(--color-brand-900)", marginBottom: "0.75rem" }}>7. Points and Leaderboard</h2>
              <p>Points earned on the Platform are virtual and have no monetary value. They cannot be exchanged for real currency, goods, or services. The leaderboard is provided for entertainment and competitive purposes only. CRIC IQ PLAY does not offer any financial rewards, prizes, or incentives of any kind.</p>
            </section>

            <section>
              <h2 style={{ fontSize: "1.125rem", fontWeight: 700, color: "var(--color-brand-900)", marginBottom: "0.75rem" }}>8. Intellectual Property</h2>
              <p>All content on the Platform, including but not limited to text, graphics, logos, icons, and software, is the property of CRIC IQ PLAY or its content suppliers and is protected by applicable intellectual property laws. You may not use, copy, or distribute any content from the Platform without our express written consent.</p>
            </section>

            <section>
              <h2 style={{ fontSize: "1.125rem", fontWeight: 700, color: "var(--color-brand-900)", marginBottom: "0.75rem" }}>9. Disclaimer of Warranties</h2>
              <p>The Platform is provided on an &ldquo;as is&rdquo; and &ldquo;as available&rdquo; basis without warranties of any kind, either express or implied. CRIC IQ PLAY does not warrant that the Platform will be uninterrupted, error-free, or free of viruses or other harmful components. We reserve the right to modify, suspend, or discontinue the Platform at any time without notice.</p>
            </section>

            <section>
              <h2 style={{ fontSize: "1.125rem", fontWeight: 700, color: "var(--color-brand-900)", marginBottom: "0.75rem" }}>10. Limitation of Liability</h2>
              <p>To the fullest extent permitted by applicable law, CRIC IQ PLAY shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising out of or related to your use of the Platform. Our total liability to you for any claims arising from your use of the Platform shall not exceed the amount you have paid to use the Platform (which is zero, as the Platform is free).</p>
            </section>

            <section>
              <h2 style={{ fontSize: "1.125rem", fontWeight: 700, color: "var(--color-brand-900)", marginBottom: "0.75rem" }}>11. Termination</h2>
              <p>We reserve the right to suspend or terminate your account at any time if we determine, in our sole discretion, that you have violated these Terms of Use or engaged in conduct that is harmful to other users, the Platform, or third parties. You may also delete your account at any time by contacting us at support@criciqplay.com.</p>
            </section>

            <section>
              <h2 style={{ fontSize: "1.125rem", fontWeight: 700, color: "var(--color-brand-900)", marginBottom: "0.75rem" }}>12. Changes to These Terms</h2>
              <p>We may update these Terms of Use from time to time. When we do, we will update the &ldquo;Last updated&rdquo; date at the top of this page. Continued use of the Platform after any changes constitutes your acceptance of the revised terms. We encourage you to review these terms periodically.</p>
            </section>

            <section>
              <h2 style={{ fontSize: "1.125rem", fontWeight: 700, color: "var(--color-brand-900)", marginBottom: "0.75rem" }}>13. Governing Law</h2>
              <p>These Terms of Use shall be governed by and construed in accordance with the laws of India. Any disputes arising from these terms or your use of the Platform shall be subject to the exclusive jurisdiction of the courts located in Gurugram, Haryana, India.</p>
            </section>

            <section>
              <h2 style={{ fontSize: "1.125rem", fontWeight: 700, color: "var(--color-brand-900)", marginBottom: "0.75rem" }}>14. Contact</h2>
              <p>If you have any questions about these Terms of Use, please contact us at:</p>
              <div style={{ marginTop: "0.75rem", padding: "1rem 1.25rem", backgroundColor: "var(--color-surface-2)", borderRadius: "0.75rem", border: "1px solid var(--color-border)" }}>
                <p style={{ fontWeight: 600, color: "var(--color-brand-900)" }}>CRIC IQ PLAY</p>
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
