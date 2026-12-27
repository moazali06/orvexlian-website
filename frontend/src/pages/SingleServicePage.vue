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
  <div v-if="pageData" class="min-h-screen bg-[var(--bg)] text-white font-sans overflow-x-hidden">
    
    <section class="min-h-[60vh] flex items-center justify-center pt-24 pb-12 relative overflow-hidden bg-transparent">
      <div class="absolute -top-32 -right-32 w-[500px] h-[500px] bg-[#22D3EE] opacity-[0.12] blur-[100px] rounded-full z-0"></div>
      
      <div class="container relative z-10 text-center" data-aos="zoom-out">
        <h1 class="hero-title text-white font-black mb-4 leading-tight uppercase tracking-tight">
          {{ pageData.title }}
        </h1>
        <p class="text-gray-400 max-w-xl mx-auto mb-8 text-base md:text-lg font-light leading-relaxed">
          {{ pageData.subtitle }}
        </p>
        <button class="btn-primary px-10 py-3 text-sm uppercase tracking-widest hover:scale-105 transition-all">
          Explore Projects
        </button>
      </div>
    </section>

    <section class="py-16 relative bg-transparent">
      <div class="container">
        <h2 class="text-2xl md:text-4xl font-bold mb-10 text-center lg:text-left">Delivery Roadmap</h2>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div v-for="(group, idx) in pageData.processGroups" :key="idx" 
               class="bg-white/[0.03] backdrop-blur-sm border border-white/10 p-8 rounded-[1.5rem] hover:border-[#22D3EE]/20 transition-all" data-aos="fade-up">
            <div v-for="item in group.items" :key="item.title" class="mb-6 last:mb-0">
              <div class="flex items-center gap-3 mb-2">
                <div class="w-1.5 h-1.5 bg-[#22D3EE] rounded-full shadow-[0_0_8px_#22D3EE]"></div>
                <h3 class="text-lg font-bold">{{ item.title }}</h3>
              </div>
              <p class="text-gray-500 pl-5 text-xs leading-relaxed">{{ item.description }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section v-if="pageData.whatWeDo" class="py-12 px-4 md:px-0 bg-transparent">
      <div class="container bg-white/[0.02] border border-white/10 rounded-[2rem] p-8 lg:p-14 relative min-h-[320px] flex items-center">
        <div class="max-w-xl relative z-10 space-y-4" data-aos="fade-right">
          <h2 class="text-2xl md:text-4xl font-bold leading-tight">{{ pageData.whatWeDo?.title }}</h2>
          <p class="text-gray-400 text-base font-light max-w-md leading-snug">{{ pageData.whatWeDo?.description }}</p>
          <button class="btn-primary px-6 py-2.5 text-xs">Get Started</button>
        </div>

        <div class="absolute right-0 top-1/2 -translate-y-1/2 w-1/2 h-full hidden lg:flex items-center justify-center">
          <div class="ml-[-200px] mt-16 z-20 bg-white/5 backdrop-blur-3xl border border-white/10 p-4 rounded-xl shadow-2xl text-center min-w-[150px]" data-aos="fade-up">
            <h4 class="text-2xl font-bold text-white mb-0.5">{{ pageData.whatWeDo?.stats?.value }}</h4>
            <p class="text-[#22D3EE] text-[9px] uppercase tracking-widest font-bold">{{ pageData.whatWeDo?.stats?.label }}</p>
          </div>
          <img :src="pageData.whatWeDo?.image" class="w-[260px] absolute -top-8 right-8 z-10 drop-shadow-[0_15px_30px_rgba(34,211,238,0.2)]" data-aos="fade-left" alt="Mockup" />
        </div>
      </div>
    </section>

    <section v-if="pageData.specializations || pageData.specializedServices" class="py-16 px-6 lg:px-20 relative z-10 bg-transparent">
      <div class="max-w-6xl mx-auto space-y-8">
        <div v-for="(spec, index) in (pageData.specializations || pageData.specializedServices)" :key="index" 
             :data-aos="index % 2 === 0 ? 'fade-right' : 'fade-left'"
             class="bg-white/[0.02] border border-white/10 rounded-[1.5rem] p-6 md:p-10 group hover:border-[#22D3EE]/40 transition-all duration-500">
          
          <div :class="['flex flex-col md:flex-row items-center gap-8', index % 2 !== 0 ? 'md:flex-row-reverse' : '']">
            <div class="flex-1 space-y-3">
              <h2 class="text-2xl md:text-3xl font-bold text-white leading-tight group-hover:text-[#22D3EE] transition-colors">{{ spec.title }}</h2>
              <p class="text-gray-400 text-xs md:text-sm font-light leading-relaxed">{{ spec.description }}</p>
            </div>
            
            <div class="flex-1 w-full bg-white/[0.03] p-6 rounded-2xl border border-white/5">
              <ul class="space-y-4">
                <li v-for="(feature, fIndex) in spec.features" :key="fIndex" class="flex items-center gap-4 text-gray-400 group/item">
                  <div class="w-2 h-2 bg-[#22D3EE] rounded-full shadow-[0_0_6px_#22D3EE]"></div>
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
            <button v-for="key in techKeys" :key="key" @click="activeTech = key"
              :class="['tech-tab whitespace-nowrap bg-white/[0.02] py-3 px-5 text-sm', activeTech === key ? 'active' : '']">
              {{ techStackData[key]?.label }}
            </button>
          </div>

          <div class="bg-white/[0.02] border border-white/10 rounded-[1.5rem] p-6 md:p-10 min-h-[250px]">
            <div v-if="activeTech === 'programming-languages'" class="grid md:grid-cols-2 gap-6">
              <div v-for="side in ['frontEnd', 'backEnd']" :key="side">
                <h4 class="text-[#22D3EE] mb-4 font-bold uppercase tracking-widest text-[10px]">{{ side === 'frontEnd' ? 'Front End' : 'Back End' }}</h4>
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
          <div v-for="(faq, i) in pageData.faqs" :key="i" class="bg-white/[0.02] border border-white/10 rounded-xl p-6 hover:border-[#22D3EE]/30 transition-all">
            <h4 class="text-white font-bold mb-2 flex justify-between gap-3 text-sm md:text-base">{{ faq.q }} <span class="text-[#22D3EE]">↓</span></h4>
            <p class="text-gray-500 text-xs leading-relaxed">{{ faq.a }}</p>
          </div>
        </div>
      </div>
    </section>
  </div>

  <div v-else class="min-h-screen flex items-center justify-center bg-[#050505]">
    <div class="w-10 h-10 border-4 border-[#22D3EE] border-t-transparent animate-spin rounded-full"></div>
  </div>
  <ContactForm
      heading="Start Your Project"
      :servicesList="servicesData"
      formImage="/images/contact-form.jpg"
    />
</template>

<style scoped>
.hero-title {
  font-size: clamp(2.2rem, 7vw, 4.8rem); /* Text size reduced */
  background: linear-gradient(180deg, #FFFFFF 30%, #64748B 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.btn-primary {
  background: linear-gradient(90deg, #22D3EE, #3B82F6);
  color: white;
  border-radius: 10px;
  font-weight: 700;
}

.tech-tab {
  border-radius: 10px;
  border: 1px solid rgba(255,255,255,0.08);
  color: #94A3B8;
  transition: 0.3s ease;
}

.tech-tab.active {
  background: linear-gradient(90deg, #22D3EE, #3B82F6);
  color: white;
  border-color: transparent;
}

.badge {
  border: 1px solid rgba(255,255,255,0.06);
  border-radius: 8px;
  color: #CBD5E1;
  display: flex;
  align-items: center;
}

.scrollbar-hide::-webkit-scrollbar { display: none; }
</style>