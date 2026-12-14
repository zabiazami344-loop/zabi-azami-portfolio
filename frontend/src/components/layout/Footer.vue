<script setup>
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { ArrowUp, MessageCircle, Phone } from '@lucide/vue'
import { useSiteData } from '@/data/useSiteData'

const { profile } = useSiteData()
const year = new Date().getFullYear()

const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

const github = computed(() => profile.value.socials?.find((social) => social.icon === 'github')?.url || '#')
const linkedin = computed(() => profile.value.socials?.find((social) => social.icon === 'linkedin')?.url || '#')

const phoneHref = 'tel:+93786314450'
const whatsappHref = 'https://wa.me/93786314450'

const links = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Services', href: '#services' },
  { label: 'Contact', href: '#contact' },
]
</script>

<template>
  <footer class="site-footer">
    <div class="container-shell">
      <div class="footer-main">
        <div>
          <RouterLink to="/" class="footer-brand">
            <span class="brand-mark">ZA</span>
            <span class="brand-name">Zabiullah Azami</span>
          </RouterLink>
          <p class="footer-title">{{ profile.title }}</p>
          <p class="footer-tagline">{{ profile.tagline }}</p>
        </div>

        <div>
          <p class="footer-nav-label">Navigate</p>
          <nav class="footer-nav" aria-label="Footer navigation">
            <RouterLink
              v-for="link in links"
              :key="link.href"
              :to="{ path: '/', hash: link.href }"
            >
              {{ link.label }}
            </RouterLink>
          </nav>
        </div>

        <div>
          <p class="footer-nav-label">Connect</p>
          <div class="footer-actions">
            <a :href="github" class="social-btn" aria-label="GitHub" target="_blank" rel="noopener">
              <svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56v-2.17c-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.23-1.28-5.23-5.68 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.17 1.18a10.98 10.98 0 0 1 5.78 0c2.2-1.49 3.16-1.18 3.16-1.18.63 1.58.24 2.75.12 3.04.74.8 1.18 1.83 1.18 3.08 0 4.41-2.69 5.38-5.25 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z"/></svg>
            </a>
            <a :href="linkedin" class="social-btn" aria-label="LinkedIn" target="_blank" rel="noopener">
              <svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.41v1.56h.05c.47-.9 1.64-1.85 3.37-1.85 3.61 0 4.28 2.37 4.28 5.45v6.29ZM5.34 7.43a2.07 2.07 0 1 1 0-4.14 2.07 2.07 0 0 1 0 4.14ZM3.56 20.45h3.56V9H3.56v11.45Z"/></svg>
            </a>
            <a :href="phoneHref" class="social-btn" aria-label="Call +93 786 314450" title="Call +93 786 314450">
              <Phone :size="16" :stroke-width="1.7" />
            </a>
            <a
              :href="whatsappHref"
              class="social-btn"
              aria-label="Message +93 786 314450 on WhatsApp"
              title="Message +93 786 314450 on WhatsApp"
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle :size="16" :stroke-width="1.7" />
            </a>
            <button class="social-btn" @click="scrollTop" aria-label="Back to top" title="Back to top">
              <ArrowUp :size="16" :stroke-width="1.7" />
            </button>
          </div>
        </div>
      </div>

      <div class="footer-wordmark" aria-hidden="true">ZABIULLAH AZAMI</div>

      <div class="footer-bottom">
        <p>© {{ year }} {{ profile.name }}. All rights reserved.</p>
        <p class="footer-meta">Built with Vue 3, Tailwind CSS &amp; Vite.</p>
      </div>
    </div>
  </footer>
</template>
