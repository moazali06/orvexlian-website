<script setup>
import titleLogo from '../assets/img/Title-Logo.webp'
import facebookIcon from '../assets/img/facebook.webp'
import linkedinIcon from '../assets/img/linkedin.webp'
import youtubeIcon from '../assets/img/youtube.webp'
import instagramIcon from '../assets/img/instagram.webp'
</script>

<template>
  <footer class="footer-section">
    <div class="footer-container">
      <!-- TOP GRID -->
      <div class="footer-grid">
        <!-- BRAND INFO -->
        <div class="footer-brand">
          <a href="/" class="footer-logo-link" aria-label="ORVEXLIAN Home">
            <img :src="titleLogo" alt="ORVEXLIAN Logo" class="footer-logo-img" />
          </a>
          <p class="footer-about">
            A leading software house delivering innovative and scalable solutions tailored to business needs. Specializing in AI, Web, and Mobile development.
          </p>
          <div class="social-links">
            <a href="https://www.facebook.com/orvexlian/" class="social-icon" aria-label="Facebook">
              <img :src="facebookIcon" alt="Facebook" class="social-icon-img" />
            </a>
            <a href="https://www.linkedin.com/company/orvexlian/" class="social-icon" aria-label="LinkedIn">
              <img :src="linkedinIcon" alt="LinkedIn" class="social-icon-img" />
            </a>
            <a href="https://www.instagram.com/orvexlian_soft" class="social-icon" aria-label="Instagram">
              <img :src="instagramIcon" alt="Instagram" class="social-icon-img" />
            </a>
            <a href="#" class="social-icon" aria-label="Youtube">
              <img :src="youtubeIcon" alt="Youtube" class="social-icon-img" />
            </a>
          </div>
        </div>

        <!-- QUICK LINKS -->
        <div class="footer-links">
          <h3 class="footer-heading">Services</h3>
          <ul>
            <li><a href="#">AI Automation</a></li>
            <li><a href="#">Web Development</a></li>
            <li><a href="#">Mobile Apps</a></li>
            <li><a href="#">UI/UX Design</a></li>
          </ul>
        </div>

        <div class="footer-links">
          <h3 class="footer-heading">Company</h3>
          <ul>
            <li><a href="#">About Us</a></li>
            <li><a href="#">Our Story</a></li>
            <li><a href="#">Experts</a></li>
            <li><a href="#">Contact</a></li>
          </ul>
        </div>

        <!-- NEWSLETTER -->
        <div class="footer-newsletter">
          <h3 class="footer-heading">Stay Connected</h3>
          <p class="newsletter-text">Subscribe to get the latest tech insights.</p>
          <div class="newsletter-form">
            <input type="email" placeholder="Email Address" class="newsletter-input" />
            <button type="button" class="newsletter-btn">Join</button>
          </div>
        </div>
      </div>

      <!-- BOTTOM BAR -->
      <div class="footer-bottom">
        <p>&copy; 2026 ORVEXLIAN. All Rights Reserved.</p>
        <div class="bottom-links">
          <a href="#">Privacy Policy</a>
          <a href="#">Terms of Service</a>
        </div>
      </div>
    </div>

    <!-- Background Decor -->
    <div class="footer-glow"></div>
  </footer>
</template>

<style scoped>
.footer-section {
  --brand-gradient: linear-gradient(135deg, #22D3EE 0%, #8B5CF6 100%);
  --brand-glow: 0 0 22px rgba(139, 92, 246, 0.45);
  width: 100%;
  background: var(--bg);
  padding: 100px 20px 40px;
  position: relative;
  overflow: hidden;
  border-top: none;
}

.footer-section::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 1px;
  background: linear-gradient(
    90deg,
    transparent 0%,
    rgba(34, 211, 238, 0.45) 50%,
    rgba(139, 92, 246, 0.45) 50%,
    transparent 100%
  );
}

.footer-glow {
  position: absolute;
  top: -100px;
  left: 50%;
  transform: translateX(-50%);
  width: 100%;
  height: 400px;
  background: radial-gradient(
    circle at center,
    rgba(139, 92, 246, 0.14) 0%,
    rgba(34, 211, 238, 0.06) 45%,
    transparent 70%
  );
  pointer-events: none;
  z-index: 1;
}

