<script setup>
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { ArrowUp, ArrowUpRight, Mail, MapPin, MessageCircle, Phone } from '@lucide/vue'
import { useSiteData } from '@/data/useSiteData'

/**
 * Footer.vue
 * Data-driven, accessible footer for the public site.
 * Edit the arrays below to update navigation, socials, and contact details.
 */
const props = defineProps({
  revealed: {
    type: Boolean,
    default: false,
  },
})

const { profile } = useSiteData()

const year = new Date().getFullYear()

// Primary footer navigation (smooth-scroll hash links on the home page).
const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Services', href: '#services' },
  { label: 'Contact', href: '#contact' },
]

const githubUrl = computed(() => profile.value.socials?.find((social) => social.icon === 'github')?.url || '#')
const linkedinUrl = computed(() => profile.value.socials?.find((social) => social.icon === 'linkedin')?.url || '#')
const emailAddress = computed(() => profile.value.email || 'hello@zabiullahazami.com')
const emailHref = computed(() => (profile.value.email ? `mailto:${profile.value.email}` : '#contact'))

// Icon-only actions: every item must include an ariaLabel.
const socialLinks = computed(() => [
  {
    label: 'GitHub',
    href: githubUrl.value,
    icon: 'github',
    external: true,
  },
  {
    label: 'LinkedIn',
    href: linkedinUrl.value,
    icon: 'linkedin',
    external: true,
  },
  { label: 'Call +93 786 314450', href: 'tel:+93786314450', icon: Phone, external: false },
  {
    label: 'Message on WhatsApp',
    href: 'https://wa.me/93786314450',
    icon: MessageCircle,
    external: true,
  },
])

const scrollTop = () => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' })
}

const handleNavClick = (event, href) => {
  // On the home page, smooth-scroll to the section instead of jumping.
  if (window.location.pathname !== '/') return

  const target = document.querySelector(href)
  if (!target) return

  event.preventDefault()
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const navOffset = 82
  const top = target.getBoundingClientRect().top + window.scrollY - navOffset
  window.scrollTo({ top: Math.max(top, 0), behavior: reduceMotion ? 'auto' : 'smooth' })
  window.history.replaceState(null, '', href)
}
</script>

