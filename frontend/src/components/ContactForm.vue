<script setup>
import { reactive, ref, onMounted } from 'vue'
import API from '../services/api'
import ContactFormImg from '../assets/img/Project.webp'

defineProps({
  heading: { type: String, default: 'Ready to Start Your Project?' },
  formImage: { type: String, default: '' }
})

const servicesList = ref([])
const popup = reactive({ show: false, success: false, message: '' })

onMounted(async () => {
  try {
    const res = await API.get('services/')
    servicesList.value = Array.isArray(res.data) ? res.data : res.data?.results || []
  } catch (error) {
    console.error('Failed to load services:', error)
  }
})

const formData = reactive({
  service: '',
  budget: '',
  customBudget: '',
  name: '',
  email: '',
  phone: '',
  source: '',
  details: ''
})

const showPopup = (success, message) => {
  popup.show = true
  popup.success = success
  popup.message = message
  setTimeout(() => { popup.show = false }, 4000)
}

const handleSubmit = async () => {
  try {
    const payload = {
      service: formData.service,
      budget: formData.budget === 'other' ? formData.customBudget : formData.budget,
      full_name: formData.name,
      email: formData.email,
      number: formData.phone,
      heard_about: formData.source,
      project_details: formData.details
    }
    const res = await API.post('contacts/', payload)
    console.log('SUCCESS:', res.data)
    showPopup(true, 'Your request has been submitted successfully!')
    Object.keys(formData).forEach(key => { formData[key] = '' })
  } catch (error) {
    console.error('SUBMIT ERROR:', error.response?.data || error)
    showPopup(false, 'Something went wrong. Please try again.')
  }
}
</script>

<template>
  <section class="form-section">
    <transition name="popup-fade">
      <div
        v-if="popup.show"
        role="status"
        aria-live="polite"
        :class="['popup-toast', popup.success ? 'popup-success' : 'popup-error']"
      >
        <span class="popup-icon">{{ popup.success ? '✅' : '❌' }}</span>
        <span class="popup-msg">{{ popup.message }}</span>
        <button type="button" class="popup-close" aria-label="Close notification" @click="popup.show = false">✕</button>
      </div>
    </transition>

    <div class="form-card">
      <div class="corner-t-l"></div>
      <div class="corner-t-r"></div>
      <div class="corner-b-l"></div>
      <div class="corner-b-r"></div>

      <div class="form-left">
        <h2 class="form-title">{{ heading }}</h2>
        <form @submit.prevent="handleSubmit" class="form-grid">
          <div class="field">
            <label for="contact-service">Service *</label>
            <select id="contact-service" v-model="formData.service" class="form-input" required>
              <option value="">Select Service</option>
              <option v-for="service in servicesList" :key="service.id" :value="service.id">
                {{ service.name }}
              </option>
            </select>
          </div>

          <div class="field">
            <label for="contact-budget">Budget *</label>
            <select id="contact-budget" v-model="formData.budget" class="form-input" required>
              <option value="">Select Budget</option>
              <option value="$5k - $15k">$5k - $15k</option>
              <option value="$15k+">$15k+</option>
              <option value="other">Other</option>
            </select>
          </div>

          <div v-if="formData.budget === 'other'" class="field">
            <label for="contact-custom-budget">Enter Your Budget *</label>
            <input
              id="contact-custom-budget"
              v-model="formData.customBudget"
              type="text"
              class="form-input"
              placeholder="e.g. $3k or negotiable"
              required
            />
          </div>

          <div class="grid-2">
            <div class="field">
              <label for="contact-name">Name *</label>
              <input id="contact-name" v-model="formData.name" type="text" class="form-input" required />
            </div>
            <div class="field">
              <label for="contact-email">Email *</label>
              <input id="contact-email" v-model="formData.email" type="email" class="form-input" required />
            </div>
          </div>

          <div class="grid-2">
            <div class="field">
              <label for="contact-phone">Phone *</label>
              <input
                id="contact-phone"
                v-model="formData.phone"
                type="tel"
                class="form-input"
                required
                pattern="(\+92|0)[0-9]{10}"
                placeholder="03001234567"
              />
            </div>
            <div class="field">
              <label for="contact-source">Source *</label>
              <select id="contact-source" v-model="formData.source" class="form-input" required>
                <option value="">Select</option>
                <option value="social">Social Media</option>
                <option value="referral">Referral</option>
              </select>
            </div>
          </div>

          <div class="field">
            <label for="contact-details">Project Details *</label>
            <textarea id="contact-details" v-model="formData.details" class="form-input textarea" required></textarea>
          </div>

          <button type="submit" class="btn-primary">Submit Request</button>
        </form>
      </div>

      <div class="form-right">
        <img
          :src="formImage || ContactFormImg"
          alt="Project consultation preview"
          width="420"
          height="540"
          loading="lazy"
          decoding="async"
        />
      </div>
    </div>
  </section>
