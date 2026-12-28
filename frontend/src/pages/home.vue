<script setup>
import { ref, onMounted, computed } from 'vue';
import { useRouter } from 'vue-router';

// Services & Data
import API from '../services/api'; 
import data from '../data/data.json';
import { techStackData } from '../data/servicesData.js';

// Assets (Keeping your existing imports)
import heroImg from '../assets/img/hero-section-labtop.webp';
import FBRlogo from '../assets/img/FBR.webp';
import LCCIlogo from '../assets/img/TLCCI.webp';
import PRAlogo from '../assets/img/PRA.webp';
import PSEBlogo from '../assets/img/PSEB.webp';
import Globalimage from '../assets/img/Map.webp';
import Team from '../assets/img/TH-team.webp';
import mobilesImg from '../assets/img/Mobiles.webp';

// Component Imports
import ContactForm from '../components/ContactForm.vue';

// -------------------------
// PROPS & ROUTING
// -------------------------
const props = defineProps({
  isHomePage: { type: Boolean, default: true },
  activeKeys: { type: Array, default: () => [] }
});
const router = useRouter();

// -------------------------
// STATE: CASE STUDIES (API)
// -------------------------
const caseStudies = ref([]);

const fetchCaseStudies = async () => {
  try {
    const res = await API.get('case-studies/?visibility=home');
    caseStudies.value = res.data;
  } catch (error) {
    console.error('Home API Error:', error);
  }
};

const projects = computed(() =>
  caseStudies.value.map(item => ({
    title: item.title,
    desc: item.description,
    img: item.image,
    pdfUrl: item.pdf,
    tags: item.tags ? item.tags.split(',') : []
  }))
);

const displayedProjects = computed(() =>
  projects.value.slice(0, 3)
);

// -------------------------
// STATE: TECH STACK & UI
// -------------------------
const techKeys = Object.keys(techStackData);
const activeTech = ref(techKeys[0]);
const currentStack = computed(() => techStackData[activeTech.value]);

const services = data.filter(item => item.type === 'service');
const experienceCount = ref(0);
const featureVisible = ref(false);
const geoVisible = ref(false);
const whyVisible = ref(false);

const sectionRef = ref(null);
const geoRef = ref(null);
const whyRef = ref(null);

const logos = [FBRlogo, LCCIlogo, PRAlogo, PSEBlogo];
const stats = ref([
  { target: 10, suffix: '+', label: 'YEARS OF', sub: 'EXPERIENCE', value: 0 },
  { target: 215, suffix: '+', label: 'SATISFIED', sub: 'CLIENTS', value: 0 },
  { target: 11, suffix: '+', label: 'CHOICE OF', sub: 'SERVICES', value: 0 },
  { target: 10, suffix: '+', label: 'PROFESSIONAL', sub: 'GUIDES', value: 0 }
]);

// -------------------------
// ANIMATIONS
// -------------------------
const animateExperience = () => {
  let start = 0;
  const target = 10;
  const duration = 2800;
  const stepTime = 40;
  const increment = target / (duration / stepTime);

  const counter = setInterval(() => {
    start += increment;
    if (start >= target) {
      experienceCount.value = target;
      clearInterval(counter);
    } else {
      experienceCount.value = Math.floor(start);
    }
  }, stepTime);
};

const animateCounter = () => {
  stats.value.forEach(stat => {
    let start = 0;
    const duration = 1200;
    const stepTime = 20;
    const increment = stat.target / (duration / stepTime);

    const counter = setInterval(() => {
      start += increment;
      if (start >= stat.target) {
        stat.value = stat.target;
        clearInterval(counter);
      } else {
        stat.value = Math.floor(start);
      }
    }, stepTime);
  });
};

// -------------------------
// METHODS
// -------------------------
const openPDF = (url) => {
  if (url) window.open(url, '_blank');
};

const goToAll = () => router.push('/casestudy');

// -------------------------
// LIFECYCLE / OBSERVERS
// -------------------------
onMounted(() => {
  fetchCaseStudies();
  animateExperience();

  const featureObserver = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting) featureVisible.value = true;
  }, { threshold: 0.3 });
  if (sectionRef.value) featureObserver.observe(sectionRef.value);

  const geoObserver = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting) geoVisible.value = true;
  }, { threshold: 0.2 });
  if (geoRef.value) geoObserver.observe(geoRef.value);

  const whyObserver = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting) {
      whyVisible.value = true;
      animateCounter();
    }
  }, { threshold: 0.3 });
  if (whyRef.value) whyObserver.observe(whyRef.value);
});
</script>