<template>
  <footer
    :inert="!props.revealed"
    :class="[
      'site-footer border-t border-white/10 bg-[#080808] text-white',
      props.revealed ? 'site-footer--revealed' : '',
    ]"
    aria-labelledby="footer-brand-name"
  >
    <!-- Subtle top accent line (edit via-emerald-400/40 to change accent) -->
    <div
      class="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-400/40 to-transparent"
      aria-hidden="true"
    ></div>

    <div class="mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-10">
      <div
        :class="[
          'grid gap-12 py-16 sm:py-18 lg:grid-cols-12 lg:gap-8 lg:py-20',
          'transition-all duration-700 motion-reduce:transition-none',
          props.revealed ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0 motion-reduce:translate-y-0 motion-reduce:opacity-100',
        ]"
      >
        <!-- Brand / CTA -->
        <div class="lg:col-span-5">
          <RouterLink
            to="/"
            class="group inline-flex items-center gap-4 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 focus-visible:ring-offset-4 focus-visible:ring-offset-[#080808]"
            aria-label="Zabiullah Azami home"
          >
            <span
              class="grid h-[42px] w-[42px] place-items-center rounded-[2px] border border-white/25 bg-transparent font-mono text-[12px] font-semibold tracking-[0.04em] text-white transition-colors duration-300 group-hover:border-white group-hover:bg-white group-hover:text-black"
            >
              ZA
            </span>
            <span class="h-5 w-px bg-white/15" aria-hidden="true"></span>
            <span id="footer-brand-name" class="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-white/90">
              Zabiullah Azami
            </span>
          </RouterLink>

          <p class="mt-7 max-w-sm text-[15px] font-semibold leading-7 text-white/90">
            {{ profile.title }}
          </p>
          <p class="mt-2 max-w-sm text-sm leading-7 text-[#9a9a9a]">
            {{ profile.tagline }}
          </p>

          <div class="mt-8 max-w-sm border-l border-white/15 pl-5">
            <p class="font-mono text-[10px] uppercase tracking-[0.22em] text-[#8a8a8a]">
              Let’s work together
            </p>
            <p class="mt-3 text-sm leading-7 text-[#a8a8a8]">
              Have a project in mind? I’m available for web, app, and AI-powered work.
            </p>
            <a
              :href="emailHref"
              class="group mt-5 inline-flex min-h-11 items-center gap-2 rounded-full border border-emerald-400/45 px-5 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:border-emerald-300 hover:bg-emerald-400 hover:text-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 focus-visible:ring-offset-4 focus-visible:ring-offset-[#080808] motion-reduce:hover:translate-y-0"
              @click="emailHref === '#contact' ? handleNavClick($event, '#contact') : undefined"
            >
              <span>Get in touch</span>
              <ArrowUpRight
                :size="15"
                class="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transition-none"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>

        <!-- Navigation -->
        <div class="lg:col-span-3">
          <p class="font-mono text-[10px] uppercase tracking-[0.22em] text-[#8a8a8a]">
            Navigate
          </p>
          <nav aria-label="Footer navigation" class="mt-6">
            <ul class="grid grid-cols-2 gap-x-6 gap-y-3 sm:max-w-xs">
              <li v-for="link in navLinks" :key="link.href">
                <RouterLink
                  :to="{ path: '/', hash: link.href }"
                  class="group inline-flex items-center gap-2 py-1 text-sm text-[#a0a0a0] transition-colors duration-300 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 focus-visible:ring-offset-4 focus-visible:ring-offset-[#080808]"
                  @click="handleNavClick($event, link.href)"
                >
                  <span
                    class="h-px w-0 bg-emerald-400/80 transition-all duration-300 group-hover:w-3 motion-reduce:transition-none"
                    aria-hidden="true"
                  ></span>
                  <span class="transition-transform duration-300 group-hover:translate-x-0.5 motion-reduce:transition-none">
                    {{ link.label }}
                  </span>
                </RouterLink>
              </li>
            </ul>
          </nav>
        </div>

        <!-- Connect -->
        <div class="lg:col-span-4">
          <p class="font-mono text-[10px] uppercase tracking-[0.22em] text-[#8a8a8a]">
            Connect
          </p>

          <div class="mt-6 flex flex-wrap gap-3">
            <a
              v-for="social in socialLinks"
              :key="social.label"
              :href="social.href"
              :aria-label="social.label"
              :title="social.label"
              :target="social.external ? '_blank' : undefined"
              :rel="social.external ? 'noopener noreferrer' : undefined"
              class="group grid h-11 w-11 place-items-center rounded-full border border-white/15 bg-transparent text-[#d4d4d4] transition-all duration-300 hover:-translate-y-1 hover:border-white/60 hover:bg-white/[0.06] hover:text-white hover:shadow-[0_0_0_4px_rgba(255,255,255,0.04)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-4 focus-visible:ring-offset-[#080808] motion-reduce:hover:translate-y-0 motion-reduce:transition-none"
            >
              <!-- Inline SVGs for GitHub/LinkedIn (no extra icon package needed). -->
              <svg
                v-if="social.icon === 'github'"
                xmlns="http://www.w3.org/2000/svg"
                width="17"
                height="17"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56v-2.17c-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.23-1.28-5.23-5.68 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.17 1.18a10.98 10.98 0 0 1 5.78 0c2.2-1.49 3.16-1.18 3.16-1.18.63 1.58.24 2.75.12 3.04.74.8 1.18 1.83 1.18 3.08 0 4.41-2.69 5.38-5.25 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
              </svg>
              <svg
                v-else-if="social.icon === 'linkedin'"
                xmlns="http://www.w3.org/2000/svg"
                width="17"
                height="17"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.41v1.56h.05c.47-.9 1.64-1.85 3.37-1.85 3.61 0 4.28 2.37 4.28 5.45v6.29ZM5.34 7.43a2.07 2.07 0 1 1 0-4.14 2.07 2.07 0 0 1 0 4.14ZM3.56 20.45h3.56V9H3.56v11.45Z" />
              </svg>
              <component v-else :is="social.icon" :size="17" :stroke-width="1.7" aria-hidden="true" />
            </a>

            <button
              type="button"
              class="group grid h-11 w-11 place-items-center rounded-full border border-white/15 bg-transparent text-[#d4d4d4] transition-all duration-300 hover:-translate-y-1 hover:border-emerald-400/50 hover:bg-emerald-400/[0.06] hover:text-emerald-300 hover:shadow-[0_0_0_4px_rgba(52,211,153,0.08)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 focus-visible:ring-offset-4 focus-visible:ring-offset-[#080808] motion-reduce:hover:translate-y-0 motion-reduce:transition-none"
              aria-label="Back to top"
              title="Back to top"
              @click="scrollTop"
            >
              <ArrowUp
                :size="17"
                :stroke-width="1.7"
                class="transition-transform duration-300 group-hover:-translate-y-0.5 motion-reduce:transition-none"
                aria-hidden="true"
              />
            </button>
          </div>

          <dl class="mt-8 space-y-4 text-sm">
            <div class="flex items-start gap-3">
              <Mail :size="16" class="mt-0.5 shrink-0 text-[#8a8a8a]" aria-hidden="true" />
              <div>
                <dt class="sr-only">Email</dt>
                <dd>
                  <a
                    :href="`mailto:${emailAddress}`"
                    class="text-[#a8a8a8] underline decoration-white/20 underline-offset-4 transition-colors duration-300 hover:text-emerald-300 hover:decoration-emerald-400/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 focus-visible:ring-offset-4 focus-visible:ring-offset-[#080808]"
                  >
                    {{ emailAddress }}
                  </a>
                </dd>
              </div>
            </div>
            <div class="flex items-start gap-3">
              <MapPin :size="16" class="mt-0.5 shrink-0 text-[#8a8a8a]" aria-hidden="true" />
              <div>
                <dt class="sr-only">Location</dt>
                <dd class="text-[#a8a8a8]">Kabul, Afghanistan <span class="text-[#6f6f6f]">(Remote worldwide)</span></dd>
              </div>
            </div>
          </dl>
        </div>
      </div>
    </div>

    <!-- Full-width outlined watermark: SVG scales to container so the name is never clipped. -->
    <div
      :class="['footer-watermark pointer-events-none relative -mt-2 select-none pb-2 sm:pb-4', props.revealed ? 'footer-watermark--visible' : '']"
      aria-hidden="true"
    >
      <svg
        class="block h-auto w-full"
        viewBox="0 0 1200 140"
        preserveAspectRatio="xMinYMax meet"
        role="presentation"
        focusable="false"
      >
        <text
          x="0"
          y="112"
          textLength="1200"
          lengthAdjust="spacingAndGlyphs"
          class="footer-watermark-text"
        >
          ZABIULLAH AZAMI
        </text>
      </svg>
      <div class="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#080808] to-transparent"></div>
    </div>

    <div class="mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-10">
      <!-- Bottom bar -->
      <div class="flex flex-col items-start justify-between gap-3 border-t border-white/10 py-5 text-[12px] leading-6 text-[#8a8a8a] sm:flex-row sm:items-center">
        <p>© {{ year }} {{ profile.name }}. All rights reserved.</p>
      </div>
    </div>
  </footer>
