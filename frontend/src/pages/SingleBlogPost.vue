<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import API from '../services/api'

const route = useRoute()

// -------------------------
// STATE
// -------------------------
const blog = ref(null)
const relatedBlogs = ref([])
const activeFaq = ref(null)

// -------------------------
// FETCH SINGLE BLOG
// -------------------------
const fetchBlog = async () => {
  try {
    const slug = route.params.slug
    const res = await API.get(`blogs/${slug}/`)

    blog.value = res.data

    // fetch related after blog loads
    fetchRelatedBlogs(res.data.category, res.data.slug)
  } catch (error) {
    console.error('API Error:', error)
  }
}

onMounted(() => {
  fetchBlog()
})

// -------------------------
// RELATED BLOGS (same category)
// -------------------------
const fetchRelatedBlogs = async (categoryId, currentSlug) => {
  try {
    const res = await API.get('blogs/')

    relatedBlogs.value = res.data
      .filter(
        (b) =>
          b.category === categoryId &&
          b.slug !== currentSlug
      )
      .sort(
        (a, b) =>
          new Date(b.created_at) - new Date(a.created_at)
      )
      .slice(0, 5)
  } catch (error) {
    console.error('Related API Error:', error)
  }
}

// -------------------------
// TOGGLE FAQ
// -------------------------
const toggleFaq = (i) => {
  activeFaq.value = activeFaq.value === i ? null : i
}

// -------------------------
// SCROLL TO SECTION
// -------------------------
const scrollTo = (id) => {
  const el = document.getElementById(id)
  if (el) el.scrollIntoView({ behavior: 'smooth' })
}

// -------------------------
// PROCESS BODY (ADD H1/H2/H3 IDS)
// -------------------------
const processedBody = computed(() => {
  if (!blog.value?.body) return ''

  const doc = new DOMParser().parseFromString(blog.value.body, 'text/html')

  doc.querySelectorAll('h1, h2, h3').forEach((el) => {
    const id = el.textContent
      .toLowerCase()
      .replace(/\s+/g, '-')
      .replace(/[^\w-]/g, '')

    el.setAttribute('id', id)
  })

  return doc.body.innerHTML
})

// -------------------------
// TABLE OF CONTENTS
// -------------------------
const toc = computed(() => {
  if (!blog.value?.body) return []

  const doc = new DOMParser().parseFromString(blog.value.body, 'text/html')

  return [...doc.querySelectorAll('h1, h2, h3')].map((el) => {
    const id = el.textContent
      .toLowerCase()
      .replace(/\s+/g, '-')
      .replace(/[^\w-]/g, '')

    return {
      id,
      text: el.textContent,
      level: el.tagName
    }
  })
})
</script>