<template>
  <!-- Hero Section -->
  <section class="hero-section">
    <h1 class="hero-title animate-text">
      Strategy. Design.
    </h1>

    <div class="hero-image animate-laptop">
      <img :src="heroImg" alt="Laptop" />
      <div class="hero-glow"></div>
    </div>

    <div class="hero-cards animate-cards">
      <div class="hive-card-float w-72 h-32 flex items-center p-6 relative">
        <div class="corner-t-l"></div>
        <div class="corner-t-r"></div>
        <div class="corner-b-l"></div>
        <div class="corner-b-r"></div>
        <p class="text-xs">
          Igniting Digital Experiences through Strategy
        </p>
      </div>

      <div class="hive-card-float w-72 h-32 flex items-center p-6 relative">
        <div class="corner-t-l"></div>
        <div class="corner-t-r"></div>
        <div class="corner-b-l"></div>
        <div class="corner-b-r"></div>
        <span class="experience-number">{{ experienceCount }}+</span>
        <p>
          Years Of<br>
          <span class="muted">Experience</span>
        </p>
      </div>
    </div>
  </section>

  <!-- Feature Section -->
  <section ref="sectionRef" class="feature-section">
    <div class="bg-glow"></div>

    <div class="container">
      <div class="heading-wrapper">
        <h2
          class="feature-title"
          :class="featureVisible ? 'show-left' : 'hide-left'"
        >
          Build. Scale.
        </h2>
      </div>

      <div
        class="info-card hive-card-float"
        :class="featureVisible ? 'show-right' : 'hide-right'"
      >
        <div class="corner-t-l"></div>
        <div class="corner-t-r"></div>
        <div class="corner-b-l"></div>
        <div class="corner-b-r"></div>

        <p class="desc">
          From strategy to execution, we turn your brand vision into measurable digital growth.
        </p>

        <button type="button" class="btn-primary">
          Get Started
        </button>
      </div>
    </div>
  </section>

  <!-- Certifications -->
  <section class="cert-section">
    <h3 class="cert-title">
      Certifications
    </h3>

    <div class="slider-wrapper">
      <div class="logo-slider">
        <div v-for="n in 2" :key="n" class="logo-track">
          <div v-for="(logo, index) in logos" :key="index" class="logo-item">
            <img :src="logo" :alt="'Certification ' + index" />
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- Geo Section -->
  <section ref="geoRef" class="geo-section">
    <div class="geo-container hive-card-float" :class="geoVisible ? 'show' : ''">
      <div class="corner-t-l"></div>
      <div class="corner-t-r"></div>
      <div class="corner-b-l"></div>
      <div class="corner-b-r"></div>

      <div class="geo-map" :class="geoVisible ? 'fade-in' : ''">
        <img :src="Globalimage" alt="Global Map" />
      </div>

      <div class="geo-content" :class="geoVisible ? 'show' : ''">
        <h2 class="geo-title" :class="geoVisible ? 'slide-up' : ''">
          Your Brand <br>
          <span class="gradient-text" :class="geoVisible ? 'slide-up delay-1' : ''">Builders in the</span> <br>
          Digital Age
        </h2>

        <p class="geo-text show" :class="['slide-up', 'delay-1', { active: geoVisible }]">
          Founded in 2016, <b>Techhyves</b> is a leading software house specializing in web development, design, marketing, and SEO.
        </p>

        <div class="geo-tag show" :class="geoVisible ? 'slide-up delay-2' : ''">
          <div class="line"></div>
          <span>Global Presence</span>
        </div>
      </div>
    </div>
  </section>

  <!-- Services Section -->
  <section class="services-section">
    <div class="services-left">
      <div class="sticky-box">
        <h2>
          What We <br />
          Do Best
        </h2>

        <button type="button" class="btn-primary">
          Discover Now
        </button>
      </div>
    </div>

    <div class="services-right">
      <div
        v-for="service in services"
        :key="service.title"
        class="service-card"
      >
        <div class="service-text">
          <h3>{{ service.title }}</h3>
          <p>{{ service.desc }}</p>
        </div>

        <div class="service-image">
          <img :src="service.img" :alt="service.title" />
          <div class="overlay"></div>
        </div>
      </div>
    </div>
  </section>

  <!-- Why Choose Us -->
  <section ref="whyRef" class="why-section">
    <div class="why-header" :class="whyVisible ? 'show' : ''">
      <h2 class="why-title">
        Why Choose Us
      </h2>

      <p class="why-desc">
        We've helped brands of all kinds and businesses of every size grow their online revenue.
      </p>
    </div>

    <div class="why-image-wrapper">
      <img
        :src="Team"
        alt="Tech Hyves Team"
        class="team-img"
        :class="whyVisible ? 'show' : ''"
      />
    </div>

    <div class="why-stats">
      <div
        v-for="(stat, i) in stats"
        :key="i"
        class="stat-box hive-card-float"
        :style="{ transitionDelay: (300 + i * 150) + 'ms' }"
        :class="whyVisible ? 'show' : ''"
      >
        <div class="corner-t-l"></div>
        <div class="corner-t-r"></div>
        <div class="corner-b-l"></div>
        <div class="corner-b-r"></div>

        <span class="stat-number">
          {{ stat.value }}{{ stat.suffix }}
        </span>

        <p class="stat-text">
          {{ stat.label }} <br>
          <span>{{ stat.sub }}</span>
        </p>
      </div>
    </div>
  </section>

  <!-- Case Studies -->
  <section class="case-section">
    <h2 class="case-title">Case Studies</h2>

    <div class="case-grid">
      <div
        v-for="project in displayedProjects"
        :key="project.title"
        class="case-card"
        @click="openPDF(project.pdfUrl)"
      >
        <div class="case-img">
          <img :src="project.img" :alt="project.title" class="w-full h-full object-cover" />
        </div>

        <div class="case-content">
          <h3>{{ project.title }}</h3>
          <p class="line-clamp-2">{{ project.desc }}</p>

          <div class="tags">
            <span v-for="tag in project.tags" :key="tag">
              {{ tag }}
            </span>
          </div>

          <button type="button" class="view-btn">
            View Case Study
          </button>
        </div>
      </div>
    </div>

    <div class="center mt-12">
      <button type="button" class="btn-primary" @click="goToAll">
        View All Case Studies
      </button>
    </div>
  </section>

  <!-- Tech Stack -->
  <section class="tech-section">
    <div class="tech-container">
      <div class="tech-tabs">
        <button
          v-for="key in techKeys"
          :key="key"
          type="button"
          @click="activeTech = key"
          :class="['tech-tab', activeTech === key ? 'active' : '']"
        >
          {{ techStackData[key].label }}
        </button>
      </div>

      <div class="tech-content">
        <div v-if="activeTech === 'programming-languages'" class="tech-grid">
          <div>
            <h3>Front End</h3>
            <div v-for="item in currentStack.frontEnd" :key="item" class="tech-item">
              {{ item }}
            </div>
          </div>

          <div>
            <h3>Back End</h3>
            <div v-for="item in currentStack.backEnd" :key="item" class="tech-item">
              {{ item }}
            </div>
          </div>
        </div>

        <div v-else class="tech-grid single">
          <div v-for="item in currentStack.items" :key="item" class="tech-item">
            {{ item }}
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- Approach -->
  <section class="approach-section">
    <div class="approach-container">
      <div class="approach-card">
        <div class="approach-left">
          <h2 class="approach-title">
            Our Approach
          </h2>

          <p class="approach-desc">
            Through innovation, integrity, and an unwavering commitment to excellence,
            we build digital systems that actually scale your business.
          </p>

          <button type="button" class="btn-primary">
            Get Started
          </button>
        </div>

        <div class="approach-center">
          <div
            v-for="(stat, i) in stats.filter(s => s.label === 'SATISFIED')"
            :key="i"
            class="counter-box"
          >
            <h3>
              {{ stat.value }}{{ stat.suffix }}
            </h3>

            <p>
              {{ stat.label }} <br />
              <span>{{ stat.sub }}</span>
            </p>
          </div>
        </div>

        <div class="approach-right">
          <img :src="mobilesImg" alt="Mobile" />
        </div>
      </div>
    </div>
  </section>

  <!-- Testimonials -->
  <section class="testimonials-section">
    <div class="testimonials-container">
      <h2 class="testimonials-title">
        Client Testimonials
      </h2>

      <div class="stats-box">
        <div class="stats-grid">
          <div class="stats-left">
            <p class="stats-text">
              Tech Hyves delivers impactful digital solutions that help businesses scale with clarity and performance.
            </p>

            <div class="stats-block">
              <span class="stats-label">Years of Experience</span>
              <h3 class="stats-number">10+</h3>
            </div>
          </div>

          <div class="stats-right">
            <div class="stats-block right">
              <span class="stats-label">Satisfied Clients</span>
              <h3 class="stats-number">215+</h3>
            </div>

            <p class="stats-quote">
              “We deliver results through design, strategy, and technology.”
            </p>
          </div>
        </div>
      </div>

      <div class="testimonial-grid">
        <div class="testimonial-card">
          <p class="testimonial-text">
            Tech Hyves delivered outstanding website development and digital marketing that strengthened our brand and online presence.
          </p>

          <div class="testimonial-footer">
            <div class="name-role">
              <h4 class="name">Muhammad Tariq Amin</h4>
              <span class="role">DIRECTOR, AL KHAIR GROUP</span>
            </div>
          </div>
        </div>

        <div class="testimonial-card highlight">
          <p class="highlites-testimonial-text">
            Tech Hyves transformed our operations with a custom mobile app and website, delivering seamless automation and improved efficiency.
          </p>

          <div class="testimonial-footer">
            <div class="name-role">
              <h4 class="name">Waleed Munir Sheikh</h4>
              <span class="role">CEO, SKECHERS</span>
            </div>
          </div>
        </div>

        <div class="testimonial-card">
          <p class="testimonial-text">
            Tech Hyves' SEO expertise significantly increased our website traffic and enrollment results.
          </p>

          <div class="testimonial-footer">
            <div class="name-role">
              <h4 class="name">Hassan Manzoor</h4>
              <span class="role">MARKETING HEAD, SUPERIOR GROUP</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- Contact -->
  <section id="contact">
    <ContactForm
      heading="Ready to Start Your Project?"
      :isCareerPage="false"
      :image="yourProjectImageVariable"
    />
  </section>