.footer-container {
  max-width: 1200px;
  margin: 0 auto;
  position: relative;
  z-index: 2;
}

.footer-grid {
  display: grid;
  grid-template-columns: 1.5fr 0.8fr 0.8fr 1.2fr;
  gap: 40px;
  margin-bottom: 60px;
}

/* BRAND STYLING */
.footer-logo-link {
  display: inline-block;
  margin-bottom: 20px;
}

.footer-logo-img {
  height: 45px;
  width: auto;
  display: block;
  object-fit: contain;
}

.footer-about {
  color: #9ca3af;
  line-height: 1.7;
  font-size: 14px;
  margin-bottom: 25px;
}

/* LINKS STYLING */
.footer-heading {
  color: #FFFFFF;
  font-size: 18px;
  font-weight: 700;
  margin-bottom: 25px;
  position: relative;
}

.footer-heading::after {
  content: '';
  position: absolute;
  left: 0;
  bottom: -8px;
  width: 34px;
  height: 2px;
  background: var(--brand-gradient);
}

.footer-links ul {
  list-style: none;
  padding: 0;
}

.footer-links li {
  margin-bottom: 12px;
}

.footer-links a {
  color: #9ca3af;
  text-decoration: none;
  font-size: 14px;
  transition: 0.3s;
}

.footer-links a:hover {
  color: #22D3EE;
  padding-left: 5px;
}

/* NEWSLETTER */
.newsletter-text {
  color: #9ca3af;
  font-size: 14px;
  margin-bottom: 15px;
}

.newsletter-form {
  display: flex;
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(139, 92, 246, 0.32);
  padding: 5px;
  border-radius: 12px;
  transition: border-color 0.25s ease;
}

.newsletter-form:focus-within {
  border-color: #22D3EE;
}

.newsletter-input {
  background: transparent;
  border: none;
  padding: 10px 15px;
  color: #FFFFFF;
  width: 100%;
  outline: none;
  font-size: 14px;
}

.newsletter-btn {
  background: var(--brand-gradient);
  border: 1px solid rgba(255, 255, 255, 0.14);
  color: #FFFFFF;
  padding: 10px 20px;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
  transition: transform 0.25s ease, box-shadow 0.25s ease, filter 0.25s ease;
}

.newsletter-btn:hover {
  box-shadow: var(--brand-glow);
  filter: brightness(1.08);
  transform: translateY(-1px);
}

/* SOCIALS */
.social-links {
  display: flex;
  gap: 12px;
}

.social-icon {
  width: 35px;
  height: 35px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.08);
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1px solid rgba(139, 92, 246, 0.32);
  transition: 0.3s;
  overflow: hidden;
}

.social-icon-img {
  width: 18px;
  height: 18px;
  object-fit: contain;
  display: block;
  opacity: 0.95;
  transition: 0.3s;
}

.social-icon:hover {
  background: var(--brand-gradient);
  border-color: #22D3EE;
  box-shadow: var(--brand-glow);
  transform: translateY(-3px);
}

/* BOTTOM BAR */
.footer-bottom {
  border-top: 1px solid rgba(255, 255, 255, 0.05);
  padding-top: 30px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  color: #6b7280;
  font-size: 13px;
}

.bottom-links {
  display: flex;
  gap: 20px;
}

.bottom-links a {
  color: #6b7280;
  text-decoration: none;
  transition: 0.25s;
}

.bottom-links a:hover {
  color: #22D3EE;
}

/* RESPONSIVE */
@media (max-width: 1024px) {
  .footer-grid {
    grid-template-columns: 1fr 1fr;
  }
}

@media (max-width: 640px) {
  .footer-grid {
    grid-template-columns: 1fr;
    text-align: center;
  }

  .footer-logo-img {
    margin: 0 auto;
  }

  .footer-heading::after {
    left: 50%;
    transform: translateX(-50%);
  }

  .social-links {
    justify-content: center;
  }

  .footer-bottom {
    flex-direction: column;
    gap: 15px;
  }
}
</style>