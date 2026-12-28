<script setup>
import { ref, onMounted } from 'vue'
import CareerForm from '../components/CareerForm.vue'
import AOS from 'aos'
import 'aos/dist/aos.css'
import API from '../services/api'

// Popup State
const showModal = ref(false)
const selectedJobTitle = ref('')
const selectedJobId = ref(null)

// API DATA
const openPositions = ref([])

const showDetailsModal = ref(false)
const selectedJobDetails = ref(null)

const openDetailsModal = (job) => {
  selectedJobDetails.value = job
  showDetailsModal.value = true
}

// Fetch careers from backend
const fetchJobs = async () => {
  try {
    const res = await API.get('careers/')

    openPositions.value = res.data.map(job => ({
      id: job.id,
      title: job.title,
      location: job.location,
      experience: job.experience,
      shift_timing: job.shift_timing,
      job_type: job.job_type,
      job_description: job.job_description,
      tags: job.tags ? job.tags.split(',') : []
    }))
  } catch (err) {
    console.error('Jobs fetch error:', err)
  }
}

const onboardingSteps = [
  { title: "Apply", desc: "Submit your application with a compelling resume and portfolio for the desired role." },
  { title: "Screening", desc: "Our talent specialists meticulously examine your profile to recognize your potential." },
  { title: "Interview", desc: "Engage with our technical and acquisition teams to discuss your expertise and goals." },
  { title: "Onboarding", desc: "Experience a seamless transition into our dynamic culture with full team support." }
]

// open modal
const openApplyModal = (job) => {
  selectedJobTitle.value = job.title
  selectedJobId.value = job.id
  showModal.value = true
}

onMounted(() => {
  window.scrollTo(0, 0)
  AOS.init({ duration: 800, once: true })
  fetchJobs()
})
</script>