</template>

<style scoped>
section {
  padding-left: 1rem;
  padding-right: 1rem;
}

/* SHARED LOCKED TOKENS: #22D3EE -> #8B5CF6 (135deg) */
.hero-section,
.feature-section,
.cert-section,
.geo-section,
.services-section,
.why-section,
.case-section,
.tech-section,
.approach-section,
.testimonials-section {
  --brand-gradient: linear-gradient(135deg, #22D3EE 0%, #8B5CF6 100%);
  --brand-text-gradient: linear-gradient(135deg, #22D3EE 0%, #8B5CF6 100%);
  --brand-glow: 0 0 22px rgba(139, 92, 246, 0.45);
}

/* LOCKED BUTTON GRADIENT + ANGLE */
.btn-primary,
.view-btn:hover,
.tech-tab.active {
  background: var(--brand-gradient);
  color: #FFFFFF;
  border: none;
  border-radius: 10px;
  font-weight: var(--semibold);
  cursor: pointer;
  transition: transform 0.25s ease, box-shadow 0.25s ease, filter 0.25s ease;
}

.btn-primary {
  padding: 12px 24px;
}

.btn-primary:hover,
.view-btn:hover,
.tech-tab.active {
  transform: translateY(-2px);
  box-shadow: var(--brand-glow);
  filter: brightness(1.08);
}

/* LOCKED HEADING GRADIENT + ANGLE */
.hero-title,
.feature-title,
.cert-title,
.gradient-text {
  background: var(--brand-text-gradient);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

/* HERO */
.hero-section {
  background: linear-gradient(
    to bottom,
    var(--bg),
    rgba(15, 23, 42, 0.95)
  );
  position: relative;
  min-height: 100vh;
  padding-top: var(--space-7);
  display: flex;
  flex-direction: column;
  align-items: center;
  overflow: hidden;
}

.hero-title {
  font-size: var(--text-5xl);
  font-weight: var(--bold);
  text-align: center;
  letter-spacing: -1px;
}

.hero-image {
  margin-top: var(--space-3);
  position: relative;
  max-width: 500px;
  width: 100%;
}

.hero-image img {
  width: 100%;
  border-radius: 12px;
}

.hero-glow {
  position: absolute;
  inset: -20px;
  background: radial-gradient(
    circle,
    rgba(34, 211, 238, 0.28) 0%,
    rgba(139, 92, 246, 0.28) 55%,
    transparent 75%
  );
  filter: blur(42px);
  pointer-events: none;
}

.hero-cards {
  position: absolute;
  right: 5%;
  top: 28%;
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
}

.experience-number {
  font-size: var(--text-3xl);
  font-weight: var(--bold);
  color: #22D3EE;
  text-shadow: 0 0 18px rgba(139, 92, 246, 0.45);
}

.muted {
  color: var(--text-muted);
}

/* FEATURED SECTION */
.feature-section {
  position: relative;
  width: 100%;
  padding: 6rem 0;
  background: linear-gradient(
    to top,
    var(--bg),
    rgba(15, 23, 42, 0.95)
  );
  overflow: hidden;
  display: flex;
  justify-content: center;
}

.bg-glow {
  position: absolute;
  top: 50%;
  left: 0;
  width: 520px;
  height: 520px;
  transform: translateY(-50%);
  background: radial-gradient(
    circle,
    rgba(34, 211, 238, 0.14) 0%,
    rgba(139, 92, 246, 0.14) 55%,
    transparent 75%
  );
  filter: blur(110px);
  border-radius: 50%;
  pointer-events: none;
}

.container {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-8);
}

.info-card {
  width: 320px;
  padding: var(--space-6);
  background: var(--surface);
  border: 1px solid rgba(139, 92, 246, 0.35);
  border-radius: 14px;
  transition: all 1s ease;
}

.info-card:hover {
  border-color: #22D3EE;
}

.desc {
  font-size: var(--text-sm);
  color: var(--text-secondary);
  margin-bottom: var(--space-5);
  line-height: 1.6;
}

.heading-wrapper {
  flex: 1;
  overflow: hidden;
}

.feature-title {
  font-size: clamp(3rem, 8vw, 9rem);
  font-weight: var(--bold);
  letter-spacing: -2px;
  white-space: nowrap;
  transition: all 1s ease;
}

.hide-left {
  opacity: 0;
  transform: translateX(-80px);
}

.show-left {
  opacity: 1;
  transform: translateX(0);
}

.hide-right {
  opacity: 0;
  transform: translateX(100%);
}

.show-right {
  opacity: 1;
  transform: translateX(0);
}

/* CERTIFICATIONS */
.cert-section {
  width: 100%;
  padding: var(--space-9) 0;
  background: var(--bg);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-7);
  overflow: hidden;
}

.cert-title {
  font-size: var(--text-2xl);
  font-weight: var(--bold);
  letter-spacing: -1px;
  text-transform: uppercase;
}

.slider-wrapper {
  width: 100%;
  position: relative;
  overflow: hidden;
}

.slider-wrapper::before,
.slider-wrapper::after {
  content: "";
  position: absolute;
  top: 0;
  width: 80px;
  height: 100%;
  z-index: 10;
}

.slider-wrapper::before {
  left: 0;
  background: linear-gradient(to right, var(--bg), transparent);
}

.slider-wrapper::after {
  right: 0;
  background: linear-gradient(to left, var(--bg), transparent);
}

.logo-slider {
  display: flex;
  width: max-content;
  animation: scroll 25s linear infinite;
}

.logo-track {
  display: flex;
}

.logo-item {
  width: 280px;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 0 var(--space-5);
}

.logo-item img {
  width: 260px;
  height: auto;
  object-fit: contain;
  filter: grayscale(100%) brightness(1.5);
  opacity: 0.6;
  transition: 0.3s ease;
}

.logo-item img:hover {
  filter: none;
  opacity: 1;
}

/* GEO SECTION */
.geo-section {
  width: 100%;
  padding: var(--space-9) 0;
  background: var(--bg);
  display: flex;
  justify-content: center;
  overflow: hidden;
}

.geo-container {
  width: 100%;
  max-width: 1200px;
  padding: var(--space-7);
  display: flex;
  align-items: center;
  gap: var(--space-8);
  opacity: 0;
  transform: translateY(40px);
  transition: all 0.8s ease;
  border: 1px solid rgba(139, 92, 246, 0.28);
  border-radius: 24px;
}

.geo-container.show {
  opacity: 1;
  transform: translateY(0);
}

.geo-map {
  flex: 1;
  opacity: 0;
  transform: scale(0.95);
  transition: 1s ease;
}

.geo-map img {
  width: 100%;
  opacity: 0.85;
}

.geo-map.fade-in {
  opacity: 1;
  transform: scale(1);
}

.geo-content {
  flex: 1;
}

.geo-title {
  font-size: clamp(2rem, 5vw, 4rem);
  font-weight: var(--bold);
  color: var(--text-primary);
  line-height: 1.2;
  opacity: 0;
  transform: translateY(30px);
  transition: 0.8s ease;
}

.geo-title.slide-up {
  opacity: 1;
  transform: translateY(0);
}

.geo-text {
  margin-top: var(--space-5);
  font-size: var(--text-base);
  color: var(--text-secondary);
  line-height: 1.7;
  opacity: 0;
  transform: translateY(30px);
  transition: 0.8s ease;
}

.geo-text.delay-1 {
  transition-delay: 0.2s;
}

.geo-tag {
  margin-top: var(--space-6);
  display: flex;
  align-items: center;
  gap: var(--space-3);
  opacity: 0;
  transform: translateY(30px);
  transition: 0.8s ease;
}

.geo-tag.delay-2 {
  transition-delay: 0.4s;
}

.geo-tag .line {
  width: 50px;
  height: 2px;
  background: var(--brand-gradient);
}

/* SERVICES */
.services-section {
  display: grid;
  grid-template-columns: 1fr 2fr;
  gap: 4rem;
  padding: 6rem 2rem;
  max-width: 1200px;
  margin: auto;
}

.sticky-box {
  position: sticky;
  top: 6rem;
}

.sticky-box h2 {
  font-size: clamp(2.5rem, 5vw, 4rem);
  font-weight: 900;
  line-height: 1.1;
  margin-bottom: 2rem;
}

.services-right {
  display: flex;
  flex-direction: column;
  gap: 3rem;
}

.service-card {
  display: grid;
  grid-template-columns: 1fr 320px;
  align-items: center;
  gap: 2rem;
  padding-bottom: 3rem;
  border-bottom: 1px solid rgba(139, 92, 246, 0.22);
}

.service-text h3 {
  font-size: 2.2rem;
  font-weight: 800;
  margin-bottom: 1rem;
}

.service-text p {
  color: var(--text-secondary);
  line-height: 1.6;
}

.service-image {
  position: relative;
  height: 180px;
  border-radius: 24px;
  overflow: hidden;
  background: #0F172A;
  border: 1px solid rgba(139, 92, 246, 0.28);
}

.service-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: 0.5s ease;
}

