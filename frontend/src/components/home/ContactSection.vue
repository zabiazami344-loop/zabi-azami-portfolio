<script setup>
import { ref, computed } from 'vue'
import { Send, Mail, MessageSquare } from '@lucide/vue'
import api from '@/services/api'
import { useSiteData } from '@/data/useSiteData'
const { profile } = useSiteData()

const form = ref({ first_name: '', last_name: '', email: '', subject: '', message: '' })
const errors = ref({})
const status = ref({ type: '', message: '' })
const loading = ref(false)
const github = computed(() => profile.value.socials?.find(s => s.icon === 'github')?.url || '#')
const linkedin = computed(() => profile.value.socials?.find(s => s.icon === 'linkedin')?.url || '#')

const validate = (values) => {
  const e = {}
  if (!values.first_name) e.first_name = 'First name is required.'
  else if (values.first_name.length > 60) e.first_name = 'First name must be 60 characters or fewer.'
  if (!values.last_name) e.last_name = 'Last name is required.'
  else if (values.last_name.length > 60) e.last_name = 'Last name must be 60 characters or fewer.'
  if (values.name.length > 120) e.last_name = 'The combined name must be 120 characters or fewer.'
  if (!values.email) e.email = 'Email is required.'
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) e.email = 'Please enter a valid email address.'
  else if (values.email.length > 150) e.email = 'Email must be 150 characters or fewer.'
  if (values.subject.length > 200) e.subject = 'Subject must be 200 characters or fewer.'
  if (!values.message) e.message = 'Message is required.'
  else if (values.message.length < 10) e.message = 'Message should be at least 10 characters.'
  else if (values.message.length > 5000) e.message = 'Message must be 5000 characters or fewer.'
  errors.value = e
  return Object.keys(e).length === 0
}

