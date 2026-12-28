<script setup>
import { computed, watch, onMounted, ref } from 'vue'
import { useRoute } from 'vue-router'
import { servicesData, techStackData } from '../data/servicesData'
import ContactForm from '../components/ContactForm.vue'
import AOS from 'aos'
import 'aos/dist/aos.css'

const route = useRoute()

// ------------------------
// 1. Safe page data lookup
// ------------------------
const pageData = computed(() => {
  const slug = route.params.slug
  if (!slug) return null
  return servicesData?.[slug] || null
})

// ------------------------
// 2. Tech stack handling
// ------------------------
const techKeys = computed(() => pageData.value?.techStackKeys ?? [])
const activeTech = ref(null)

// default first tab
watch(
  techKeys,
  (val) => {
    activeTech.value = val?.length ? val[0] : null
  },
  { immediate: true }
)

const currentStack = computed(() => {
  if (!activeTech.value) return null
  return techStackData?.[activeTech.value] ?? null
})

// ------------------------
// 3. Lifecycle
// ------------------------
onMounted(() => {
  window.scrollTo(0, 0)
  AOS.init({ duration: 800, once: true })
})

// route change scroll fix
watch(
  () => route.params.slug,
  () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
)
</script>

<template>
  <div v-if="pageData" class="service-detail-page min-h-screen bg-[var(--bg)] text-white font-sans overflow-x-hidden">

    <section class="min-h-[60vh] flex items-center justify-center pt-24 pb-12 relative overflow-hidden bg-transparent">
      <div class="absolute -top-32 -right-32 w-[500px] h-[500px] bg-[#8B5CF6] opacity-[0.14] blur-[110px] rounded-full z-0"></div>
      <div class="absolute top-[20%] left-[5%] w-[300px] h-[300px] bg-[#22D3EE] opacity-[0.12] blur-[100px] rounded-full z-0"></div>

      <div class="container relative z-10 text-center" data-aos="zoom-out">
        <h1 class="hero-title font-black mb-4 leading-tight uppercase tracking-tight">
          {{ pageData.title }}
        </h1>
        <p class="text-gray-400 max-w-xl mx-auto mb-8 text-base md:text-lg font-light leading-relaxed">
          {{ pageData.subtitle }}
        </p>
        <button type="button" class="btn-primary px-10 py-3 text-sm uppercase tracking-widest hover:scale-105 transition-all">
          Explore Projects
        </button>
      </div>
    </section>

    <section class="py-16 relative bg-transparent">
      <div class="container">
        <h2 class="text-2xl md:text-4xl font-bold mb-10 text-center lg:text-left">Delivery Roadmap</h2>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div v-for="(group, idx) in pageData.processGroups" :key="idx"
               class="roadmap-card bg-white/[0.03] backdrop-blur-sm border border-white/10 p-8 rounded-[1.5rem] transition-all" data-aos="fade-up">
            <div v-for="item in group.items" :key="item.title" class="mb-6 last:mb-0">
              <div class="flex items-center gap-3 mb-2">
                <div class="brand-dot w-2 h-2 rounded-full shrink-0"></div>
                <h3 class="text-lg font-bold">{{ item.title }}</h3>
              </div>
              <p class="text-gray-500 pl-5 text-xs leading-relaxed">{{ item.description }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section v-if="pageData.whatWeDo" class="py-20 px-4 md:px-0 bg-transparent overflow-visible">
      <div class="container bg-white/[0.02] border border-[#8B5CF6]/25 rounded-[2rem] p-8 lg:p-14 relative min-h-[340px] flex items-center overflow-visible">
        <div class="max-w-lg relative z-10 space-y-4" data-aos="fade-right">
          <h2 class="text-2xl md:text-4xl font-bold leading-tight">{{ pageData.whatWeDo?.title }}</h2>
          <p class="text-gray-400 text-base font-light max-w-md leading-snug">{{ pageData.whatWeDo?.description }}</p>
          <button type="button" class="btn-primary px-6 py-2.5 text-xs">Get Started</button>
        </div>

        <div class="absolute right-0 top-1/2 -translate-y-1/2 w-[56%] h-full hidden lg:flex items-center justify-center overflow-visible">
          <div class="ml-[-320px] xl:ml-[-360px] mt-24 z-20 bg-white/5 backdrop-blur-3xl border border-[#8B5CF6]/35 p-5 xl:p-6 rounded-2xl shadow-2xl text-center min-w-[185px] xl:min-w-[205px]" data-aos="fade-up">
            <h4 class="text-3xl xl:text-4xl font-bold text-white mb-1">{{ pageData.whatWeDo?.stats?.value }}</h4>
            <p class="stat-label text-[10px] uppercase tracking-widest font-bold">{{ pageData.whatWeDo?.stats?.label }}</p>
          </div>
          <img
            :src="pageData.whatWeDo?.image"
            class="w-[340px] xl:w-[380px] absolute -top-20 xl:-top-24 right-20 xl:right-28 z-10 drop-shadow-[0_15px_30px_rgba(139,92,246,0.28)]"
            data-aos="fade-left"
            alt="Mockup"
          />
        </div>
      </div>
    </section>

    <section v-if="pageData.specializations || pageData.specializedServices" class="py-16 px-6 lg:px-20 relative z-10 bg-transparent">
      <div class="max-w-6xl mx-auto space-y-8">
        <div v-for="(spec, index) in (pageData.specializations || pageData.specializedServices)" :key="index"
             :data-aos="index % 2 === 0 ? 'fade-right' : 'fade-left'"
             class="spec-card bg-white/[0.02] border border-white/10 rounded-[1.5rem] p-6 md:p-10 group transition-all duration-500">

          <div :class="['flex flex-col md:flex-row items-center gap-8', index % 2 !== 0 ? 'md:flex-row-reverse' : '']">
            <div class="flex-1 space-y-3">
              <h2 class="spec-title text-2xl md:text-3xl font-bold text-white leading-tight transition-colors">{{ spec.title }}</h2>
              <p class="text-gray-400 text-xs md:text-sm font-light leading-relaxed">{{ spec.description }}</p>
            </div>

            <div class="flex-1 w-full bg-white/[0.03] p-6 rounded-2xl border border-[#8B5CF6]/15">
              <ul class="space-y-4">
                <li v-for="(feature, fIndex) in spec.features" :key="fIndex" class="flex items-center gap-4 text-gray-400 group/item">
                  <div class="brand-dot w-2 h-2 rounded-full shrink-0"></div>
                  <span class="text-base font-light group-hover/item:text-white transition-colors">{{ feature }}</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section v-if="techKeys.length" class="py-16 relative bg-transparent">
      <div class="container">
        <h2 class="text-2xl md:text-4xl font-bold mb-10 text-center">Tech Arsenal</h2>
        <div class="grid lg:grid-cols-[240px_1fr] gap-8">
          <div class="flex flex-row lg:flex-col gap-2 overflow-x-auto lg:overflow-visible pb-2 lg:pb-0 scrollbar-hide">
            <button v-for="key in techKeys" :key="key" type="button" @click="activeTech = key"
              :class="['tech-tab whitespace-nowrap bg-white/[0.02] py-3 px-5 text-sm', activeTech === key ? 'active' : '']">
              {{ techStackData[key]?.label }}
            </button>
          </div>

          <div class="bg-white/[0.02] border border-[#8B5CF6]/25 rounded-[1.5rem] p-6 md:p-10 min-h-[250px]">
            <div v-if="activeTech === 'programming-languages'" class="grid md:grid-cols-2 gap-6">
              <div v-for="side in ['frontEnd', 'backEnd']" :key="side">
                <h4 class="side-label mb-4 font-bold uppercase tracking-widest text-[10px]">{{ side === 'frontEnd' ? 'Front End' : 'Back End' }}</h4>
                <div class="flex flex-wrap gap-2">
                  <span v-for="item in currentStack[side]" :key="item" class="badge text-xs py-2 px-4 bg-white/[0.04]">{{ item }}</span>
                </div>
              </div>
            </div>
            <div v-else class="grid grid-cols-2 md:grid-cols-4 gap-3">
              <div v-for="item in currentStack?.items" :key="item" class="badge justify-center text-center text-xs py-2 px-4 bg-white/[0.04]">
                {{ item }}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="py-16 bg-transparent">
      <div class="container">
        <h2 class="text-2xl md:text-4xl font-bold text-center mb-10">FAQ's</h2>
        <div class="max-w-4xl mx-auto grid md:grid-cols-2 gap-4">
          <div v-for="(faq, i) in pageData.faqs" :key="i" class="faq-card bg-white/[0.02] border border-white/10 rounded-xl p-6 transition-all">
            <h4 class="text-white font-bold mb-2 flex justify-between gap-3 text-sm md:text-base">
              <span>{{ faq.q }}</span>
              <span class="faq-arrow">↓</span>
            </h4>
            <p class="text-gray-500 text-xs leading-relaxed">{{ faq.a }}</p>
          </div>
        </div>
      </div>
    </section>
  </div>

  <div v-else class="min-h-screen flex items-center justify-center bg-[#050505]">
    <div class="brand-spinner w-10 h-10 rounded-full animate-spin"></div>
  </div>

  <ContactForm
    heading="Start Your Project"
    :servicesList="servicesData"
    formImage="/images/contact-form.jpg"
  />
</template>

<style scoped>
.service-detail-page {
  --brand-gradient: linear-gradient(135deg, #22D3EE 0%, #8B5CF6 100%);
  --brand-text-gradient: linear-gradient(135deg, #22D3EE 0%, #8B5CF6 100%);
  --brand-glow: 0 0 22px rgba(139, 92, 246, 0.45);
}

.hero-title {
  font-size: clamp(2.2rem, 7vw, 4.8rem);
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
  border: none;
  cursor: pointer;
  box-shadow: 0 8px 18px rgba(139, 92, 246, 0.25);
  transition: transform 0.25s ease, box-shadow 0.25s ease, filter 0.25s ease;
}

.btn-primary:hover {
  box-shadow: var(--brand-glow);
  filter: brightness(1.08);
}

.brand-dot {
  background: var(--brand-gradient);
  box-shadow: 0 0 10px rgba(139, 92, 246, 0.5);
}

.roadmap-card:hover,
.faq-card:hover {
  border-color: #8B5CF6;
  box-shadow: var(--brand-glow);
}

.spec-card:hover {
  border-color: rgba(139, 92, 246, 0.65);
  box-shadow: var(--brand-glow);
}

.spec-card:hover .spec-title,
.stat-label,
.side-label,
.faq-arrow {
  background: var(--brand-text-gradient);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  -webkit-text-fill-color: transparent;
}

.tech-tab {
  border-radius: 10px;
  border: 1px solid rgba(139, 92, 246, 0.22);
  color: #94A3B8;
  cursor: pointer;
  transition: 0.3s ease;
}

.tech-tab:hover {
  border-color: #22D3EE;
  color: #FFFFFF;
}

.tech-tab.active {
  background: var(--brand-gradient);
  color: #FFFFFF;
  border-color: transparent;
  box-shadow: var(--brand-glow);
}

.badge {
  border: 1px solid rgba(139, 92, 246, 0.28);
  border-radius: 8px;
  color: #E9D5FF;
  display: flex;
  align-items: center;
}

.brand-spinner {
  border: 4px solid rgba(139, 92, 246, 0.2);
  border-top-color: #22D3EE;
  border-right-color: #8B5CF6;
}

.scrollbar-hide::-webkit-scrollbar { display: none; }
</style>