.service-image:hover img {
  transform: scale(1.05);
}

.overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(to top, rgba(2, 6, 23, 0.72), transparent);
}

/* WHY CHOOSE US */
.why-section {
  width: 100%;
  padding: var(--space-1) 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0;
  overflow: hidden;
}

.why-header {
  text-align: center;
  max-width: 600px;
  opacity: 0;
  margin-bottom: var(--space-6);
  transform: translateY(-40px);
  transition: 0.8s ease;
}

.why-header.show {
  opacity: 1;
  transform: translateY(0);
}

.why-title {
  font-size: var(--text-3xl);
  font-weight: var(--bold);
}

.why-desc {
  margin-top: var(--space-3);
  color: var(--text-secondary);
  font-size: var(--text-md);
}

.why-image-wrapper {
  width: 100%;
  margin-bottom: -60px;
  max-width: 1000px;
  aspect-ratio: 16/9;
}

.team-img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  opacity: 0;
  transform: translateY(40px) scale(1.1);
  transition: 1s ease;
  mix-blend-mode: screen;
}

.team-img.show {
  opacity: 1;
  transform: translateY(0) scale(1.05);
}

.why-stats {
  width: 100%;
  max-width: 1000px;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: var(--space-4);
  margin-top: -40px;
}

.stat-box {
  padding: var(--space-5);
  display: flex;
  align-items: center;
  gap: var(--space-3);
  opacity: 0;
  transform: translateY(40px);
  transition: 0.6s ease;
  border: 1px solid rgba(139, 92, 246, 0.3);
  border-radius: 16px;
}

