<script setup>
import { ref, onMounted } from "vue";
import { useRouter } from "vue-router";
import API from "../services/api";

const blogs = ref([]);
const router = useRouter();

const openBlog = (slug) => {
  router.push(`/blog/${slug}`);
};

const fetchBlogs = async () => {
  try {
    const res = await API.get("blogs/");
    console.log("API Response:", res.data);
    blogs.value = res.data;
  } catch (error) {
    console.error("API Error:", error);
  }
};

onMounted(() => {
  fetchBlogs();
});
</script>

<template>
<div class="blog-page">

  <section class="min-h-[60vh] flex items-center justify-center pt-32 pb-16 relative overflow-hidden bg-transparent">

    <!-- GLOW EFFECTS -->
    <div
      class="absolute -top-32 -right-32 w-[500px] h-[500px] bg-[#8B5CF6] opacity-[0.14] blur-[110px] rounded-full z-0">
    </div>

    <div
      class="absolute top-[20%] left-[5%] w-[300px] h-[300px] bg-[#22D3EE] opacity-[0.12] blur-[100px] rounded-full z-0">
    </div>

    <!-- CONTENT -->
    <div class="container relative z-10 text-center" data-aos="zoom-out">

      <h1 class="hero-title font-black mb-6 leading-tight uppercase tracking-tight">
        Insights &amp; Stories
      </h1>

      <p class="text-gray-400 max-w-2xl mx-auto mb-10 text-base md:text-lg font-light tracking-wide">
        Explore TechHyves insights on software engineering, AI, design systems,
        digital transformation, growth strategies, and modern product development.
      </p>

      <a
        href="#blogs"
        class="btn-primary px-10 py-3.5 uppercase tracking-widest hover:scale-105 transition-all inline-block"
      >
        Explore Blogs
      </a>

    </div>

  </section>

  <!-- BLOG GRID -->
  <section id="blogs" class="blog-section">

    <div class="blog-grid">

      <div
        v-for="blog in blogs"
        :key="blog.slug"
        @click="openBlog(blog.slug)"
        class="cursor-pointer group blog-card"
      >

        <!-- IMAGE -->
        <div class="blog-image">
          <img :src="blog.featured_image" :alt="blog.title" />

          <div class="date-badge">
            <span>{{ new Date(blog.created_at).getDate() }}</span>
            <small>
              {{ new Date(blog.created_at).toLocaleString('default', { month: 'short' }) }}
            </small>
          </div>
        </div>

        <!-- CONTENT -->
        <div class="blog-content">

          <h3>{{ blog.title }}</h3>

          <p>{{ blog.meta_description }}</p>

          <button type="button" class="read-btn">
            Read More
          </button>

        </div>

      </div>

    </div>

  </section>

</div>
</template>

<style scoped>
/* PAGE BASE */
.blog-page {
  --brand-gradient: linear-gradient(135deg, #22D3EE 0%, #8B5CF6 100%);
  --brand-text-gradient: linear-gradient(135deg, #22D3EE 0%, #8B5CF6 100%);
  --brand-glow: 0 0 22px rgba(139, 92, 246, 0.45);
  background: var(--bg);
  min-height: 100vh;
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

/* SECTION */
.blog-section {
  padding: 60px 20px;
  display: flex;
  justify-content: center;
}

/* GRID */
.blog-grid {
  width: 100%;
  max-width: 1200px;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 30px;
}

/* CARD */
.blog-card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 18px;
  overflow: hidden;
  transition: transform 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease;
}

.blog-card:hover {
  transform: translateY(-8px);
  border-color: #8B5CF6;
  box-shadow: var(--brand-glow);
}

/* IMAGE */
.blog-image {
  position: relative;
  height: 200px;
  overflow: hidden;
}

.blog-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s ease;
}

.blog-card:hover img {
  transform: scale(1.1);
}

/* DATE BADGE */
.date-badge {
  position: absolute;
  bottom: 12px;
  right: 12px;
  background: var(--brand-gradient);
  color: #FFFFFF;
  padding: 10px 12px;
  border-radius: 12px;
  display: flex;
  flex-direction: column;
  align-items: center;
  font-weight: 700;
  box-shadow: 0 6px 16px rgba(15, 23, 42, 0.45);
}

.date-badge span {
  font-size: 16px;
  line-height: 1;
}

.date-badge small {
  font-size: 10px;
  text-transform: uppercase;
}

/* CONTENT */
.blog-content {
  padding: 20px;
}

.blog-content h3 {
  color: #FFFFFF;
  font-size: 18px;
  font-weight: 700;
  margin-bottom: 10px;
  line-height: 1.4;
}

.blog-content p {
  color: var(--text-secondary);
  font-size: 13px;
  line-height: 1.6;
}

/* BUTTON */
.read-btn {
  margin-top: 18px;
  background: transparent;
  border: 1px solid rgba(139, 92, 246, 0.65);
  color: #22D3EE;
  padding: 10px 14px;
  border-radius: 10px;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.3s ease, color 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease;
}

.read-btn:hover {
  background: var(--brand-gradient);
  border-color: transparent;
  color: #FFFFFF;
  box-shadow: var(--brand-glow);
}

/* RESPONSIVE */
@media (max-width: 1024px) {
  .blog-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 768px) {
  .blog-grid {
    grid-template-columns: 1fr;
  }

  .blog-hero {
    padding: 120px 16px 40px;
  }

  .blog-content h3 {
    font-size: 16px;
  }
}
</style>