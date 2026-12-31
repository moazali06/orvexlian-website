<script setup>
import { ref, onMounted, computed } from 'vue'
import API from '../services/api'
import AOS from 'aos'
import 'aos/dist/aos.css'

// props
const props = defineProps({
  isHomePage: Boolean
})

// -------------------------
// STATE
// -------------------------
const caseStudies = ref([])

// -------------------------
// FETCH FROM API
// -------------------------
const fetchCaseStudies = async () => {
  try {
    const res = await API.get('case-studies/')
    caseStudies.value = res.data
  } catch (error) {
    console.error('API Error:', error)
  }
}

// -------------------------
// FORMAT DATA
// -------------------------
const projects = computed(() =>
  caseStudies.value.map(item => ({
    title: item.title,
    desc: item.description,
    img: item.image,
    pdfUrl: item.pdf_url || item.pdf,
    tags: item.tags ? item.tags.split(',') : []
  }))
)

// -------------------------
// HOME PAGE LIMIT
// -------------------------
const displayedProjects = computed(() =>
  props.isHomePage ? projects.value.slice(0, 3) : projects.value
)

// -------------------------
// OPEN PDF
// -------------------------
const openPDF = (url) => {
  if (!url) return
  if (url.startsWith('http://') || url.startsWith('https://')) {
    window.open(url, '_blank', 'noopener,noreferrer')
  }
}

// -------------------------
// INIT
// -------------------------
onMounted(() => {
  fetchCaseStudies()
  AOS.init({ duration: 1000, once: true })
})
</script>

<template>
  <div class="case-studies-page bg-[var(--bg)] min-h-screen text-white font-sans overflow-x-hidden">

    <section class="min-h-[80vh] flex items-center justify-center pt-32 pb-16 relative overflow-hidden">

      <div class="absolute -top-32 -right-32 w-[600px] h-[600px] bg-[#8B5CF6] opacity-[0.16] blur-[120px] rounded-full z-0"></div>

      <div class="absolute top-[20%] right-[10%] w-[300px] h-[300px] bg-[#22D3EE] opacity-[0.12] blur-[100px] rounded-full z-0"></div>

      <div class="container relative z-10 text-center" data-aos="zoom-out">
        <h1 class="hero-title font-black mb-8 leading-tight">
          Case Studies
        </h1>
        <p class="text-[var(--text-secondary)] max-w-2xl mx-auto mb-10 text-lg md:text-xl font-light">
          Real projects. Real impact. See how ORVEXLIAN delivers scalable digital solutions across various industries.
        </p>
        <button type="button" class="btn-primary px-12 py-4 uppercase tracking-widest hover:scale-105 transition-all">
          Explore Projects
        </button>
      </div>
    </section>

    <section class="px-4 md:px-8 lg:px-12 pb-24 relative z-10">
      <div class="max-w-7xl mx-auto">
        <div class="case-grid">
          <div v-for="(project, index) in displayedProjects"
               :key="project.title"
               class="case-card group"
               data-aos="fade-up"
               :data-aos-delay="index * 100"
               @click="openPDF(project.pdfUrl)">

            <div class="case-img relative overflow-hidden">
              <img :src="project.img" :alt="project.title" class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
              <div class="absolute inset-0 bg-[#0B1020]/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <span class="story-badge font-bold tracking-widest uppercase text-xs px-4 py-2 rounded-full">View Full Story</span>
              </div>
            </div>

            <div class="case-content p-8">
              <h3 class="text-xl md:text-2xl font-bold mb-3 group-hover:text-[#22D3EE] transition-colors">{{ project.title }}</h3>
              <p class="text-[var(--text-secondary)] text-sm md:text-base mb-6 leading-relaxed line-clamp-2">
                {{ project.desc }}
              </p>

              <div class="tags flex flex-wrap gap-2 mb-8">
                <span v-for="tag in project.tags" :key="tag" class="tag-badge">
                  {{ tag }}
                </span>
              </div>

              <button type="button" class="view-btn-custom group/btn">
                <span>View Case Study</span>
                <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 transform group-hover/btn:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </button>
            </div>

          </div>
        </div>
      </div>
    </section>

  </div>
</template>

<style scoped>
.case-studies-page {
  --brand-gradient: linear-gradient(135deg, #22D3EE 0%, #8B5CF6 100%);
  --brand-text-gradient: linear-gradient(135deg, #22D3EE 0%, #8B5CF6 100%);
  --brand-glow: 0 0 22px rgba(139, 92, 246, 0.45);
}

/* Typography */
.hero-title {
  font-size: clamp(3rem, 10vw, 7.5rem);
  background: var(--brand-text-gradient);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  -webkit-text-fill-color: transparent;
}

/* Grid Layout */
.case-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
  gap: 2.5rem;
}

/* Card Styling */
.case-card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 24px;
  overflow: hidden;
  cursor: pointer;
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
}

.case-card:hover {
  transform: translateY(-12px);
  border-color: #8B5CF6;
  box-shadow: 0 20px 40px rgba(2, 6, 23, 0.45), var(--brand-glow);
}

.case-img {
  height: 260px;
  border-bottom: 1px solid var(--border);
}

.story-badge {
  background: var(--brand-gradient);
  color: #FFFFFF;
  box-shadow: var(--brand-glow);
}

/* Badges & Buttons */
.tag-badge {
  font-size: 10px;
  padding: 6px 12px;
  background: rgba(139, 92, 246, 0.08);
  border: 1px solid rgba(139, 92, 246, 0.35);
  border-radius: 99px;
  color: #E9D5FF;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.view-btn-custom {
  display: inline-flex;
  align-items: center;
  gap: 0.75rem;
  background: var(--brand-text-gradient);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  -webkit-text-fill-color: transparent;
  font-weight: 700;
  font-size: 0.875rem;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  transition: transform 0.25s ease, filter 0.25s ease;
}

.case-card:hover .view-btn-custom {
  filter: brightness(1.15);
}

.btn-primary {
  background: var(--brand-gradient);
  color: #FFFFFF;
  border: none;
  padding: 12px 24px;
  border-radius: 10px;
  font-weight: var(--semibold);
  cursor: pointer;
  box-shadow: 0 8px 18px rgba(139, 92, 246, 0.25);
  transition: transform 0.3s ease, box-shadow 0.3s ease, filter 0.3s ease;
}

.btn-primary:hover {
  box-shadow: var(--brand-glow);
  filter: brightness(1.08);
}

/* Responsive Fixes */
@media (max-width: 768px) {
  .case-grid {
    grid-template-columns: 1fr;
  }

  .case-img {
    height: 220px;
  }
}

/* Ensure Glow stays in corner */
section {
  overflow: clip;
}
</style>