.stat-box.show {
  opacity: 1;
  transform: translateY(0);
}

.stat-number {
  font-size: var(--text-2xl);
  font-weight: var(--bold);
  color: #22D3EE;
}

.stat-text {
  font-size: var(--text-xs);
  color: var(--text-secondary);
  line-height: 1.4;
}

.stat-text span {
  color: var(--text-muted);
}

/* CASE STUDIES */
.case-section {
  padding: 6rem 2rem;
  background: var(--bg);
  text-align: center;
}

.case-title {
  font-size: clamp(2rem, 5vw, 3.5rem);
  font-weight: 900;
  margin-bottom: 4rem;
}

.case-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 2rem;
  max-width: 1200px;
  margin: auto;
}

.case-card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 16px;
  overflow: hidden;
  cursor: pointer;
  transition: 0.35s ease;
}

.case-card:hover {
  transform: translateY(-10px);
  border-color: #8B5CF6;
  box-shadow: var(--brand-glow);
}

.case-img {
  height: 200px;
  overflow: hidden;
}

.case-img img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: 0.5s ease;
}

.case-card:hover img {
  transform: scale(1.1);
}

.case-content {
  padding: 1.5rem;
  text-align: left;
}

.case-content h3 {
  font-size: 1.4rem;
  margin-bottom: 0.5rem;
}

