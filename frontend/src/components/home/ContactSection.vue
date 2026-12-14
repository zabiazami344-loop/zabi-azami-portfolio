<script setup>
import { computed, ref } from 'vue'
import { Mail, MessageSquare, Send } from '@lucide/vue'
import { useSiteData } from '@/data/useSiteData'
import SectionHeading from '@/components/home/SectionHeading.vue'

const { profile } = useSiteData()

const form = ref({ first_name: '', last_name: '', email: '', subject: '', message: '' })
const errors = ref({})
const status = ref({ type: '', message: '' })

const github = computed(() => profile.value.socials?.find((social) => social.icon === 'github')?.url || '#')
const linkedin = computed(() => profile.value.socials?.find((social) => social.icon === 'linkedin')?.url || '#')

const validate = (values) => {
  const nextErrors = {}
  if (!values.first_name) nextErrors.first_name = 'First name is required.'
  else if (values.first_name.length > 60) nextErrors.first_name = 'First name must be 60 characters or fewer.'
  if (!values.last_name) nextErrors.last_name = 'Last name is required.'
  else if (values.last_name.length > 60) nextErrors.last_name = 'Last name must be 60 characters or fewer.'
  if (!values.email) nextErrors.email = 'Email is required.'
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) nextErrors.email = 'Please enter a valid email address.'
  else if (values.email.length > 150) nextErrors.email = 'Email must be 150 characters or fewer.'
  if (values.subject.length > 200) nextErrors.subject = 'Subject must be 200 characters or fewer.'
  if (!values.message) nextErrors.message = 'Message is required.'
  else if (values.message.length < 10) nextErrors.message = 'Message should be at least 10 characters.'
  else if (values.message.length > 5000) nextErrors.message = 'Message must be 5000 characters or fewer.'
  errors.value = nextErrors
  return Object.keys(nextErrors).length === 0
}

