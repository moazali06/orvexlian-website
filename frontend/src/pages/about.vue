<script setup>
import { ref, onMounted } from 'vue'
import Team from '../assets/img/TH-team.webp'
import Mission from '../assets/img/Mission.webp'
import Office from '../assets/img/Tech Hyves.webp'
import { aboutserviceData } from '../data/servicesData'
import API from '../services/api'

// Component Imports
import ContactForm from '../components/ContactForm.vue';
import { Swiper, SwiperSlide } from 'swiper/vue';
import { Autoplay, Navigation, Pagination } from 'swiper/modules';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

const modules = [Autoplay, Navigation, Pagination];

// WHY SECTION
const whyVisible = ref(false)
const whyRef = ref(null)

// SERVICES
const serviceRefs = ref([])

// STATS
const stats = ref([
  { target: 10, suffix: '+', label: 'YEARS OF', sub: 'EXPERIENCE', value: 0 },
  { target: 215, suffix: '+', label: 'SATISFIED', sub: 'CLIENTS', value: 0 },
  { target: 11, suffix: '+', label: 'CHOICE OF', sub: 'SERVICES', value: 0 },
  { target: 10, suffix: '+', label: 'PROFESSIONAL', sub: 'GUIDES', value: 0 }
])

// EXPERTS — now from API
const experts = ref([])

// COUNTER
const animateCounter = () => {
  stats.value.forEach((stat) => {
    let current = 0
    const step = Math.ceil(stat.target / 60)
    const timer = setInterval(() => {
      current += step
      if (current >= stat.target) {
        stat.value = stat.target
        clearInterval(timer)
      } else {
        stat.value = current
      }
    }, 16)
  })
}

// ANIMATION TYPE
const getAnimationClass = (index) => {
  const animations = ['from-left', 'from-right', 'from-bottom', 'from-top', 'scale-up']
  return animations[index % animations.length]
}

// OBSERVER + API
onMounted(async () => {
  // ✅ Fetch experts from API
  try {
    const res = await API.get('experts/')
    experts.value = res.data
  } catch (error) {
    console.error('Failed to load experts:', error)
  }

  // INTERSECTION OBSERVER
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      // WHY SECTION
      if (entry.target === whyRef.value && entry.isIntersecting) {
        whyVisible.value = true
        animateCounter()
      }
      // SERVICES (PER CARD)
      if (entry.isIntersecting && entry.target.classList.contains('service-card')) {
        entry.target.classList.add('show')
      }
    })
  }, { threshold: 0.25 })

  // observe WHY
  if (whyRef.value) observer.observe(whyRef.value)

  // observe EACH service card
  serviceRefs.value.forEach((el) => {
    if (el) observer.observe(el)
  })
})
</script>