.case-content p {
  color: var(--text-secondary);
  font-size: 0.9rem;
  margin-bottom: 1rem;
}

.tags {
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
  margin-bottom: 1rem;
}

.tags span {
  font-size: 10px;
  padding: 5px 10px;
  border: 1px solid rgba(139, 92, 246, 0.35);
  border-radius: 20px;
  color: #E9D5FF;
}

.view-btn {
  background: transparent;
  border: 1px solid #8B5CF6;
  color: #22D3EE;
  padding: 8px 14px;
  border-radius: 8px;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  transition: 0.25s ease;
}

.center {
  margin-top: 3rem;
}

/* TECH STACK */
.tech-section {
  padding: var(--space-9) 0;
  display: flex;
  justify-content: center;
}

.tech-container {
  width: 100%;
  max-width: 1200px;
  display: grid;
  grid-template-columns: 280px 1fr;
  gap: var(--space-8);
}

.tech-tabs {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
}

.tech-tab {
  padding: 12px 18px;
  border-radius: 999px;
  border: 1px solid var(--border);
  background: var(--surface);
  color: var(--text-muted);
  cursor: pointer;
  transition: 0.3s ease;
  text-align: left;
}

.tech-tab:hover {
  border-color: #22D3EE;
  color: #FFFFFF;
}

.tech-tab.active {
  border-radius: 999px;
}

.tech-content {
  padding: var(--space-7);
  position: relative;
  overflow: hidden;
  background: var(--surface);
  border: 1px solid rgba(139, 92, 246, 0.3);
  border-radius: 20px;
  box-shadow:
    0 10px 30px rgba(2, 6, 23, 0.45),
    0 0 24px rgba(139, 92, 246, 0.16);
  transition: all 0.3s ease;
}

