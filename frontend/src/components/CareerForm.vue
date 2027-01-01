<script setup>
import { ref, reactive, onMounted, watch } from 'vue'
import API from '../services/api'

const props = defineProps({
  selectedJob: String,
  careerId: Number
})

const emit = defineEmits(['close'])

const formData = ref({
  name: '',
  email: '',
  phone: '',
  position: '',
  linkedin: '',
  portfolio: '',
  coverLetter: '',
  resume: null
})

const isSubmitting = ref(false)
const popup = reactive({ show: false, success: false, message: '' })

const syncPosition = () => {
  if (props.selectedJob) {
    formData.value.position = props.selectedJob
  }
}

onMounted(syncPosition)
watch(() => props.selectedJob, syncPosition)

const handleFileUpload = (e) => {
  const file = e.target.files?.[0] || null
  formData.value.resume = file
}

const showPopup = (success, message) => {
  popup.show = true
  popup.success = success
  popup.message = message
  setTimeout(() => {
    popup.show = false
  }, 4500)
}

const extractErrorMessage = (data) => {
  if (!data) return 'Something went wrong. Please try again.'
  if (typeof data === 'string') return data
  if (data.detail) return String(data.detail)

  const parts = []
  for (const [field, value] of Object.entries(data)) {
    if (Array.isArray(value)) {
      parts.push(`${field}: ${value.join(', ')}`)
    } else if (value) {
      parts.push(`${field}: ${String(value)}`)
    }
  }
  return parts.length ? parts.join(' | ') : 'Please check your details and try again.'
}

const handleSubmit = async () => {
  if (isSubmitting.value) return

  if (!props.careerId) {
    showPopup(false, 'Missing job reference. Please close and reopen this form.')
    return
  }

  const name = formData.value.name.trim()
  const email = formData.value.email.trim()
  const phone = formData.value.phone.trim()
  const coverLetter = formData.value.coverLetter.trim()
  const linkedin = formData.value.linkedin.trim()
  const portfolio = formData.value.portfolio.trim()

  if (!name || !email || !phone) {
    showPopup(false, 'Please fill in Name, Email, and Phone.')
    return
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    showPopup(false, 'Please enter a valid email address.')
    return
  }

  if (!/^(\+92|0)[0-9]{10}$/.test(phone)) {
    showPopup(false, 'Phone must match 03001234567 or +923001234567.')
    return
  }

  if (!coverLetter) {
    showPopup(false, 'Please enter your cover letter.')
    return
  }

  if (!formData.value.resume) {
    showPopup(false, 'Please upload your CV/Resume before submitting.')
    return
  }

  isSubmitting.value = true
  try {
    const payload = new FormData()
    payload.append('career', String(props.careerId))
    payload.append('name', name)
    payload.append('email', email)
    payload.append('phone', phone)
    payload.append('position', formData.value.position || props.selectedJob || '')
    payload.append('cover_letter', coverLetter)
    payload.append('resume', formData.value.resume)

    if (linkedin) payload.append('linkedin', linkedin)
    if (portfolio) payload.append('portfolio', portfolio)

    const res = await API.post('applications/', payload)
    console.log('SUCCESS:', res.data)
    showPopup(true, 'Your application has been submitted successfully!')

    formData.value = {
      name: '',
      email: '',
      phone: '',
      position: props.selectedJob || '',
      linkedin: '',
      portfolio: '',
      coverLetter: '',
      resume: null
    }
  } catch (err) {
    console.error('ERROR:', err.response?.data || err)
    showPopup(false, extractErrorMessage(err.response?.data))
  } finally {
    isSubmitting.value = false
  }
}
</script>

<template>
  <section class="form-section">
    <!-- POPUP -->
    <transition name="popup-fade">
      <div v-if="popup.show" :class="['popup-toast', popup.success ? 'popup-success' : 'popup-error']">
        <span class="popup-icon">{{ popup.success ? '✅' : '❌' }}</span>
        <span class="popup-msg">{{ popup.message }}</span>
        <button type="button" class="popup-close" @click="popup.show = false">✕</button>
      </div>
    </transition>

    <div class="form-card">
      <!-- CLOSE -->
      <button type="button" class="close-btn" @click="emit('close')">✕</button>

      <!-- LEFT -->
      <div class="form-left">
        <h2 class="form-title">Apply for Position</h2>

        <form @submit.prevent="handleSubmit" class="form-grid" novalidate>
          <!-- POSITION -->
          <div class="field">
            <label>Position *</label>
            <input v-model="formData.position" class="form-input" readonly />
          </div>

          <!-- NAME / EMAIL -->
          <div class="grid-2">
            <div class="field">
              <label>Name *</label>
              <input v-model="formData.name" class="form-input" />
            </div>
            <div class="field">
              <label>Email *</label>
              <input v-model="formData.email" type="email" class="form-input" />
            </div>
          </div>

          <!-- PHONE -->
          <div class="field">
            <label>Phone *</label>
            <input
              v-model="formData.phone"
              type="tel"
              class="form-input"
              placeholder="03001234567"
            />
          </div>

          <!-- LINKS -->
          <div class="grid-2">
            <div class="field">
              <label>LinkedIn</label>
              <input v-model="formData.linkedin" class="form-input" placeholder="Optional" />
            </div>
            <div class="field">
              <label>Portfolio</label>
              <input v-model="formData.portfolio" class="form-input" placeholder="Optional" />
            </div>
          </div>

          <!-- COVER LETTER -->
          <div class="field">
            <label>Cover Letter *</label>
            <textarea v-model="formData.coverLetter" class="form-input textarea"></textarea>
          </div>

          <!-- RESUME -->
          <div class="field">
            <label>Resume * <span class="required-note">(PDF, DOC — required)</span></label>
            <div :class="['file-box', !formData.resume ? 'file-empty' : 'file-filled']">
              <input
                type="file"
                accept=".pdf,.doc,.docx"
                @change="handleFileUpload"
                class="file-input"
              />
              <span class="file-icon">📄</span>
              <span class="file-label">
                {{ formData.resume ? formData.resume.name : 'Click to upload your CV' }}
              </span>
              <span v-if="formData.resume" class="file-check">✓</span>
            </div>
          </div>

          <!-- BUTTON -->
          <button type="submit" class="form-btn" :disabled="isSubmitting">
            {{ isSubmitting ? 'Submitting...' : 'Submit Application' }}
          </button>
        </form>
      </div>

      <!-- RIGHT IMAGE -->
      <div class="form-right">
        <img src="../assets/img/Project.webp" alt="Application preview" />
      </div>
    </div>
  </section>