</template>

<style scoped>
.popup-toast {
  position: fixed;
  top: 24px;
  right: 24px;
  z-index: 9999;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 14px 20px;
  border-radius: 12px;
  font-size: 14px;
  font-weight: 600;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
  min-width: 280px;
  max-width: 400px;
}

.popup-success {
  background: #052e16;
  border: 1px solid #16a34a;
  color: #4ade80;
}

.popup-error {
  background: #2d0a0a;
  border: 1px solid #dc2626;
  color: #f87171;
}

.popup-icon { font-size: 18px; }
.popup-msg { flex: 1; }
.popup-close {
  background: transparent;
  border: none;
  color: inherit;
  font-size: 16px;
  cursor: pointer;
  opacity: 0.7;
}
.popup-close:hover { opacity: 1; }

.popup-fade-enter-active,
.popup-fade-leave-active { transition: all 0.3s ease; }
.popup-fade-enter-from,
.popup-fade-leave-to { opacity: 0; transform: translateY(-12px); }

.btn-primary {
  background: linear-gradient(90deg, #6366F1, #2563EB, #8B5CF6);
  color: #FFFFFF;
  border-radius: 10px;
  font-weight: 700;
  padding: 10px 18px;
  cursor: pointer;
  border: none;
  transition: all 0.3s ease;
}
.btn-primary:hover {
  box-shadow: var(--glow-indigo, 0 0 20px rgba(99, 102, 241, 0.45));
  transform: translateY(-1px);
  filter: brightness(1.08);
}

.form-section { padding: var(--space-8) 1rem; display: flex; justify-content: center; }
.form-card {
  width: 100%;
  max-width: 1100px;
  display: flex;
  padding-left: var(--space-5);
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 24px;
  position: relative;
  overflow: hidden;
  align-items: stretch;
}
.form-left {
  flex: 1;
  display: flex;
  padding: var(--space-5) var(--space-5) var(--space-5) 0;
  flex-direction: column;
  gap: var(--space-4);
}
.form-title { font-size: var(--text-3xl); font-weight: var(--bold); color: var(--text-primary); }
.form-grid { display: flex; flex-direction: column; gap: var(--space-3); }
.grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: var(--space-3); }

.field label {
  font-size: 11px;
  text-transform: uppercase;
  color: #cbd5e1;
  letter-spacing: 1px;
  display: block;
  margin-bottom: 4px;
}

.form-input {
  width: 100%;
  padding: 10px 12px;
  border-radius: 10px;
  border: 1px solid var(--border);
  color: #fff;
  font-size: var(--text-xs);
  outline: none;
  transition: 0.25s ease;
  background: rgba(255, 255, 255, 0.05);
}
.form-input::placeholder { color: rgba(255, 255, 255, 0.5); }
.form-input option { background: #0f172a; color: #ffffff; }
.form-input:focus { border-color: var(--accent); box-shadow: 0 0 0 2px rgba(34, 211, 238, 0.15); }
.textarea { min-height: 90px; resize: none; }

.form-right { width: 35%; overflow: hidden; border-radius: 18px; }
.form-right img { width: 100%; height: 100%; object-fit: cover; display: block; }

@media (max-width: 768px) {
  .form-card { flex-direction: column; padding: var(--space-4); }
  .grid-2 { grid-template-columns: 1fr; }
  .form-right { display: none; }
  .form-left { width: 100%; padding: 0; }
  .form-grid { gap: var(--space-3); }
  .popup-toast { right: 12px; left: 12px; min-width: unset; }
}
</style>