.tech-content::before {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: inherit;
  background: radial-gradient(
    circle at top right,
    rgba(34, 211, 238, 0.14),
    transparent 65%
  );
  pointer-events: none;
}

.tech-content:hover {
  transform: translateY(-6px);
  box-shadow:
    0 20px 50px rgba(2, 6, 23, 0.65),
    0 0 32px rgba(139, 92, 246, 0.3);
}

.tech-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: var(--space-6);
}

.tech-grid.single {
  grid-template-columns: repeat(2, 1fr);
}

.tech-item {
  padding: var(--space-4);
  border: 1px solid var(--border);
  border-radius: 12px;
  transition: 0.3s ease;
}

.tech-item:hover {
  border-color: #22D3EE;
  transform: translateY(-4px);
}

.tech-grid h3 {
  margin-bottom: var(--space-3);
}

/* APPROACH */
.approach-section {
  padding: var(--space-4) 0;
  display: flex;
  justify-content: center;
}

.approach-container {
  width: 100%;
  max-width: 1200px;
  padding: 0 var(--space-4);
}

.approach-card {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-6);
  padding: 1.5rem 3rem;
  border-radius: 24px;
  background: var(--surface);
  border: 1px solid rgba(139, 92, 246, 0.3);
  min-height: unset;
  overflow: visible;
}

.approach-left {
  max-width: 320px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.approach-title {
  font-size: var(--text-2xl);
  font-weight: var(--bold);
  margin-bottom: 0;
}

.approach-desc {
  font-size: var(--text-sm);
  color: var(--text-secondary);
  line-height: 1.5;
  margin-bottom: 5px;
}

.approach-center {
  position: absolute;
  left: 55%;
  transform: translateX(-50%);
  z-index: 15;
}

.counter-box {
  background: rgba(15, 23, 42, 0.72);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(139, 92, 246, 0.4);
  padding: var(--space-4);
  border-radius: 16px;
  text-align: center;
  box-shadow: 0 10px 30px rgba(2, 6, 23, 0.45);
}

.counter-box h3 {
  font-size: var(--text-2xl);
  color: #22D3EE;
  font-weight: var(--bold);
}

.counter-box p {
  font-size: 10px;
  color: var(--text-muted);
  text-transform: uppercase;
}

.approach-right {
  position: absolute;
  right: 150px;
  top: 50%;
  transform: translateY(-50%);
}

.approach-right img {
  width: 340px;
  height: auto;
  transform: rotate(-10deg);
  display: block;
  filter: drop-shadow(0 20px 50px rgba(2, 6, 23, 0.55));
  transition: 0.35s ease;
}

.approach-right img:hover {
  transform: rotate(-5deg) scale(1.05);
}

/* TESTIMONIALS */
.testimonials-section {
  padding: 6rem 2rem;
}

.testimonials-container {
  max-width: 1100px;
  margin: auto;
}

.testimonials-title {
  text-align: center;
  font-size: 3rem;
  font-weight: 900;
  margin-bottom: 3rem;
}

.stats-box {
  background: var(--surface);
  border: 1px solid rgba(139, 92, 246, 0.3);
  border-radius: 2rem;
  padding: 3rem;
  margin-bottom: 3rem;
}

.stats-grid {
  display: flex;
  justify-content: space-between;
  gap: 2rem;
}

.stats-text {
  color: var(--text-secondary);
  max-width: 280px;
  font-size: 0.9rem;
  line-height: 1.6;
}

.stats-block {
  margin-top: 2rem;
}

.stats-block.right {
  text-align: right;
}

.stats-label {
  font-size: 10px;
  color: var(--text-muted);
  text-transform: uppercase;
  letter-spacing: 2px;
}

.stats-number {
  font-size: 3rem;
  font-weight: 900;
  color: #22D3EE;
}

.testimonial-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.5rem;
}

.testimonial-card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 1.5rem;
  padding: 2rem;
  display: flex;
  flex-direction: column;
  min-height: 280px;
}

.highlites-testimonial-text,
.testimonial-text {
  color: var(--text-secondary);
  font-size: 0.9rem;
  line-height: 1.6;
  flex: 1;
}

.testimonial-footer {
  margin-top: auto;
  display: flex;
  align-items: flex-end;
}