<template>
  <div class="careers-page bg-[var(--bg)] min-h-screen text-white font-sans overflow-x-hidden">

    <section class="min-h-[60vh] flex items-center justify-center pt-32 pb-16 relative overflow-hidden bg-transparent">
      <div
        class="absolute -top-32 -right-32 w-[500px] h-[500px] bg-[#8B5CF6] opacity-[0.14] blur-[110px] rounded-full z-0">
      </div>
      <div
        class="absolute top-[20%] left-[5%] w-[300px] h-[300px] bg-[#22D3EE] opacity-[0.12] blur-[100px] rounded-full z-0">
      </div>

      <div class="container relative z-10 text-center" data-aos="zoom-out">
        <h1 class="hero-title font-black mb-6 leading-tight uppercase tracking-tight">
          Careers
        </h1>
        <p class="text-gray-400 max-w-xl mx-auto mb-10 text-base md:text-lg font-light tracking-wide">
          Build the next generation of AI and software solutions with the TechHyves team.
        </p>
        <a href="#openings"
          class="btn-primary px-10 py-3.5 uppercase tracking-widest hover:scale-105 transition-all inline-block">
          View Openings
        </a>
      </div>
    </section>

    <section class="py-16 relative bg-transparent">
      <div class="container">
        <div class="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <h2 class="text-2xl md:text-4xl font-bold tracking-tight leading-tight max-w-xl">
            Explore Our Superior <br class="hidden md:block" /> Onboarding Journey
          </h2>
          <p class="text-gray-500 text-sm italic border-l border-[#8B5CF6] pl-4">
            Join Our Journey of Innovation <br> and Excellence.
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div v-for="(step, idx) in onboardingSteps" :key="idx"
            class="step-card bg-white/[0.02] border border-white/10 rounded-[1.5rem] p-8 transition-all flex gap-5 items-start"
            data-aos="fade-up" :data-aos-delay="idx * 100">

            <div class="step-dot w-3 h-3 rounded-full mt-2 shrink-0"></div>

            <div>
              <h3 class="text-xl font-bold mb-2">{{ step.title }}</h3>
              <p class="text-gray-500 text-xs leading-relaxed max-w-sm">{{ step.desc }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section id="openings" class="py-16 bg-transparent">
      <div class="container">
        <div class="flex items-center justify-between mb-10">
          <h2 class="text-2xl md:text-4xl font-bold">Open Positions</h2>
          <div class="h-[1px] flex-1 bg-white/10 mx-8 hidden md:block"></div>
        </div>

        <div class="space-y-4 max-w-6xl mx-auto">
          <div v-for="(job, index) in openPositions" :key="index"
            class="job-card bg-white/[0.02] border border-white/10 rounded-2xl p-6 md:p-8 flex flex-col md:flex-row justify-between items-start md:items-center group transition-all duration-300"
            data-aos="fade-up">

            <div class="space-y-3">
              <h3 class="job-title text-lg md:text-xl font-bold transition-colors">
                {{ job.title }}
              </h3>
              <p class="text-gray-500 text-xs flex items-center gap-2">
                {{ job.location }}
              </p>
              <div class="flex flex-wrap gap-3 text-[10px] text-gray-400">
                <span>{{ job.experience }}</span>
                <span>{{ job.shift_timing }}</span>
                <span>{{ job.job_type }}</span>
              </div>
              <div class="flex flex-wrap gap-2 pt-2">
                <span v-for="tag in job.tags" :key="tag" class="tag-badge">
                  {{ tag }}
                </span>
              </div>
            </div>

            <!-- BUTTONS GROUPED -->
            <div class="flex items-center gap-3 mt-6 md:mt-0">
              <button type="button" @click="openDetailsModal(job)"
                class="details-btn px-6 py-3 text-xs border border-white/20 rounded-lg transition">
                View Details
              </button>
              <button type="button" @click="openApplyModal(job)"
                class="btn-primary px-8 py-3 text-xs uppercase tracking-widest">
                Apply Now
              </button>
            </div>

          </div>

          <div v-if="openPositions.length === 0"
            class="text-center py-20 border border-dashed border-white/10 rounded-2xl">
            <p class="text-gray-500">No active positions at the moment. Check back soon!</p>
          </div>
        </div>

        <div class="flex items-center justify-center gap-2 mt-16 opacity-30">
          <span class="text-gray-500 text-[10px] uppercase tracking-widest">Powered by</span>
          <span class="text-white font-black italic text-sm">ORVEXLIAN</span>
        </div>
      </div>
    </section>

    <transition name="fade">
      <div v-if="showModal" class="modal-overlay">
        <CareerForm :selectedJob="selectedJobTitle" :careerId="selectedJobId" @close="showModal = false" />
      </div>
    </transition>

    <transition name="fade">
      <div v-if="showDetailsModal" class="modal-overlay">
        <div class="bg-[var(--surface)] border border-[#8B5CF6]/35 rounded-2xl p-8 max-w-2xl w-full relative shadow-2xl">

          <!-- CLOSE -->
          <button type="button" @click="showDetailsModal = false"
            class="absolute top-4 right-4 text-white hover:text-[#22D3EE] transition text-xl">
            ✕
          </button>

          <h2 class="text-2xl font-bold mb-4">
            {{ selectedJobDetails?.title }}
          </h2>

          <!-- LOCATION -->
          <p class="text-gray-400 mb-2">
            📍 {{ selectedJobDetails?.location }}
          </p>

          <!-- META -->
          <div class="flex flex-wrap gap-4 text-sm text-gray-400 mb-4">
            <span>Experience: {{ selectedJobDetails?.experience }}</span>
            <span>Shift: {{ selectedJobDetails?.shift_timing }}</span>
            <span>Type: {{ selectedJobDetails?.job_type }}</span>
          </div>

          <!-- TAGS -->
          <div class="flex flex-wrap gap-2 mb-4">
            <span v-for="tag in selectedJobDetails?.tags" :key="tag" class="tag-badge">
              {{ tag }}
            </span>
          </div>

          <!-- DESCRIPTION -->
          <div class="text-gray-300 text-sm leading-relaxed max-h-[300px] overflow-y-auto"
            v-html="selectedJobDetails?.job_description || 'No description available.'"></div>

        </div>
      </div>
    </transition>

    <div class="py-10"></div>
  </div>
</template>

<style scoped>
.careers-page {
  --brand-gradient: linear-gradient(135deg, #22D3EE 0%, #8B5CF6 100%);
  --brand-text-gradient: linear-gradient(135deg, #22D3EE 0%, #8B5CF6 100%);
  --brand-glow: 0 0 22px rgba(139, 92, 246, 0.45);
}

.hero-title {
  font-size: clamp(2.5rem, 8vw, 5.5rem);
  background: var(--brand-text-gradient);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  -webkit-text-fill-color: transparent;
}

.btn-primary {
  background: var(--brand-gradient);
  color: #FFFFFF;
  border-radius: 10px;
  font-weight: 700;
  box-shadow: 0 8px 18px rgba(139, 92, 246, 0.25);
  cursor: pointer;
  border: none;
  transition: transform 0.25s ease, box-shadow 0.25s ease, filter 0.25s ease;
}

.btn-primary:hover {
  box-shadow: var(--brand-glow);
  filter: brightness(1.08);
}

.step-dot {
  background: var(--brand-gradient);
  box-shadow: 0 0 12px rgba(139, 92, 246, 0.55);
}

.step-card:hover,
.job-card:hover {
  border-color: #8B5CF6;
  box-shadow: var(--brand-glow);
}

.job-card:hover .job-title {
  color: #22D3EE;
}

.details-btn {
  cursor: pointer;
}

.details-btn:hover {
  border-color: #22D3EE;
  color: #22D3EE;
}

.tag-badge {
  font-size: 9px;
  padding: 5px 12px;
  background: rgba(139, 92, 246, 0.08);
  border: 1px solid rgba(139, 92, 246, 0.35);
  border-radius: 99px;
  color: #E9D5FF;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1.5rem;
}

/* Modal Transition */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

.modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.75);
  backdrop-filter: blur(8px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 999;
  padding: 20px;
  overflow-y: auto;
}
</style>