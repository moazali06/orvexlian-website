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
        <h1 class="legal-title">Privacy Policy</h1>
        <p class="legal-intro">
          At ORVEXLIAN Technologies, we are committed to maintaining the trust and confidence of our clients and website visitors. This Privacy Policy outlines how we collect, use, and safeguard your data when you visit
          <a href="https://orvexlian.com/" target="_blank" rel="noopener noreferrer">https://orvexlian.com/</a>
          or engage our software development services.
        </p>
      </div>

      <!-- POLICY SECTIONS -->
      <div class="legal-sections">
        <article class="legal-card">
          <h2>1. Information We Collect</h2>
          <p>We collect information to provide better services to our clients and to improve our software solutions.</p>
          <ul>
            <li><strong>Contact Information:</strong> Name, email address, phone number, and LinkedIn profile (collected via contact forms or career applications).</li>
            <li><strong>Project Specifications:</strong> Details regarding your business requirements, technical stacks, budget, and project timelines.</li>
            <li><strong>Technical Data:</strong> IP address, browser type, device information, and usage patterns through cookies and analytics tools.</li>
            <li><strong>Employment Data:</strong> Resumes and portfolios submitted via our “Careers” section.</li>
          </ul>
        </article>

        <article class="legal-card">
          <h2>2. How We Use Your Data</h2>
          <p>As a software house, we use your information to:</p>
          <ul>
            <li><strong>Consultation &amp; Quoting:</strong> Evaluate your project needs and provide accurate service proposals.</li>
            <li><strong>Project Management:</strong> Communicate during the development lifecycle of your web, mobile, or software applications.</li>
            <li><strong>Staff Augmentation:</strong> Match the right technical talent with your specific project requirements.</li>
            <li><strong>Quality Assurance:</strong> Use feedback to improve our UI/UX and development processes.</li>
          </ul>
        </article>

        <article class="legal-card">
          <h2>3. Intellectual Property &amp; Confidentiality</h2>
          <p>We understand the sensitive nature of software development.</p>
          <ul>
            <li><strong>Non-Disclosure:</strong> We do not share your proprietary project ideas or source code with third parties without explicit consent.</li>
            <li><strong>Client Data:</strong> Any data hosted on our development or staging servers is treated as strictly confidential and is protected by industry-standard encryption.</li>
          </ul>
        </article>

        <article class="legal-card">
          <h2>4. Third-Party Integrations</h2>
          <p>Our website and development processes may use:</p>
          <ul>
            <li><strong>Analytics:</strong> Google Analytics to monitor site performance.</li>
            <li><strong>CRM &amp; Tools:</strong> Software like HubSpot or Trello to manage client relationships.</li>
            <li><strong>Cloud Hosting:</strong> We may use AWS, Azure, or Google Cloud for hosting client prototypes, each governed by their own high-security privacy standards.</li>
          </ul>
        </article>

        <article class="legal-card">
          <h2>5. Cookies</h2>
          <p>
            We use cookies to enhance your experience. You can choose to disable cookies through your browser settings, though some features of our service site may not function properly as a result.
          </p>
        </article>

        <article class="legal-card">
          <h2>6. Data Security</h2>
          <p>
            ORVEXLIAN Technologies implements physical, electronic, and managerial procedures to safeguard your information. For software projects, we follow Secure Coding Practices to ensure that the applications we build for you are protected against unauthorized access.
          </p>
        </article>

        <article class="legal-card">
          <h2>7. Your Rights</h2>
          <p>Depending on your location, you have the right to:</p>
          <ul>
            <li>Request a copy of the personal data we hold about you.</li>
            <li>Request the deletion of your data (Right to be Forgotten).</li>
            <li>Withdraw consent for marketing communications.</li>
          </ul>
        </article>

        <article class="legal-card">
          <h2>8. Contact Information</h2>
          <p>If you have questions regarding this policy or our data practices, please contact our Data Protection team:</p>
          <ul>
            <li><strong>Email:</strong> <a href="mailto:info@orvexlian.com">info@orvexlian.com</a></li>
            <li><strong>Office Address:</strong> 237/D PAEC Foundation Housing Society Canal Road Lahore</li>
            <li><strong>Phone:</strong> <a href="tel:+923037841500">+92 303 7841500</a></li>
          </ul>
        </article>
      </div>

      <div class="legal-footer-nav">
        <RouterLink to="/terms-of-service" class="legal-link">View Terms of Service →</RouterLink>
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