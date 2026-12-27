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
    /** 
     * 🔥 UPDATED: Added query parameter '?view=home' 
     * This matches the logic in your Django ViewSet to only return
     * objects where visibility is set to 'home'.
     */
    const res = await API.get('case-studies/?visibility=home');
    caseStudies.value = res.data;
  } catch (error) {
    console.error('Home API Error:', error);
  }
};

// Map API data to your UI structure
const projects = computed(() =>
  caseStudies.value.map(item => ({
    title: item.title,
    desc: item.description,
    img: item.image,
    pdfUrl: item.pdf,
    tags: item.tags ? item.tags.split(',') : []
  }))
);

// Still using slice just in case your backend returns more than 3
const displayedProjects = computed(() =>
  projects.value.slice(0, 3)
);

// -------------------------
// STATE: TECH STACK & UI (Keeping your existing logic)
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
// ANIMATIONS (Keeping your existing code)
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
        <!-- Heading -->
        <h1 class="hero-title animate-text">
        Strategy. Design.
        </h1>
        <!-- Laptop Image -->
       <div class="hero-image animate-laptop">
            <img :src="heroImg" alt="Laptop" />
        <div class="hero-glow"></div>
        </div>
        <!-- Floating Cards -->
        <div class="hero-cards animate-cards">
            <div class="hive-card-float w-72 h-32 flex items-center p-6 relative ">
                    <div class="corner-t-l"></div>
                    <div class="corner-t-r"></div>
                    <div class="corner-b-l"></div>
                    <div class="corner-b-r"></div>
                    <p class="font-size: var(--text-xs);">
                Igniting Digital Experiences through Strategy
                </p>
            </div>
            <div class="hive-card-float w-72 h-32 flex items-center p-6 relative ">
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
  <section ref="sectionRef" class="feature-section">

        <div class="container">

            <!-- Heading FIRST -->
            <div class="heading-wrapper">
                <h2
                class="feature-title"
                :class="featureVisible ? 'show-left' : 'hide-left'"
                >
                Build. Scale.
                </h2>
            </div>

            <!-- Content -->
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

                <button class="btn-primary">
                Get Started
                </button>
            </div>

        </div>
    </section>
    <section class="cert-section">

        <!-- Heading -->
        <h3 class="cert-title">
        Certifications
        </h3>

        <!-- Slider -->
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
  <section ref="geoRef" class="geo-section">

  <div class="geo-container hive-card-float" :class="geoVisible ? 'show' : ''">
                <div class="corner-t-l"></div>
                <div class="corner-t-r"></div>
                <div class="corner-b-l"></div>
                <div class="corner-b-r"></div>

    <!-- LEFT IMAGE -->
    <div class="geo-map":class="geoVisible ? 'fade-in' : ''">
      <img :src="Globalimage" alt="Global Map" />
    </div>

    <!-- RIGHT CONTENT -->
   <div class="geo-content" :class="geoVisible ? 'show' : ''">

      <h2 class="geo-title" :class="geoVisible ? 'slide-up' : ''">
        Your Brand <br>
        <span class="gradient-text" :class="geoVisible ? 'slide-up delay-1' : ''">Builders in the</span> <br>
        Digital Age
      </h2>

      <p class="show" :class="['slide-up', 'delay-1', { active: geoVisible }]">
        Founded in 2016, <b>Techhyves</b> is a leading software house specializing in web development, design, marketing, and SEO.
      </p>

      <div class="geo-tag show" :class="geoVisible ? 'slide-up delay-2' : ''">
        <div class="line"></div>
        <span>Global Presence</span>
      </div>

    </div>

  </div>

</section>
<section class="services-section">

  <!-- LEFT SIDE -->
  <div class="services-left">
    <div class="sticky-box">
      <h2>
        What We <br />
        Do Best
      </h2>

      <button class="btn-primary">
        Discover Now
      </button>
    </div>
  </div>

  <!-- RIGHT SIDE -->
  <div class="services-right">

    <div 
      v-for="service in services"
      :key="service.title"
      class="service-card"
    >

      <!-- TEXT -->
      <div class="service-text">
        <h3>{{ service.title }}</h3>
        <p>{{ service.desc }}</p>
      </div>

      <!-- IMAGE -->
      <div class="service-image">
        <img :src="service.img" />
        <div class="overlay"></div>
      </div>

    </div>

  </div>

</section>