</template>

<style scoped>
/*
  Text stroke is not a standard Tailwind utility.
  The SVG watermark uses full-width scaling so the name never clips.
*/
.footer-watermark-text {
  font-family: 'Manrope', ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, sans-serif;
  font-size: 132px;
  font-weight: 800;
  letter-spacing: 0.08em;
  fill: transparent;
  stroke: rgba(255, 255, 255, 0.11);
  stroke-width: 1;
  transition: letter-spacing 900ms cubic-bezier(0.22, 1, 0.36, 1);
}

.site-footer {
  position: fixed;
  inset-inline: 0;
  bottom: 0;
  z-index: 0;
  max-height: 100vh;
  max-height: 100dvh;
  overflow-x: hidden;
  overflow-y: auto;
  overscroll-behavior-y: contain;
}

.footer-watermark {
  opacity: 0;
  transform: translate3d(0, 3rem, 0) scale(0.98);
  transform-origin: center center;
  transition:
    opacity 900ms cubic-bezier(0.22, 1, 0.36, 1),
    transform 900ms cubic-bezier(0.22, 1, 0.36, 1);
}

.footer-watermark--visible {
  opacity: 1;
  transform: translate3d(0, 0, 0) scale(1);
}

.footer-watermark--visible .footer-watermark-text {
  letter-spacing: 0.01em;
}

@media (prefers-reduced-motion: reduce) {
  .footer-watermark,
  .footer-watermark-text {
    opacity: 1;
    transform: none;
    letter-spacing: 0.01em;
    transition: none;
  }
}

@media (min-width: 640px) {
  .footer-watermark-text {
    stroke: rgba(255, 255, 255, 0.13);
  }
}
</style>