</template>

<style scoped>
/* POPUP */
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
  max-width: 420px;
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

/* FORM */
.form-section {
  padding: var(--space-8) 1rem;
  display: flex;
  justify-content: center;
}

.form-card {
  width: 100%;
  max-width: 1100px;
  max-height: 90vh;
  display: flex;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 24px;
  position: relative;
  overflow: hidden;
}

.form-left {
  flex: 1;
  padding: var(--space-5);
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
  max-height: 90vh;
  overflow-y: auto;
}

.form-title {
  font-size: var(--text-3xl);
  font-weight: var(--bold);
  color: #FFFFFF;
}

.form-grid {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
}

.grid-2 {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--space-3);
}

.field label {
  font-size: 11px;
  text-transform: uppercase;
  color: var(--text-muted);
  margin-bottom: 4px;
  display: block;
}

.required-note {
  font-size: 10px;
  color: #f87171;
  text-transform: none;
  letter-spacing: 0;
}

.form-input {
  width: 100%;
  padding: 10px;
  border-radius: 10px;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid var(--border);
  color: #FFFFFF;
  outline: none;
  transition: border-color 0.25s ease, box-shadow 0.25s ease;
}

.form-input:focus {
  border-color: #6366F1;
  box-shadow: 0 0 0 2px rgba(99, 102, 241, 0.25);
}

.form-input::placeholder {
  color: rgba(255, 255, 255, 0.4);
}

.textarea { min-height: 100px; }

/* FILE BOX */
.file-box {
  position: relative;
  padding: 12px 14px;
  border: 1px dashed var(--border);
  border-radius: 10px;
  display: flex;
  align-items: center;
  gap: 10px;
  cursor: pointer;
  transition: 0.25s ease;
}

.file-empty {
  border-color: rgba(248, 113, 113, 0.5);
  background: rgba(248, 113, 113, 0.04);
}

.file-filled {
  border-color: #16a34a;
  background: rgba(22, 163, 74, 0.06);
}

.file-input {
  position: absolute;
  inset: 0;
  opacity: 0;
  cursor: pointer;
}

.file-icon { font-size: 18px; }

.file-label {
  flex: 1;
  font-size: 13px;
  color: rgba(255, 255, 255, 0.6);
}

.file-filled .file-label {
  color: #4ade80;
}

.file-check {
  color: #4ade80;
  font-weight: bold;
}

.form-btn {
  background: linear-gradient(135deg, #6366F1 0%, #2563EB 100%);
  padding: 12px 24px;
  border-radius: 10px;
  color: #FFFFFF;
  font-weight: 700;
  cursor: pointer;
  border: 1px solid rgba(255, 255, 255, 0.14);
  box-shadow: 0 6px 18px rgba(37, 99, 235, 0.28);
  transition: transform 0.25s ease, box-shadow 0.25s ease, background 0.25s ease;
}

.form-btn:hover:not(:disabled) {
  background: linear-gradient(135deg, #8B5CF6 0%, #2563EB 100%);
  box-shadow: 0 0 20px rgba(99, 102, 241, 0.45);
  transform: translateY(-1px);
}

.form-btn:disabled {
  opacity: 0.65;
  cursor: not-allowed;
}

.form-right {
  width: 35%;
}

.form-right img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.close-btn {
  position: absolute;
  top: 15px;
  right: 15px;
  background: transparent;
  border: none;
  color: #FFFFFF;
  font-size: 18px;
  cursor: pointer;
  z-index: 10;
  transition: color 0.2s ease;
}

.close-btn:hover {
  color: #22D3EE;
}

@media (max-width: 768px) {
  .form-right { display: none; }
  .grid-2 { grid-template-columns: 1fr; }
  .popup-toast { right: 12px; left: 12px; min-width: unset; }
}
</style>