const submit = () => {
  status.value = { type: '', message: '' }

  const payload = {
    first_name: form.value.first_name.trim(),
    last_name: form.value.last_name.trim(),
    email: form.value.email.trim(),
    subject: form.value.subject.trim(),
    message: form.value.message.trim(),
  }

  if (!validate(payload)) return

  const recipient = profile.value.email.trim()
  if (!recipient) {
    status.value = {
      type: 'error',
      message: 'The contact email is not configured yet. Add it to the profile data to enable email drafts.',
    }
    return
  }

  const subject = payload.subject || `Portfolio inquiry from ${payload.first_name} ${payload.last_name}`
  const body = [
    `Name: ${payload.first_name} ${payload.last_name}`,
    `Email: ${payload.email}`,
    '',
    payload.message,
  ].join('\n')

  window.location.href = `mailto:${encodeURIComponent(recipient)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  status.value = {
    type: 'info',
    message: 'Your email app should open with the message ready to send. The message is sent only after you send it there.',
  }
}
</script>

<template>
  <section id="contact" class="section-pad site-section">
    <div class="container-shell contact-grid">
      <div>
        <SectionHeading
          index="05"
          label="Contact"
          description="Have an idea, project, or opportunity? Send a message and I'll get back to you as soon as possible."
        >
          Let's build something <em>great together</em>.
        </SectionHeading>

        <div class="contact-info reveal-on-scroll">
          <div class="contact-info-row">
            <span class="contact-info-icon">
              <Mail :size="19" :stroke-width="1.7" />
            </span>
            <div>
              <h3>Email</h3>
              <p>
                <a v-if="profile.email" :href="`mailto:${profile.email}`">{{ profile.email }}</a>
                <span v-else>Contact email will be added here.</span>
              </p>
            </div>
          </div>

          <div class="contact-info-row">
            <span class="contact-info-icon">
              <MessageSquare :size="19" :stroke-width="1.7" />
            </span>
            <div>
              <h3>Let's talk</h3>
              <p>Open to web, app, and AI-powered project discussions.</p>
            </div>
          </div>
        </div>

        <div class="contact-socials reveal-on-scroll" style="--reveal-delay: 100ms">
          <p>Find me on</p>
          <div class="social-row">
            <a
              :href="github"
              target="_blank"
              rel="noopener"
              class="social-btn"
              aria-label="GitHub"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56v-2.17c-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.23-1.28-5.23-5.68 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.17 1.18a10.98 10.98 0 0 1 5.78 0c2.2-1.49 3.16-1.18 3.16-1.18.63 1.58.24 2.75.12 3.04.74.8 1.18 1.83 1.18 3.08 0 4.41-2.69 5.38-5.25 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z"/></svg>
            </a>

            <a
              :href="linkedin"
              target="_blank"
              rel="noopener"
              class="social-btn"
              aria-label="LinkedIn"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.41v1.56h.05c.47-.9 1.64-1.85 3.37-1.85 3.61 0 4.28 2.37 4.28 5.45v6.29ZM5.34 7.43a2.07 2.07 0 1 1 0-4.14 2.07 2.07 0 0 1 0 4.14ZM3.56 20.45h3.56V9H3.56v11.45Z"/></svg>
            </a>
          </div>
        </div>
      </div>

      <div class="contact-form-card reveal-on-scroll" style="--reveal-delay: 80ms">
        <form @submit.prevent="submit" class="space-y-6" novalidate>
          <div class="grid sm:grid-cols-2 gap-5">
            <div>
              <label class="field-label" for="first-name">First name</label>
              <input
                id="first-name"
                v-model="form.first_name"
                type="text"
                maxlength="60"
                class="field-input"
                :class="{ error: errors.first_name }"
                placeholder="First name"
                autocomplete="given-name"
              />
              <p v-if="errors.first_name" class="field-error">
                {{ Array.isArray(errors.first_name) ? errors.first_name[0] : errors.first_name }}
              </p>
            </div>
            <div>
              <label class="field-label" for="last-name">Last name</label>
              <input
                id="last-name"
                v-model="form.last_name"
                type="text"
                maxlength="60"
                class="field-input"
                :class="{ error: errors.last_name }"
                placeholder="Last name"
                autocomplete="family-name"
              />
              <p v-if="errors.last_name" class="field-error">
                {{ Array.isArray(errors.last_name) ? errors.last_name[0] : errors.last_name }}
              </p>
            </div>
          </div>

          <div>
            <label class="field-label" for="email">Email</label>
            <input
              id="email"
              v-model="form.email"
              type="email"
              maxlength="150"
              class="field-input"
              :class="{ error: errors.email }"
              placeholder="your.email@example.com"
              autocomplete="email"
            />
            <p v-if="errors.email" class="field-error">
              {{ Array.isArray(errors.email) ? errors.email[0] : errors.email }}
            </p>
          </div>

          <div>
            <label class="field-label" for="subject">Subject</label>
            <input
              id="subject"
              v-model="form.subject"
              type="text"
              maxlength="200"
              class="field-input"
              :class="{ error: errors.subject }"
              placeholder="How can I help?"
            />
            <p v-if="errors.subject" class="field-error">
              {{ Array.isArray(errors.subject) ? errors.subject[0] : errors.subject }}
            </p>
          </div>

          <div>
            <label class="field-label" for="message">Message</label>
            <textarea
              id="message"
              v-model="form.message"
              rows="5"
              minlength="10"
              maxlength="5000"
              class="field-input"
              :class="{ error: errors.message }"
              placeholder="Tell me about your idea or project..."
            ></textarea>
            <p v-if="errors.message" class="field-error">
              {{ Array.isArray(errors.message) ? errors.message[0] : errors.message }}
            </p>
          </div>

          <div
            v-if="status.message"
            class="form-status"
            :class="{ 'is-error': status.type === 'error' }"
            role="status"
            aria-live="polite"
          >
            {{ status.message }}
          </div>

          <button type="submit" class="btn btn-primary w-full">
            <span>Prepare Email</span>
            <Send :size="16" />
          </button>
        </form>
      </div>
    </div>
  </section>
</template>