<section ref="whyRef" class="why-section">

  <!-- HEADER -->
  <div class="why-header" :class="whyVisible ? 'show' : ''">
    <h2 class="why-title">
      Why Choose Us
    </h2>

    <p class="why-desc">
      We've helped brands of all kinds and businesses of every size grow their online revenue.
    </p>
  </div>

  <!-- IMAGE -->
  <div class="why-image-wrapper">
    <img 
      :src=Team
      class="team-img"
      :class="whyVisible ? 'show' : ''"
    />
  </div>

  <!-- STATS -->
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

<section class="case-section">
  <h2 class="case-title">Case Studies</h2>

  <div class="case-grid">
    <!-- Use the API-mapped displayedProjects -->
    <div v-for="project in displayedProjects"
         :key="project.title"
         class="case-card"
         @click="openPDF(project.pdfUrl)">

      <div class="case-img">
        <img :src="project.img" :alt="project.title" class="w-full h-full object-cover" />
      </div>

      <div class="case-content">
        <h3>{{ project.title }}</h3>
        <!-- Note: desc comes from description in API -->
        <p class="line-clamp-2">{{ project.desc }}</p>

        <div class="tags">
          <span v-for="tag in project.tags" :key="tag">
            {{ tag }}
          </span>
        </div>

        <button class="view-btn">
          View Case Study
        </button>
      </div>
    </div>
  </div>

  <div class="center mt-12">
    <button class="btn-primary" @click="goToAll">
      View All Case Studies
    </button>
  </div>
</section>

<section class="tech-section">
  <div class="tech-container">

    <!-- LEFT -->
    <div class="tech-tabs">
      <button
        v-for="key in techKeys"
        :key="key"
        @click="activeTech = key"
        :class="['tech-tab', activeTech === key ? 'active' : '']"
      >
        {{ techStackData[key].label }}
      </button>
    </div>

    <!-- RIGHT -->
    <div class="tech-content ">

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
<section class="approach-section">
  <div class="approach-container">

    <div class="approach-card ">

      <!-- LEFT -->
      <div class="approach-left">
        <h2 class="approach-title">
          Our Approach
        </h2>

        <p class="approach-desc">
          Through innovation, integrity, and an unwavering commitment to excellence, 
          we build digital systems that actually scale your business.
        </p>

        <button class="btn-primary">
          Get Started
        </button>
      </div>

      <!-- CENTER COUNTER -->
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

      <!-- RIGHT IMAGE -->
      <div class="approach-right">
        <img :src="mobilesImg" alt="Mobile" />
      </div>

    </div>

  </div>
</section>

<section class="testimonials-section">

  <div class="testimonials-container">

    <!-- TITLE -->
    <h2 class="testimonials-title">
      Client Testimonials
    </h2>

    <!-- TOP STATS -->
    <div class="stats-box">

      <div class="stats-grid">

        <!-- LEFT -->
        <div class="stats-left">
          <p class="stats-text">
            Tech Hyves delivers impactful digital solutions that help businesses scale with clarity and performance.
          </p>

          <div class="stats-block">
            <span class="stats-label">Years of Experience</span>
            <h3 class="stats-number">10+</h3>
          </div>
        </div>

        <!-- RIGHT -->
        <div class="stats-right">
          <div class="stats-block right">
            <span class="stats-label">Satisfied Clients</span>
            <h3 
            class="stats-number">215+</h3>
          </div>

          <p class="stats-quote">
            “We deliver results through design, strategy, and technology.”
          </p>
        </div>

      </div>
    </div>

    <!-- CARDS -->
    <div class="testimonial-grid">

      <!-- CARD 1 -->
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

      <!-- CARD 2 (HIGHLIGHTED - YOUR THEME) -->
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

      <!-- CARD 3 -->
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

/* Title */
.hero-title {
  font-size: var(--text-5xl);
  font-weight: var(--bold);
  text-align: center;
  letter-spacing: -1px;
}

/* Image */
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

/* Glow */
.hero-glow {
  position: absolute;
  inset: -20px;
 background: radial-gradient(circle, var(--accent), transparent);
  opacity: 0.2;
  filter: blur(40px);
}

/* Cards */
.hero-cards {
  position: absolute;
  right: 5%;
  top: 28%;
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
}

/* Small card */
.small-card p {
  font-size: var(--text-sm);
  color: var(--text-secondary);
}