const submit = async () => {
  if (loading.value) return
  status.value = { type: '', message: '' }
  const payload = {
    first_name: form.value.first_name.trim(),
    last_name: form.value.last_name.trim(),
    name: `${form.value.first_name.trim()} ${form.value.last_name.trim()}`.trim(),
    email: form.value.email.trim(),
    subject: form.value.subject.trim(),
    message: form.value.message.trim(),
  }
  if (!validate(payload)) return
  loading.value = true
  try {
    await api.post('/contact', payload)
    status.value = { type: 'success', message: 'Your message has been sent successfully. Thank you for reaching out.' }
    form.value = { first_name: '', last_name: '', email: '', subject: '', message: '' }
    errors.value = {}
  } catch (err) {
    if (err.errors) errors.value = err.errors
    status.value = { type: 'error', message: err.message || 'Unable to send message right now. Please try again later.' }
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <section id="contact" class="section-pad site-section">
    <div class="container-shell">
      <div class="grid lg:grid-cols-2 gap-12 items-start">
        <div class="reveal-on-scroll">
          <p class="section-label">Contact</p>
          <h2 class="section-title">Let's build something <span class="text-violet-400">great together</span>.</h2>
          <p class="section-desc mb-10">Have an idea, project, or opportunity? Send a message and I'll get back to you as soon as possible.</p>

          <div class="space-y-5 mb-10">
            <div class="flex items-start gap-4">
              <div class="w-12 h-12 rounded-xl bg-violet-500/10 border border-violet-500/20 flex items-center justify-center text-violet-400 shrink-0">
                <Mail :size="20" />
              </div>
              <div>
                <p class="text-white font-medium mb-1">Email</p>
                <p class="text-zinc-400 text-sm">{{ profile.email || 'Contact email will be added here.' }}</p>
              </div>
            </div>
            <div class="flex items-start gap-4">
              <div class="w-12 h-12 rounded-xl bg-violet-500/10 border border-violet-500/20 flex items-center justify-center text-violet-400 shrink-0">
                <MessageSquare :size="20" />
              </div>
              <div>
                <p class="text-white font-medium mb-1">Let's talk</p>
                <p class="text-zinc-400 text-sm">Open to web, app, and AI-powered project discussions.</p>
              </div>
            </div>
          </div>

          <div>
            <p class="text-sm text-zinc-500 mb-4">Find me on</p>
            <div class="flex items-center gap-3">
              <a :href="github" target="_blank" rel="noopener" class="w-11 h-11 rounded-xl border border-white/10 flex items-center justify-center text-zinc-300 hover:text-white hover:border-violet-500/50 hover:bg-violet-500/10 transition-all" aria-label="GitHub">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56v-2.17c-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.23-1.28-5.23-5.68 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.17 1.18a10.98 10.98 0 0 1 5.78 0c2.2-1.49 3.16-1.18 3.16-1.18.63 1.58.24 2.75.12 3.04.74.8 1.18 1.83 1.18 3.08 0 4.41-2.69 5.38-5.25 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z"/></svg>
              </a>
              <a :href="linkedin" target="_blank" rel="noopener" class="w-11 h-11 rounded-xl border border-white/10 flex items-center justify-center text-zinc-300 hover:text-white hover:border-violet-500/50 hover:bg-violet-500/10 transition-all" aria-label="LinkedIn">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.41v1.56h.05c.47-.9 1.64-1.85 3.37-1.85 3.61 0 4.28 2.37 4.28 5.45v6.29ZM5.34 7.43a2.07 2.07 0 1 1 0-4.14 2.07 2.07 0 0 1 0 4.14ZM3.56 20.45h3.56V9H3.56v11.45Z"/></svg>
              </a>
            </div>
          </div>
        </div>

        <div class="card-surface p-7 sm:p-8 reveal-on-scroll">
          <form @submit.prevent="submit" class="space-y-5" novalidate>
            <div class="grid sm:grid-cols-2 gap-4">
              <div>
                <label class="field-label" for="first-name">First name</label>
                <input id="first-name" v-model="form.first_name" type="text" maxlength="60" class="field-input" :class="{ error: errors.first_name }" placeholder="First name" :disabled="loading" />
                <p v-if="errors.first_name" class="text-red-400 text-sm mt-2">{{ Array.isArray(errors.first_name) ? errors.first_name[0] : errors.first_name }}</p>
              </div>
              <div>
                <label class="field-label" for="last-name">Last name</label>
                <input id="last-name" v-model="form.last_name" type="text" maxlength="60" class="field-input" :class="{ error: errors.last_name }" placeholder="Last name" :disabled="loading" />
                <p v-if="errors.last_name" class="text-red-400 text-sm mt-2">{{ Array.isArray(errors.last_name) ? errors.last_name[0] : errors.last_name }}</p>
              </div>
            </div>
            <div>
              <label class="field-label" for="email">Email</label>
              <input id="email" v-model="form.email" type="email" maxlength="150" class="field-input" :class="{ error: errors.email }" placeholder="your.email@example.com" :disabled="loading" />
              <p v-if="errors.email" class="text-red-400 text-sm mt-2">{{ Array.isArray(errors.email) ? errors.email[0] : errors.email }}</p>
            </div>
            <div>
              <label class="field-label" for="subject">Subject</label>
              <input id="subject" v-model="form.subject" type="text" maxlength="200" class="field-input" :class="{ error: errors.subject }" placeholder="How can I help? (optional)" :disabled="loading" />
              <p v-if="errors.subject" class="text-red-400 text-sm mt-2">{{ Array.isArray(errors.subject) ? errors.subject[0] : errors.subject }}</p>
            </div>
            <div>
              <label class="field-label" for="message">Message</label>
              <textarea id="message" v-model="form.message" rows="5" minlength="10" maxlength="5000" class="field-input resize-y" :class="{ error: errors.message }" placeholder="Tell me about your idea or project..." :disabled="loading"></textarea>
              <p v-if="errors.message" class="text-red-400 text-sm mt-2">{{ Array.isArray(errors.message) ? errors.message[0] : errors.message }}</p>
            </div>

            <div v-if="status.message" :class="status.type === 'success' ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300' : 'bg-red-500/10 border-red-500/30 text-red-300'" class="border rounded-xl px-4 py-3 text-sm">
              {{ status.message }}
            </div>

            <button type="submit" class="btn-primary w-full justify-center !py-4 disabled:opacity-60 disabled:cursor-not-allowed" :disabled="loading">
              <span>{{ loading ? 'Sending...' : 'Send Message' }}</span>
              <Send v-if="!loading" :size="18" />
            </button>
          </form>
        </div>
      </div>
    </div>
  </section>
</template>