.name-role {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.name {
  color: #FFFFFF;
  font-weight: 800;
  font-size: 0.95rem;
  line-height: 1;
}

.role {
  font-size: 10px;
  letter-spacing: 2px;
  text-transform: uppercase;
  color: var(--text-muted);
  line-height: 1;
}

.highlight {
  background: linear-gradient(
    135deg,
    rgba(34, 211, 238, 0.16),
    rgba(139, 92, 246, 0.24)
  );
  border: 1px solid rgba(139, 92, 246, 0.7);
  box-shadow: var(--brand-glow);
  transform: scale(1.05);
}

.highlight .role {
  color: rgba(255, 255, 255, 0.78);
}

/* RESPONSIVE */
@media (min-width: 769px) {
  .container {
    flex-direction: row-reverse;
  }
}

@media (max-width: 1024px) {
  .hero-cards {
    position: static;
    margin-top: var(--space-6);
    align-items: center;
  }

  .services-section {
    grid-template-columns: 1fr;
  }

  .sticky-box {
    position: relative;
    top: auto;
    text-align: center;
    margin-bottom: 3rem;
  }

  .service-card {
    grid-template-columns: 1fr;
    text-align: center;
  }

  .why-section {
    margin-right: 10px;
  }

  .why-stats {
    grid-template-columns: repeat(2, 1fr);
    margin-top: -20px;
  }

  .case-grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .tech-container {
    grid-template-columns: 1fr;
  }

  .tech-tabs {
    flex-direction: row;
    overflow-x: auto;
  }

  .tech-tab {
    white-space: nowrap;
  }

  .approach-card {
    overflow: hidden;
    flex-direction: column;
    text-align: center;
    padding-bottom: 2rem;
  }

  .approach-center {
    position: static;
    transform: none;
  }

  .approach-left {
    max-width: 100%;
  }

  .approach-right {
    position: static;
    transform: none;
    margin-top: 2rem;
  }

  .approach-right img {
    width: 280px;
    transform: none;
  }
}

@media (max-width: 768px) {
  section {
    padding-left: 1.2rem;
    padding-right: 1.2rem;
  }

  .hero-section {
    min-height: auto;
    padding-top: var(--space-6);
    gap: var(--space-5);
  }

  .hero-title {
    margin-top: 1.5rem;
    font-size: 2.6rem !important;
    text-align: center;
    line-height: 2.5;
  }

  .hero-image {
    margin-top: var(--space-3);
    max-width: 70%;
  }

  .hero-cards {
    display: none;
  }

  .container {
    flex-direction: column;
    text-align: center;
    gap: var(--space-5);
  }

  .feature-section {
    padding: var(--space-7) 0;
  }

  .feature-title {
    white-space: normal;
    font-size: clamp(2.5rem, 12vw, 9rem);
  }

  .info-card {
    background: transparent;
    border: none;
    padding: 0;
    box-shadow: none;
  }

  .info-card [class^="corner-"] {
    display: none;
  }

  .desc {
    text-align: center;
  }

  .btn-primary {
    display: inline-block;
    margin-top: var(--space-4);
  }

  .cert-section {
    padding: var(--space-7) 0;
  }

  .logo-item {
    width: 200px;
    padding: 0 var(--space-3);
  }

  .logo-item img {
    width: 130px;
  }

  .cert-title {
    font-size: var(--text-xl);
  }

  .geo-container {
    flex-direction: column;
    text-align: center;
    padding: var(--space-5);
  }

  .geo-tag {
    justify-content: center;
  }

  h2 {
    font-size: 2.8rem !important;
    line-height: 1.1;
  }

  .why-stats {
    grid-template-columns: 1fr;
    margin-top: 0;
    padding: 30px;
  }

  .why-title {
    font-size: 1.8rem;
  }

  .stat-box {
    justify-content: center;
    text-align: center;
  }

  .case-grid {
    grid-template-columns: 1fr;
  }

  .case-content {
    text-align: center;
  }

  .case-content .tags {
    justify-content: center;
  }

  .tech-grid {
    grid-template-columns: 1fr;
  }

  .testimonial-grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: 1rem;
    overflow: visible;
  }

  .testimonial-card {
    min-width: 85%;
    flex-shrink: 0;
    scroll-snap-align: center;
  }

  .testimonials-section {
    padding: 4rem 1.2rem;
  }
}

@media (max-width: 480px) {
  .hero-title {
    font-size: var(--text-xl);
  }

  h2 {
    font-size: 2.2rem !important;
  }
}

/* KEYFRAMES */
@keyframes slideFromRight {
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

@keyframes popIn {
  to {
    opacity: 1;
    transform: scale(1);
  }
}

@keyframes slideUp {
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes scroll {
  0% { transform: translateX(0); }
  100% { transform: translateX(-50%); }
}

.animate-text {
  opacity: 0;
  transform: translateX(80px);
  animation: slideFromRight 1.2s cubic-bezier(0.16, 1, 0.3, 1) forwards;
  animation-delay: 0.5s;
}

.animate-laptop {
  opacity: 0;
  transform: scale(0.8);
  animation: popIn 0.8s ease forwards;
  animation-delay: 0.6s;
}

.animate-cards {
  opacity: 0;
  transform: translateY(80px);
  animation: slideUp 1s cubic-bezier(0.16, 1, 0.3, 1) forwards;
  animation-delay: 1.5s;
}
</style>