/* Experience card */
.experience-card {
  display: flex;
  gap: var(--space-3);
  align-items: center;
}

.experience-number {
  font-size: var(--text-3xl);
  font-weight: var(--bold);
  color: var(--accent);
}

.muted {
  color: var(--text-muted);
}


/* Featured Section */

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

/* Glow */
.bg-glow {
  position: absolute;
  top: 50%;
  left: 0;
  width: 500px;
  height: 500px;
  transform: translateY(-50%);
  background: rgba(34, 211, 238, 0.08);
  filter: blur(120px);
  border-radius: 50%;
}

/* Layout */
.container {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-8);
}


/* LEFT CARD */
.info-card {
  width: 320px;
  padding: var(--space-6);
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 14px;
  transition: all 1s ease;
}

.desc {
  font-size: var(--text-sm);
  color: var(--text-secondary);
  margin-bottom: var(--space-5);
  line-height: 1.6;
}

/* BUTTON */
.btn-primary {
  background: linear-gradient(90deg, #22d3ee, #3b82f6);
  color: white;
  border: none;
  padding: 12px 24px;
  border-radius: 10px;
  font-weight: var(--semibold);
  cursor: pointer;
  transition: 0.3s ease;
}

.btn-primary:hover {
  background: #2563eb;
  box-shadow: 0 0 20px rgba(59, 130, 246, 0.4);
}

/* RIGHT HEADING */
.heading-wrapper {
  flex: 1;
  overflow: hidden;
}

.feature-title {
  font-size: clamp(3rem, 8vw, 9rem);
  font-weight: var(--bold);
  color: var(--text-primary);
  letter-spacing: -2px;
  white-space: nowrap;
  transition: all 1s ease;
}

/* ANIMATION STATES */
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

/* TITLE */
.cert-title {
  font-size: var(--text-2xl);
  font-weight: var(--bold);
  letter-spacing: -1px;
  text-transform: uppercase;
  background: linear-gradient(to right, var(--accent), var(--secondary));
  -webkit-background-clip: text;
  color: transparent;
}

/* SLIDER WRAPPER */
.slider-wrapper {
  width: 100%;
  position: relative;
  overflow: hidden;
}

/* EDGE FADE */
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

/* SLIDER */
.logo-slider {
  display: flex;
  width: max-content;
  animation: scroll 25s linear infinite;
}

.logo-track {
  display: flex;
}

/* LOGO ITEM */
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

  /* clean grayscale look */
  filter: grayscale(100%) brightness(1.5);
  opacity: 0.6;
  transition: 0.3s ease;
}

.logo-item img:hover {
  filter: none;
  opacity: 1;
}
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
}

.geo-container.show {
  opacity: 1;
  transform: translateY(0);
}

/* LEFT IMAGE */
.geo-map {
  flex: 1;
  opacity: 0;
  transform: scale(0.95);
  transition: 1s ease;
}

.geo-map img {
  width: 100%;
  opacity: 0.8;
}

.geo-map.fade-in {
  opacity: 1;
  transform: scale(1);
}

/* RIGHT CONTENT */
.geo-content {
  flex: 1;
}

/* TITLE */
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

/* TEXT */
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

/* TAG */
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

.geo-tag.line {
  width: 50px;
  height: 1px;
  background: var(--accent);
}

/* GRADIENT */
.gradient-text {
  background: linear-gradient(to right, var(--accent), var(--secondary));
  -webkit-background-clip: text;
  color: transparent;
}
/* MAIN LAYOUT */
.services-section {
  display: grid;
  grid-template-columns: 1fr 2fr;
  gap: 4rem;
  padding: 6rem 2rem;
  max-width: 1200px;
  margin: auto;
}