<template>
  <div class="single-blog-page bg-[#050505] text-white min-h-screen font-sans">

    <!-- NOT FOUND -->
    <div v-if="!blog" class="text-center py-40 text-gray-500">
      Blog not found
    </div>

    <div v-else>

      <!-- HERO -->
      <section class="relative h-[55vh] md:h-[85vh]">
        <img :src="blog.featured_image" :alt="blog.title" class="w-full h-full object-cover brightness-50" />

        <div class="absolute bottom-[-60px] left-1/2 -translate-x-1/2 w-full px-4 flex justify-center">
          <div class="hero-banner p-6 md:p-10 rounded-3xl text-center max-w-3xl w-full">
            <h1 class="text-xl md:text-4xl font-bold leading-snug text-white">
              {{ blog.title }}
            </h1>

            <p class="text-xs md:text-sm mt-3 text-white/85">
              {{ blog.date }} • {{ blog.author }}
            </p>
          </div>
        </div>
      </section>

      <!-- CONTENT -->
      <main class="max-w-7xl mx-auto px-4 md:px-10 py-20">

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8">

          <!-- TOC -->
          <aside class="lg:col-span-2">
            <div class="panel-card p-4 rounded-2xl sticky top-28">

              <h4 class="toc-heading text-xs uppercase mb-4 font-bold tracking-wider">
                Content
              </h4>

              <ul class="space-y-3 text-sm text-gray-400">

                <li
                  v-for="item in toc"
                  :key="item.id"
                  @click="scrollTo(item.id)"
                  class="toc-item cursor-pointer transition"
                  :class="{
                    'font-bold text-white': item.level === 'H1',
                    'pl-2': item.level === 'H2',
                    'pl-4 text-xs': item.level === 'H3'
                  }"
                >
                  {{ item.text }}
                </li>

              </ul>

            </div>
          </aside>

          <!-- ARTICLE -->
          <article class="lg:col-span-7 space-y-10">

            <div
              class="panel-card p-5 md:p-8 rounded-2xl prose prose-invert max-w-none"
              v-html="processedBody"
            ></div>

            <!-- FAQ -->
            <div class="panel-card p-5 md:p-8 rounded-2xl">

              <h3 class="text-xl md:text-2xl font-bold mb-6">
                Frequently Asked Questions
              </h3>

              <div v-if="blog.faqs?.length" class="space-y-3">

                <div
                  v-for="(faq, i) in blog.faqs"
                  :key="i"
                  class="faq-item rounded-xl overflow-hidden"
                >

                  <button
                    type="button"
                    @click="toggleFaq(i)"
                    class="faq-trigger w-full flex justify-between items-center p-4 text-left transition"
                  >
                    <span class="pr-4">{{ faq.question }}</span>
                    <span class="faq-icon text-xl font-bold shrink-0">
                      {{ activeFaq === i ? '-' : '+' }}
                    </span>
                  </button>

                  <div v-show="activeFaq === i" class="p-4 text-gray-400 border-t border-[#8B5CF6]/20">
                    {{ faq.answer }}
                  </div>

                </div>

              </div>

              <div v-else class="text-gray-500 text-sm">
                No FAQs available
              </div>

            </div>

          </article>

          <!-- RELATED -->
          <aside class="lg:col-span-3">
            <div class="panel-card p-4 rounded-2xl">

              <h4 class="toc-heading text-xs uppercase mb-4 font-bold tracking-wider">
                Related Posts
              </h4>

              <div v-if="relatedBlogs.length" class="space-y-4">

                <router-link
                  v-for="item in relatedBlogs"
                  :key="item.id"
                  :to="`/singleblog/${item.slug}`"
                  class="related-item flex gap-3 items-center group"
                >

                  <img
                    :src="item.featured_image"
                    :alt="item.title"
                    class="w-14 h-14 rounded-lg object-cover shrink-0 border border-[#8B5CF6]/25"
                  />

                  <div>
                    <h5 class="related-title text-sm text-white transition">
                      {{ item.title }}
                    </h5>

                    <p class="text-xs text-gray-500 line-clamp-2">
                      {{ item.meta_description }}
                    </p>
                  </div>

                </router-link>

              </div>

              <p v-else class="text-gray-500 text-sm">
                No related posts found
              </p>

            </div>
          </aside>

        </div>

      </main>

    </div>

  </div>
</template>

<style scoped>
.single-blog-page {
  --brand-gradient: linear-gradient(135deg, #22D3EE 0%, #8B5CF6 100%);
  --brand-text-gradient: linear-gradient(135deg, #22D3EE 0%, #8B5CF6 100%);
  --brand-glow: 0 0 24px rgba(139, 92, 246, 0.45);
}

.hero-banner {
  background: var(--brand-gradient);
  box-shadow: var(--brand-glow);
  border: 1px solid rgba(139, 92, 246, 0.45);
}

.panel-card {
  background: #0a0a0a;
  border: 1px solid rgba(139, 92, 246, 0.24);
}

.toc-heading {
  background: var(--brand-text-gradient);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  -webkit-text-fill-color: transparent;
}

.toc-item:hover {
  color: #22D3EE;
}

.faq-item {
  border: 1px solid rgba(139, 92, 246, 0.24);
}

.faq-trigger:hover {
  background: linear-gradient(135deg, rgba(34, 211, 238, 0.1), rgba(139, 92, 246, 0.18));
}

.faq-icon {
  background: var(--brand-text-gradient);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  -webkit-text-fill-color: transparent;
}

.related-item:hover .related-title {
  color: #22D3EE;
}
</style>