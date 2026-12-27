<template>
  <footer class="footer-section">
    <div class="footer-container">
      
      <!-- TOP GRID -->
      <div class="footer-grid">
        
        <!-- BRAND INFO -->
        <div class="footer-brand">
          <h2 class="footer-logo">Tech <span>Hyves</span></h2>
          <p class="footer-about">
            A leading software house delivering innovative and scalable solutions tailored to business needs. Specializing in AI, Web, and Mobile development.
          </p>
          <div class="social-links">
            <a href="#" class="social-icon">FB</a>
            <a href="#" class="social-icon">LI</a>
            <a href="#" class="social-icon">TW</a>
            <a href="#" class="social-icon">IG</a>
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
            <button class="newsletter-btn">Join</button>
          </div>
        </div>

      </div>

      <!-- BOTTOM BAR -->
      <div class="footer-bottom">
        <p>&copy; 2026 Tech Hyves. All Rights Reserved.</p>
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
  width: 100%;
  /* Match exactly with your main background variable */
  background: var(--bg); 
  padding: 100px 20px 40px;
  position: relative;
  overflow: hidden;
  /* REMOVE the solid border-top that causes the cut */
  border-top: none; 
}
/* Add a Top Gradient Glow to blend the previous section into the footer */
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
    rgba(34, 211, 238, 0.2) 50%, 
    transparent 100%
  );
}
.footer-glow {
  position: absolute;
  top: -100px; /* Move it up to overlap the previous section */
  left: 50%;
  transform: translateX(-50%);
  width: 100%;
  height: 400px;
  /* Use a softer radial gradient for blending */
  background: radial-gradient(
    circle at center, 
    rgba(59, 130, 246, 0.08) 0%, 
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
.footer-logo {
  font-size: 28px;
  font-weight: 800;
  color: white;
  margin-bottom: 20px;
  text-transform: uppercase;
  letter-spacing: 1px;
}

.footer-logo span {
  color: #22D3EE;
}

.footer-about {
  color: #9ca3af;
  line-height: 1.7;
  font-size: 14px;
  margin-bottom: 25px;
}

/* LINKS STYLING */
.footer-heading {
  color: white;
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
  width: 30px;
  height: 2px;
  background: #22D3EE;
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
  border: 1px solid rgba(255, 255, 255, 0.1);
  padding: 5px;
  border-radius: 12px;
}

.newsletter-input {
  background: transparent;
  border: none;
  padding: 10px 15px;
  color: white;
  width: 100%;
  outline: none;
  font-size: 14px;
}

.newsletter-btn {
  background: linear-gradient(90deg, #22D3EE, #3B82F6);
  border: none;
  color: white;
  padding: 10px 20px;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
  transition: 0.3s;
}

.newsletter-btn:hover {
  box-shadow: 0 0 15px rgba(34, 211, 238, 0.4);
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
  background: rgba(255, 255, 255, 0.05);
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 10px;
  text-decoration: none;
  border: 1px solid rgba(255, 255, 255, 0.1);
  transition: 0.3s;
}

.social-icon:hover {
  background: #22D3EE;
  border-color: #22D3EE;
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
}

/* DECOR */
.footer-glow {
  position: absolute;
  bottom: -150px;
  left: 50%;
  transform: translateX(-50%);
  width: 80%;
  height: 300px;
  background: radial-gradient(circle, rgba(34, 211, 238, 0.05) 0%, transparent 70%);
  pointer-events: none;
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