/* LEFT SIDE */
.services-left {
  position: relative;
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

/* RIGHT SIDE */
.services-right {
  display: flex;
  flex-direction: column;
  gap: 3rem;
}

/* CARD */
.service-card {
  display: grid;
  grid-template-columns: 1fr 320px;
  align-items: center;
  gap: 2rem;
  padding-bottom: 3rem;
  border-bottom: 1px solid rgba(255,255,255,0.1);
}

/* TEXT */
.service-text h3 {
  font-size: 2.2rem;
  font-weight: 800;
  margin-bottom: 1rem;
}

.service-text p {
  color: #aaa;
  line-height: 1.6;
}

/* IMAGE */
.service-image {
  position: relative;
  height: 180px;
  border-radius: 24px;
  overflow: hidden;
  background: #111;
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
  background: linear-gradient(to top, rgba(0,0,0,0.6), transparent);
}
/* SECTION */
.why-section {
  width: 100%;
  padding: var(--space-1) 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0;
  overflow: hidden;
}

/* HEADER */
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

/* IMAGE */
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

/* STATS GRID */
.why-stats {
  width: 100%;
  max-width: 1000px;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: var(--space-4);
  margin-top: -40px;
}

/* STAT BOX */
.stat-box {
  padding: var(--space-5);
  display: flex;
  align-items: center;
  gap: var(--space-3);
  opacity: 0;
  transform: translateY(40px);
  transition: 0.6s ease;
}

.stat-box.show {
  opacity: 1;
  transform: translateY(0);
}

/* TEXT */
.stat-number {
  font-size: var(--text-2xl);
  font-weight: var(--bold);
  color: var(--accent);
}

.stat-text {
  font-size: var(--text-xs);
  color: var(--text-secondary);
  line-height: 1.4;
}

.stat-text span {
  color: var(--text-muted);
}

/* SECTION */
.case-section{
  padding: 6rem 2rem;
  background: var(--bg);
  text-align: center;
}

/* TITLE */
.case-title{
  font-size: clamp(2rem, 5vw, 3.5rem);
  font-weight: 900;
  margin-bottom: 4rem;
}

/* GRID */
.case-grid{
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 2rem;
  max-width: 1200px;
  margin: auto;
}

/* CARD */
.case-card{
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 16px;
  overflow: hidden;
  cursor: pointer;
  transition: 0.4s ease;
}

.case-card:hover{
  transform: translateY(-10px);
  border-color: var(--accent);
}

/* IMAGE */
.case-img{
  height: 200px;
  overflow: hidden;
}

.case-img img{
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: 0.5s ease;
}

.case-card:hover img{
  transform: scale(1.1);
}

/* CONTENT */
.case-content{
  padding: 1.5rem;
  text-align: left;
}

.case-content h3{
  font-size: 1.4rem;
  margin-bottom: 0.5rem;
}

.case-content p{
  color: var(--text-secondary);
  font-size: 0.9rem;
  margin-bottom: 1rem;
}

/* TAGS */
.tags{
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
  margin-bottom: 1rem;
}

.tags span{
  font-size: 10px;
  padding: 5px 10px;
  border: 1px solid var(--border);
  border-radius: 20px;
  color: var(--text-muted);
}

/* BUTTON */
.view-btn{
  background: transparent;
  border: 1px solid var(--accent);
  color: var(--accent);
  padding: 8px 14px;
  border-radius: 8px;
  font-size: 12px;
  cursor: pointer;
}

.view-btn:hover{
  background: var(--accent);
  color: #000;
}

/* CENTER */
.center{
  margin-top: 3rem;
}

.tech-section{
  padding: 6rem 0;
}

.tech-title{
  font-size: 3rem;
  font-weight: 800;
  margin-bottom: 4rem;
}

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

/* LEFT TABS */
.tech-tabs {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
}

.tech-tab {
  padding: 12px 18px;
  border-radius: 999px;
  border: 1px solid var(--border);
  color: var(--text-muted);
  cursor: pointer;
  transition: 0.3s ease;
  text-align: left;
}

.tech-tab:hover {
  border-color: var(--accent);
}

.tech-tab.active {
  background: var(--secondary);
  color: #fff;
  border-color: var(--secondary);
  box-shadow: 0 0 20px rgba(59,130,246,0.3);
}

/* RIGHT CONTENT */
.tech-content {
  padding: var(--space-7);
  position: relative;
  overflow: hidden;
   /* 👇 REAL VISIBILITY */
  box-shadow: 
    0 10px 30px rgba(0, 0, 0, 0.4),   /* depth */
    0 0 20px rgba(59, 130, 246, 0.15); /* subtle glow */

  transition: all 0.3s ease;
}
.tech-content::before {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: inherit;
  background: radial-gradient(circle at top right, rgba(59,130,246,0.15), transparent);
  pointer-events: none;
}
.tech-content:hover {
  transform: translateY(-6px);
  box-shadow: 
    0 20px 50px rgba(0, 0, 0, 0.6),
    0 0 30px rgba(59, 130, 246, 0.25);
}

/* GRID */
.tech-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: var(--space-6);
}

