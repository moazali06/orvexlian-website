<script setup>
import { RouterLink } from 'vue-router'
</script>

<template>
  <section class="legal-page">
    <div class="legal-glow" aria-hidden="true"></div>

    <div class="legal-container">
      <!-- HERO HEADER -->
      <div class="legal-header">
        <span class="legal-badge">Legal &amp; Compliance</span>
        <h1 class="legal-title">Terms of Service</h1>
        <p class="legal-intro">
          These Terms of Service govern your access to and use of
          <a href="https://orvexlian.com/" target="_blank" rel="noopener noreferrer">https://orvexlian.com/</a>
          and any software engineering, AI automation, web, mobile, or UI/UX design services provided by ORVEXLIAN Technologies.
        </p>
      </div>

      <!-- TERMS SECTIONS -->
      <div class="legal-sections">
        <article class="legal-card">
          <h2>1. Acceptance of Terms</h2>
          <p>
            By accessing our website, requesting a proposal, or engaging ORVEXLIAN Technologies for development services, you agree to be bound by these Terms of Service and our Privacy Policy.
          </p>
        </article>

        <article class="legal-card">
          <h2>2. Scope of Services &amp; Proposals</h2>
          <p>Project deliverables, timelines, milestones, and technical specifications are defined in a written statement of work (SOW), invoice, or agreed proposal.</p>
          <ul>
            <li><strong>Change Requests:</strong> Scope adjustments requested after sign-off may affect delivery schedules and pricing.</li>
            <li><strong>Client Responsibilities:</strong> Clients agree to provide timely feedback, assets, API credentials, and staging access required for delivery.</li>
          </ul>
        </article>

        <article class="legal-card">
          <h2>3. Fees, Billing &amp; Payments</h2>
          <ul>
            <li><strong>Milestones &amp; Retainers:</strong> Deposits, milestone payments, or monthly retainers are due according to the agreed billing schedule.</li>
            <li><strong>Delays &amp; Taxes:</strong> Overdue invoices may pause active deployments or support. Applicable taxes or third-party infrastructure fees are separate unless explicitly included.</li>
          </ul>
        </article>

        <article class="legal-card">
          <h2>4. Intellectual Property &amp; Confidentiality</h2>
          <ul>
            <li><strong>Client Ownership:</strong> Upon full payment, custom deliverables created specifically for a client transfer as agreed in the project contract.</li>
            <li><strong>Pre-Existing Tooling:</strong> Reusable boilerplates, libraries, internal frameworks, and developer know-how remain the property of ORVEXLIAN Technologies unless licensed otherwise.</li>
            <li><strong>Confidentiality:</strong> Both parties protect non-public business, source code, and operational data shared during engagement.</li>
          </ul>
        </article>

        <article class="legal-card">
          <h2>5. Third-Party Services &amp; Infrastructure</h2>
          <p>
            Solutions may rely on external providers (such as cloud hosting, databases, payment gateways, analytics, or AI APIs). Their uptime, pricing changes, and compliance policies are governed by their respective terms.
          </p>
        </article>

        <article class="legal-card">
          <h2>6. Warranties &amp; Limitation of Liability</h2>
          <p>
            We deliver services using commercially reasonable engineering and security practices. Website content is provided on an “as is” basis, and to the maximum extent permitted by law, ORVEXLIAN Technologies is not liable for indirect, incidental, or consequential damages.
          </p>
        </article>

        <article class="legal-card">
          <h2>7. Termination</h2>
          <p>
            Either party may terminate an engagement in accordance with the written agreement. Work completed and expenses incurred up to the termination date remain billable.
          </p>
        </article>

        <article class="legal-card">
          <h2>8. Governing Law &amp; Contact Information</h2>
          <p>These terms are governed by the laws applicable in Lahore, Pakistan. For questions regarding these terms, contact:</p>
          <ul>
            <li><strong>Email:</strong> <a href="mailto:info@orvexlian.com">info@orvexlian.com</a></li>
            <li><strong>Office Address:</strong> 237/D PAEC Foundation Housing Society Canal Road Lahore</li>
            <li><strong>Phone:</strong> <a href="tel:+923037841500">+92 303 7841500</a></li>
          </ul>
        </article>
      </div>

      <div class="legal-footer-nav">
        <RouterLink to="/privacy-policy" class="legal-link">View Privacy Policy →</RouterLink>
        <RouterLink to="/" class="legal-link secondary">Back to Home</RouterLink>
      </div>
    </div>
  </section>
</template>

<style scoped>
.legal-page {
  position: relative;
  min-height: 100vh;
  background: #0A192F;
  color: #E2E8F0;
  padding: 120px 20px 90px;
  overflow: hidden;
}

.legal-glow {
  position: absolute;
  top: -120px;
  left: 50%;
  transform: translateX(-50%);
  width: min(1100px, 100%);
  height: 420px;
  background: radial-gradient(
    circle at center,
    rgba(34, 211, 238, 0.14) 0%,
    rgba(139, 92, 246, 0.12) 45%,
    transparent 72%
  );
  pointer-events: none;
}

.legal-container {
  position: relative;
  z-index: 2;
  max-width: 920px;
  margin: 0 auto;
}

.legal-header {
  margin-bottom: 40px;
}

.legal-badge {
  display: inline-block;
  padding: 6px 14px;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: #22D3EE;
  background: rgba(34, 211, 238, 0.1);
  border: 1px solid rgba(34, 211, 238, 0.3);
  margin-bottom: 16px;
}

.legal-title {
  font-size: clamp(2.1rem, 4vw, 3rem);
  font-weight: 800;
  line-height: 1.15;
  margin-bottom: 16px;
  background: linear-gradient(135deg, #FFFFFF 0%, #22D3EE 60%, #8B5CF6 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.legal-intro {
  font-size: 1rem;
  line-height: 1.75;
  color: #CBD5E1;
}

.legal-sections {
  display: grid;
  gap: 20px;
}

.legal-card {
  background: rgba(15, 34, 61, 0.72);
  border: 1px solid rgba(139, 92, 246, 0.25);
  border-radius: 18px;
  padding: 28px;
  backdrop-filter: blur(8px);
}

.legal-card h2 {
  font-size: 1.25rem;
  font-weight: 700;
  color: #FFFFFF;
  margin-bottom: 12px;
}

.legal-card p {
  color: #CBD5E1;
  line-height: 1.75;
  margin-bottom: 12px;
}

.legal-card p:last-child {
  margin-bottom: 0;
}

.legal-card ul {
  margin: 0;
  padding-left: 20px;
  display: grid;
  gap: 10px;
  color: #E2E8F0;
  line-height: 1.7;
}

.legal-card a,
.legal-intro a {
  color: #22D3EE;
  text-decoration: none;
}

.legal-card a:hover,
.legal-intro a:hover {
  text-decoration: underline;
}

.legal-footer-nav {
  margin-top: 32px;
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
}

.legal-link {
  padding: 12px 20px;
  border-radius: 12px;
  font-weight: 600;
  text-decoration: none;
  color: #FFFFFF;
  background: linear-gradient(135deg, #22D3EE 0%, #8B5CF6 100%);
}

.legal-link.secondary {
  background: rgba(255, 255, 255, 0.06);
  border: 1px solid rgba(255, 255, 255, 0.16);
}
</style>