<template>
  <div class="bg-[var(--bg)] min-h-screen text-white font-sans overflow-x-hidden">

    <!-- HERO -->
    <section class="min-h-[60vh] flex items-center justify-center pt-32 pb-16 relative overflow-hidden">

      <div class="absolute -top-32 -right-32 w-[500px] h-[500px] bg-[#22D3EE] opacity-[0.12] blur-[100px] rounded-full">
      </div>
      <div class="absolute top-[20%] left-[5%] w-[300px] h-[300px] bg-[#3B82F6] opacity-10 blur-[100px] rounded-full">
      </div>

      <div class="text-center relative z-10 container" data-aos="zoom-out">

        <h1 class="hero-title text-white font-black mb-6 leading-tight uppercase tracking-tight">
          ABout US
        </h1>

        <p class="text-gray-400 max-w-2xl mx-auto text-base md:text-lg">
          Tech Hyves is a software house based in Lahore, building scalable digital products through modern development, design, and marketing solutions.
        </p>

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
        <img :src=Team class="team-img" :class="whyVisible ? 'show' : ''" />
      </div>

      <!-- STATS -->
      <div class="why-stats">
        <div v-for="(stat, i) in stats" :key="i" class="stat-box hive-card-float"
          :style="{ transitionDelay: (300 + i * 150) + 'ms' }" :class="whyVisible ? 'show' : ''">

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
    <section class="story-section">

      <div class="story-container">

        <!-- TEXT -->
        <div class="story-content">
          <h2 class="story-title">Know Our Story</h2>

          <p class="story-text">
            Founded with a vision to build scalable digital products, we started as a small team and evolved into a
            full-stack software house delivering enterprise-grade solutions.
          </p>

          <p class="story-text">
            Our focus is simple: clean engineering, user-first design, and long-term product thinking. We don’t just
            build apps—we build systems that last.
          </p>

          <p class="story-text">
            Whether it's startups or enterprise clients, we bring the same discipline, speed, and attention to detail.
          </p>

          <button class="story-btn">Discover Now</button>
        </div>

        <!-- IMAGE -->
        <div class="story-image">
          <img :src="Office" alt="Team" />
        </div>

      </div>

    </section>
    <section class="services-section">

      <div class="services-container">

        <!-- HEADER -->
        <div class="services-header">
          <h2 class="services-title">
            Services We Offer
          </h2>

          <p class="services-desc">
            We design, build, and scale digital products with performance and user experience at the core.
          </p>
        </div>

        <!-- SERVICES LOOP -->
        <div class="space-y-10">

          <div v-for="(service, index) in aboutserviceData" :key="index" :ref="el => serviceRefs[index] = el"
            class="service-card" :class="getAnimationClass(index)">

            <!-- LEFT -->
            <div class="service-left">

              <h3 class="service-title">
                {{ service.title }}
              </h3>

              <p class="service-text">
                {{ service.desc }}
              </p>

            </div>

            <!-- DIVIDER -->
            <div class="service-divider"></div>

            <!-- RIGHT -->
            <div class="service-right">

              <ul class="service-list">

                <li v-for="(point, index) in service.points" :key="index" class="list-item">
                  <span class="dot"></span>
                  <div>
                    <p class="item-title">{{ point }}</p>
                  </div>
                </li>

              </ul>

            </div>

          </div>

        </div>

      </div>

    </section>

    <!-- MISSION SECTION -->
    <section class="mission-section">
      <div class="mission-container">

        <!-- LEFT CONTENT -->
        <div class="mission-content">
          <h2 class="mission-title">Our Mission</h2>
          <p class="mission-desc">
            At Tech Hyves, our mission is to empower businesses by bridging the gap between complex challenges and
            elegant digital solutions. We strive to set new benchmarks in engineering excellence, ensuring every product
            we build is scalable, intuitive, and high-performing.
          </p>
          <button class="btn-primary px-8 py-3 mt-4">Get Started</button>
        </div>

        <!-- RIGHT VISUALS -->
        <div class="mission-visual">
          <!-- Floating Stat Card -->
          <div class="mission-stat-card hive-card-float">
            <div class="corner-t-l"></div>
            <div class="corner-t-r"></div>
            <div class="corner-b-l"></div>
            <div class="corner-b-r"></div>
            <span class="stat-number">100%</span>
            <p class="stat-text uppercase tracking-widest">Client <br> Satisfaction</p>
          </div>

          <!-- Abstract Image/Illustration -->
          <img :src="Mission" alt="Mission Illustration" class="mission-img" />
        </div>

      </div>
    </section>
    <section class="experts-section">
      <div class="container mx-auto">
        <div class="text-center mb-16">
          <h2 class="experts-title">Meet Our Experts</h2>
          <p class="experts-desc">The brilliant minds driving innovation at Tech Hyves.</p>
        </div>

        <!-- SWIPER SLIDER -->
        <swiper :modules="modules" :slides-per-view="1" :space-between="30" :loop="true"
          :pagination="{ clickable: true }" :autoplay="{
            delay: 2500,
            disableOnInteraction: false,
            pauseOnMouseEnter: true
          }" :breakpoints="{
        '640': { slidesPerView: 2 },
        '1024': { slidesPerView: 3 },
        '1280': { slidesPerView: 4 }
      }" class="experts-swiper">
          <swiper-slide v-for="(expert, i) in experts" :key="i">
            <div class="expert-card hive-card-float">
              <div class="corner-t-l"></div>
              <div class="corner-t-r"></div>
              <div class="corner-b-l"></div>
              <div class="corner-b-r"></div>

              <div class="expert-img-container">
                <img :src="expert.image" :alt="expert.name" class="expert-img" />
              </div>

              <div class="expert-info">
                <h3 class="expert-name">{{ expert.name }}</h3>
                <p class="expert-role">{{ expert.job_title }}</p> <!-- ✅ was expert.role -->
                <div class="expert-socials">
                  <span class="social-dot"></span>
                  <span class="social-dot"></span>
                  <span class="social-dot"></span>
                </div>
              </div>
            </div>
          </swiper-slide>
        </swiper>
      </div>
    </section>
    <section id="contact">
      <ContactForm heading="Ready to Start Your Project?" :isCareerPage="false" :image="yourProjectImageVariable" />
    </section>
  </div>
</template>