.tech-grid.single {
  grid-template-columns: repeat(2, 1fr);
}

/* ITEM */
.tech-item {
  padding: var(--space-4);
  border: 1px solid var(--border);
  border-radius: 12px;
  transition: 0.3s ease;
}

.tech-item:hover {
  border-color: var(--accent);
  transform: translateY(-4px);
}

.tech-grid h3 {
  margin-bottom: var(--space-3);
}

/* SECTION */
.approach-section {
  padding: var(--space-4) 0;
  display: flex;
  justify-content: center;
}

/* CONTAINER (fix your mobile issue too) */
.approach-container {
  width: 100%;
  max-width: 1200px;
  padding: 0 var(--space-4);
}

/* CARD */
.approach-card {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-6);
  
  /* Padding top aur bottom ko 2rem ya 1.5rem par set karein */
  padding: 1.5rem 3rem; 
  
  border-radius: 24px;
  background: var(--surface);
  border: 1px solid var(--border);
  
  /* Height auto rakhein taake extra space na banay */
  min-height: unset; 
  overflow: visible; 
}


/* LEFT */
.approach-left {
  max-width: 320px;
  display: flex;
  flex-direction: column;
  gap: 12px; /* Title, Desc aur Button ke darmiyan gap kam karein */
}

.approach-title {
  font-size: var(--text-2xl);
  font-weight: var(--bold);
  margin-bottom: 0; /* Extra margin hatayein */
}

.approach-desc {
  font-size: var(--text-sm);
  color: var(--text-secondary);
  line-height: 1.5;
  margin-bottom: 5px; /* Button se pehle ka gap kam kiya */
}

/* CENTER COUNTER */
.approach-center {
  position: absolute;
  left: 55%; /* Image ke thora kareeb lane ke liye */
  transform: translateX(-50%);
  z-index: 15;
}
.counter-box {
  background: rgba(255,255,255,0.03);
  backdrop-filter: blur(10px);
  border: 1px solid var(--border);
  padding: var(--space-4);
  border-radius: 16px;
  text-align: center;

  box-shadow: 0 10px 30px rgba(0,0,0,0.4);
}

.counter-box h3 {
  font-size: var(--text-2xl);
  color: var(--accent);
  font-weight: var(--bold);
}

.counter-box p {
  font-size: 10px;
  color: var(--text-muted);
  text-transform: uppercase;
}

/* RIGHT IMAGE */
.approach-right {
  position: absolute;
  right: 150px;
  top: 50%;
  transform: translateY(-50%);
}

.approach-right img {
  width: 340px; /* Size reference image ke mutabiq thora bara karein */
  height: auto;
  /* Rotate ko adjust karein jesa image mein hai */
  transform: rotate(-10deg); 
  display: block;
  filter: drop-shadow(0 20px 50px rgba(0,0,0,0.5)); /* Thora shadow depth ke liye */
}

.approach-right img:hover {
  transform: rotate(-5deg) scale(1.05);
}

.testimonials-section{
  padding: 6rem 2rem;
}

.testimonials-container{
  max-width: 1100px;
  margin: auto;
}
/* TITLE */
.testimonials-title{
  text-align:center;
  font-size: 3rem;
  font-weight: 900;
  margin-bottom: 3rem;
}

/* STATS */
.stats-box{
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 2rem;
  padding: 3rem;
  margin-bottom: 3rem;
}


.stats-grid{
  display:flex;
  justify-content:space-between;
  gap:2rem;
}

.stats-text{
  color: var(--text-secondary);
  max-width: 280px;
  font-size: 0.9rem;
  line-height: 1.6;
}

.stats-block{
  margin-top: 2rem;
}

.stats-block.right{
  text-align:right;
}

.stats-label{
  font-size: 10px;
  color: var(--text-muted);
  text-transform: uppercase;
  letter-spacing: 2px;
}

.stats-number{
  font-size: 3rem;
  font-weight: 900;
  color: var(--accent);
}

/* GRID */
.testimonial-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.5rem;
}

/* CARD STRUCTURE FIX (IMPORTANT) */
.testimonial-card{
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 1.5rem;
  padding: 2rem;
  display:flex;
  flex-direction:column;

  min-height: 280px;
}

/* FORCE EQUAL SPACING BEHAVIOR */
.highlites-testimonial-text{
  color: var(--text-secondary);
  font-size: 0.9rem;
  line-height: 1.6;

  flex: 1; /* pushes footer down */
}
.testimonial-text{
  color: var(--text-secondary);
  font-size: 0.9rem;
  line-height: 1.6;
  flex: 1; /* pushes footer down */
}

/* FOOTER ALWAYS SAME LINE */
.testimonial-footer{
  margin-top:auto;
  display:flex;
  align-items:flex-end;
}

/* NAME ALIGNMENT FIX */
.name-role{
  display:flex;
  flex-direction:column;
  gap: 4px;
}

.name{
  color:white;
  font-weight:800;
  font-size: 0.95rem;
  line-height:1;
}

.role{
  font-size: 10px;
  letter-spacing: 2px;
  text-transform: uppercase;
  color: var(--text-muted);
  line-height:1;
}

/* HIGHLIGHT (YOUR THEME) */
.highlight{
  background: linear-gradient(
    135deg,
    rgba(59, 130, 246, 0.15),
    rgba(34, 211, 238, 0.08)
  );
  border: 1px solid var(--secondary);
  box-shadow: 0 0 25px rgba(59, 130, 246, 0.25);
  transform: scale(1.05);
}


.highlight .role{
  color: rgba(255,255,255,0.7);
}
/* Responsive */
/* Desktop only */
@media (min-width: 769px) {
  .container {
    flex-direction: row-reverse; /* MAGIC */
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
    margin-right:10px;
  }
  .why-stats {
    grid-template-columns: repeat(2, 1fr);
    margin-top: -20px;
  }
  .case-grid{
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
    overflow: hidden; /* Mobile par wapis hide kar dein ya normal flow rakhein */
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
    position: static; /* Absolute khatam */
    transform: none;
    margin-top: 2rem;
  }
  .approach-right img {
    width: 280px;
    transform: none;
  }
  .testimonials-grid {
    grid-template-columns: repeat(2, 1fr);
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
    font-size: var(--text-3xl);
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
    padding: var(--space-7) 0; /* 48px */
  }
  .feature-title {
    white-space: normal;
  }

    .info-card {
    background: transparent;
    border: none;
    padding: 0;
    box-shadow: none;
  }
   /* remove corners */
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
  .feature-title {
  font-size: clamp(2.5rem, 12vw, 9rem);
}
  .cert-section {
    padding: var(--space-7) 0;
  }

  .logo-item {
     width: 200px; 
    padding: 0 var(--space-3);
  }

  .logo-item img {
  width: 130px; /* was 140px */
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
   section.relative {
    padding: 4rem 1.5rem;
  }

  h2 {
    font-size: 2.8rem !important;
    line-height: 1.1;
  }

  .group {
    padding-bottom: 2rem;
  }

  .group > div {
    gap: 1.5rem;
  }

  .group img {
    height: 180px;
    border-radius: 1.5rem;
  }

  .service-title {
    font-size: 2rem;
  }
   .why-stats {
    grid-template-columns: 1fr;
    margin-top: 0;
    padding:30px;
  }

  .why-title {
    font-size: 1.8rem;
  }

  .stat-box {
    justify-content: center;
    text-align: center;
  }
  .case-grid{
    grid-template-columns: 1fr;
  }

  .case-content{
    text-align: center;
  }
  .case-content .tags {
  justify-content: center;
}

.case-content .tags span {
  text-align: center;
}
  .tech-grid {
    grid-template-columns: 1fr;
  }
 .testimonial-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1rem;
  overflow: visible; /* important */
}

  .testimonial-card {
    min-width: 85%; /* 👈 only ONE visible */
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

  .group img {
    height: 160px;
  }
}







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
/* TEXT: right → left */
.animate-text {
  opacity: 0;
  transform: translateX(80px);
  animation: slideFromRight 1.2s cubic-bezier(0.16, 1, 0.3, 1) forwards;
  animation-delay: 0.5s;
}

/* LAPTOP: pop effect */
.animate-laptop {
  opacity: 0;
  transform: scale(0.8);
  animation: popIn 0.8s ease forwards;
  animation-delay: 0.6s;
}

/* CARDS: bottom → top */
.animate-cards {
  opacity: 0;
  transform: translateY(80px);
   animation: slideUp 1s cubic-bezier(0.16, 1, 0.3, 1) forwards;
  animation-delay: 1.5s;
}
</style>