<style scoped>
.hero-title {
  font-size: clamp(2.5rem, 8vw, 5.5rem);
  background: linear-gradient(180deg, #FFFFFF 30%, #64748B 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.btn-primary {
  background: linear-gradient(90deg, #22D3EE, #3B82F6);
  color: white;
  border-radius: 10px;
  font-weight: 700;
  box-shadow: 0 8px 15px rgba(34, 211, 238, 0.15);
  cursor: pointer;
  border: none;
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
  margin-top: var(--space-8);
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

.story-section {
  width: 100%;
  padding: 80px 20px;
  display: flex;
  justify-content: center;
}

.story-container {
  max-width: 1100px;
  width: 100%;
  display: flex;
  gap: 60px;
  align-items: center;
  background: rgba(255, 255, 255, 0.02);
  border: 1px solid rgba(255, 255, 255, 0.05);
  border-radius: 24px;
  padding: 50px;
  backdrop-filter: blur(10px);
}

/* TEXT SIDE */
.story-content {
  flex: 1;
}

.story-title {
  font-size: 36px;
  font-weight: 800;
  margin-bottom: 20px;
  color: white;
}

.story-text {
  color: #9ca3af;
  margin-bottom: 16px;
  line-height: 1.7;
  font-size: 15px;
}

/* BUTTON */
.story-btn {
  margin-top: 20px;
  padding: 12px 24px;
  background: linear-gradient(90deg, #22D3EE, #3B82F6);
  border: none;
  color: white;
  border-radius: 10px;
  font-weight: 600;
  cursor: pointer;
}

/* IMAGE */
.story-image {
  flex: 1;
}

.story-image img {
  width: 100%;
  border-radius: 20px;
  object-fit: cover;
  box-shadow: 0 0 40px rgba(34, 211, 238, 0.1);
}

.services-section {
  width: 100%;
  padding: 50px 20px;
  display: flex;
  justify-content: center;
}


.services-container {
  max-width: 1100px;
  width: 100%;
}

.services-header {
  text-align: center;
  margin-bottom: 30px;
}

.services-title {
  font-size: 42px;
  font-weight: 800;
  color: white;
}

.services-desc {
  color: #9ca3af;
  margin-top: 12px;
  max-width: 650px;
  margin-inline: auto;
}

/* CARD */
.service-card {
  display: flex;
  gap: 40px;
  align-items: stretch;
  /* 🔥 FIX */

  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.05);
  border-radius: 28px;
  padding: 40px;
  margin-bottom: 25px;

  opacity: 0;
  transform: translateY(60px);
  transition: all 0.7s ease;

}

.service-card.show {
  opacity: 1;
  transform: translate(0, 0) scale(1);
}

.service-card:hover {
  border-color: var(--accent);
  transform: translateY(-4px);
}

/* LEFT */
.from-left {
  transform: translateX(-80px);
}

.from-right {
  transform: translateX(80px);
}

.from-top {
  transform: translateY(-80px);
}

.from-bottom {
  transform: translateY(80px);
}

.scale-up {
  transform: scale(0.85);
}

.service-title {
  font-size: 26px;
  font-weight: 700;
  color: white;
}

.service-text {
  color: #9ca3af;
  margin-top: 10px;
  line-height: 1.6;
}


/* RIGHT */
.service-list {
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.service-left {
  flex: 1;
}

.service-right {
  flex: 1;
}

.service-divider {
  width: 1px;
  background: rgba(255, 255, 255, 0.08);
  align-self: stretch;
}

.list-item {
  display: flex;
  gap: 10px;
  align-items: flex-start;
}

.dot {
  width: 8px;
  height: 8px;
  background: var(--accent);
  border-radius: 50%;
  margin-top: 6px;
  box-shadow: 0 0 10px var(--accent);
}

.item-title {
  color: white;
  font-size: 15px;
  font-weight: 600;
}

.item-desc {
  color: #9ca3af;
  font-size: 13px;
  margin-top: 2px;
}

/* MISSION SECTION */
.mission-section {
  width: 100%;
  padding: 60px 20px;
  display: flex;
  justify-content: center;
}

.mission-container {
  max-width: 1100px;
  width: 100%;
  display: flex;
  gap: 40px;
  align-items: center;
  background: rgba(255, 255, 255, 0.02);
  border: 1px solid rgba(255, 255, 255, 0.05);
  border-radius: 40px;
  /* Matching the rounded look in your image */
  padding: 60px;
  position: relative;
  overflow: visible;
  backdrop-filter: blur(15px);
}

.mission-content {
  flex: 1.2;
  z-index: 2;
}

.mission-title {
  font-size: 42px;
  font-weight: 800;
  color: white;
  margin-bottom: 15px;
}

.mission-desc {
  color: #9ca3af;
  font-size: 16px;
  line-height: 1.6;
  margin-bottom: 25px;
  max-width: 450px;
}

/* VISUAL SIDE */
.mission-visual {
  flex: 0.8;
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
}

.mission-img {
  width: 100%;
  max-width: 350px;
  filter: drop-shadow(0 0 30px rgba(34, 211, 238, 0.2));
  transform: rotate(-5deg);
  transition: transform 0.5s ease;
}

.mission-container:hover .mission-img {
  transform: rotate(0deg) scale(1.05);
}

/* FLOATING STAT CARD */
.mission-stat-card {
  position: absolute;
  left: -20px;
  bottom: 20px;
  background: rgba(15, 23, 42, 0.8);
  padding: 20px 30px;
  border-radius: 16px;
  z-index: 10;
  text-align: center;
  border: 1px solid rgba(255, 255, 255, 0.1);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.4);
}

.experts-section {
  padding: 100px 20px;
  background: var(--bg);
}

.experts-swiper {
  padding: 40px 10px 60px 10px !important;
  /* Space for shadows and pagination */
}

.experts-title {
  font-size: 42px;
  font-weight: 800;
  color: white;
  margin-bottom: 10px;
}

.experts-desc {
  color: #9ca3af;
  max-width: 600px;
  margin: 0 auto;
}

/* SLIDER WRAPPER */
.experts-slider-wrapper {
  overflow-x: auto;
  padding: 40px 10px;
  scrollbar-width: none;
  /* Hide scrollbar for Firefox */
}

.experts-slider-wrapper::-webkit-scrollbar {
  display: none;
  /* Hide scrollbar for Chrome/Safari */
}

.experts-grid {
  display: flex;
  gap: 30px;
  width: max-content;
  /* Allows horizontal scrolling */
  margin: 0 auto;
}

/* EXPERT CARD (Enhanced) */
.expert-card {
  width: 100%;
  /* Swiper controls the width now */
  background: rgba(255, 255, 255, 0.02);
  border: 1px solid rgba(255, 255, 255, 0.05);
  border-radius: 24px;
  padding: 40px 20px;
  text-align: center;
  transition: all 0.5s ease;
  backdrop-filter: blur(10px);
  position: relative;
}

/* Hover Animation */
.expert-card:hover {
  border-color: #22D3EE;
  transform: translateY(-10px) scale(1.02);
  box-shadow: 0 20px 40px rgba(34, 211, 238, 0.1);
}

.expert-img-container {
  width: 130px;
  height: 130px;
  margin: 0 auto 25px;
  border-radius: 50%;
  padding: 4px;
  background: linear-gradient(135deg, #22D3EE, #3B82F6);
  position: relative;
}

.expert-img {
  width: 100%;
  height: 100%;
  border-radius: 50%;
  object-fit: cover;
  border: 4px solid #0f172a;
}

/* TEXT STYLING */
.expert-name {
  color: white;
  font-size: 20px;
  font-weight: 700;
  margin-bottom: 5px;
}

.expert-role {
  color: var(--accent);
  font-size: 14px;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 1px;
}

.expert-socials {
  display: flex;
  justify-content: center;
  gap: 8px;
  margin-top: 15px;
}

/* Neon dot animation */
.social-dot {
  width: 8px;
  height: 8px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 50%;
  transition: 0.3s ease;
}

.expert-card:hover .social-dot {
  background: #22D3EE;
  box-shadow: 0 0 10px #22D3EE;
}

/* Ensures pagination dots are visible above your dark background */
:deep(.swiper-pagination) {
  bottom: 0px !important;
}

:deep(.swiper-pagination-bullet) {
  background: #3B82F6;
  /* Tech Hyves Blue */
  opacity: 0.5;
}

:deep(.swiper-pagination-bullet-active) {
  background: #22D3EE !important;
  /* Tech Hyves Cyan */
  opacity: 1;
  width: 24px;
  border-radius: 5px;
}

@media (max-width: 1024px) {
  .why-section {
    margin-right: 10px;
  }

  .why-stats {
    grid-template-columns: repeat(2, 1fr);
    margin-top: -20px;
  }

  .service-card {
    flex-direction: column;
    text-align: center;
  }

  .service-divider {
    display: none;
  }

  .mission-container {
    flex-direction: column;
    text-align: center;
    padding: 40px 25px;
  }

  .mission-desc {
    margin-inline: auto;
  }

  .mission-stat-card {
    position: relative;
    left: 0;
    bottom: 0;
    margin-top: -40px;
    display: inline-block;
  }
}

@media (max-width: 768px) {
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

  .story-container {
    flex-direction: column;
    padding: 25px;
    gap: 30px;
  }

  .story-title {
    font-size: 26px;
    text-align: center;
  }

  .story-text {
    text-align: center;
  }

  .story-btn {
    display: block;
    margin: 20px auto 0;
  }

  .services-title {
    font-size: 28px;
  }

  .service-card {
    padding: 25px;
  }

  .mission-title {
    font-size: 32px;
  }

  .mission-container {
    border-radius: 24px;
  }

  .experts-grid {
    padding-left: 20px;
    padding-right: 20px;
  }

  .experts-title {
    font-size: 30px;
  }

  .expert-card {
    width: 250px;
  }
}
</style>
