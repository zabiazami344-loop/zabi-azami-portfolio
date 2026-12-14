<script setup>
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { ArrowRight, ChevronDown, Mail } from '@lucide/vue'
import { useSiteData } from '@/data/useSiteData'

const { profile } = useSiteData()
const typedCode = ref('')
let typingTimer

const code = [
  'const developer = {',
  "  name: 'Zabiullah Azami',",
  "  role: 'Full-Stack Developer',",
  "  focus: ['Web', 'Apps', 'AI'],",
  "  mindset: 'Build with purpose',",
  '}',
  '',
  'function buildIdea(idea) {',
  '  return `Digital Reality: ${idea}`',
  '}',
].join('\n')

const highlightedCode = computed(() => {
  const escaped = typedCode.value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')

  return escaped.replace(
    /(['"][^'"\n]*['"]|`[^`]*`)|\b(const|function|return)\b|\b(developer|buildIdea)\b|\b(name|role|focus|mindset)\b|\bidea\b/g,
    (token, stringToken, keywordToken, functionToken, propertyToken) => {
      if (stringToken) return `<span class="token-string">${token}</span>`
      if (keywordToken) return `<span class="token-keyword">${token}</span>`
      if (functionToken) return `<span class="token-name">${token}</span>`
      if (propertyToken) return `<span class="token-property">${token}</span>`
      return `<span class="token-parameter">${token}</span>`
    },
  )
})

const scrollTo = (id) => {
  document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' })
}

onMounted(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    typedCode.value = code
    return
  }

  let position = 0
  const typeNextCharacter = () => {
    position += 1
    typedCode.value = code.slice(0, position)
    if (position < code.length) typingTimer = window.setTimeout(typeNextCharacter, 24)
  }

  typingTimer = window.setTimeout(typeNextCharacter, 400)
})

onUnmounted(() => window.clearTimeout(typingTimer))
</script>

<template>
  <section id="home" class="hero-section">
    <div class="container-shell hero-content">
      <div class="hero-grid">
        <div class="hero-copy">
          <p class="hero-kicker">
            <span class="status-dot" aria-hidden="true"></span>
            Available for select projects
          </p>

          <h1 class="hero-title">
            <span>Zabiullah</span>
            <span class="hero-title-accent">Azami</span>
          </h1>

          <p class="hero-subtitle">{{ profile.title }}</p>
          <p class="hero-description">{{ profile.intro }}</p>

          <div class="hero-actions">
            <button class="btn btn-primary" @click="scrollTo('#projects')">
              Explore My Work
              <ArrowRight :size="17" />
            </button>
            <button class="btn btn-outline" @click="scrollTo('#contact')">
              <Mail :size="16" />
              Contact Me
            </button>
          </div>
        </div>

        <div class="hero-stage">
          <div class="orbital-art" aria-hidden="true">
            <div class="orb-sphere">
              <span class="orb-ring orb-ring-1"></span>
              <span class="orb-ring orb-ring-2"></span>
              <span class="orb-ring orb-ring-3"></span>
              <span class="orb-satellite"></span>
            </div>
          </div>

          <span class="stage-caption" aria-hidden="true">Design / Engineering — 001</span>

          <article class="code-window hero-editor" aria-label="Animated JavaScript code editor">
            <div class="code-window-header">
              <div class="window-controls" aria-hidden="true">
                <span class="dot"></span>
                <span class="dot"></span>
                <span class="dot"></span>
              </div>
              <span class="code-filename">portfolio.js</span>
              <span class="code-language">JavaScript</span>
            </div>

            <div class="code-window-body">
              <div class="line-numbers" aria-hidden="true">
                <span v-for="line in 10" :key="line">{{ line }}</span>
              </div>
              <pre><code v-html="highlightedCode"></code><span class="code-caret" aria-hidden="true"></span></pre>
            </div>

            <div class="code-window-footer">
              <div class="tech-badges">
                <span>Vue 3</span>
                <span>Tailwind CSS</span>
                <span>Vite</span>
              </div>
              <span class="availability"><i aria-hidden="true"></i> Available for projects</span>
            </div>
          </article>
        </div>
      </div>

      <div class="hero-bottom">
        <div class="hero-specialties">
          <div>
            <span class="specialty-mark">01</span>
            <div>
              <strong>Web</strong>
              <small>Modern websites</small>
            </div>
          </div>
          <div>
            <span class="specialty-mark">02</span>
            <div>
              <strong>Apps</strong>
              <small>Web &amp; mobile</small>
            </div>
          </div>
          <div>
            <span class="specialty-mark">03</span>
            <div>
              <strong>AI</strong>
              <small>Intelligent features</small>
            </div>
          </div>
        </div>

        <button class="btn-scroll" @click="scrollTo('#about')" aria-label="Scroll to explore the about section">
          <span>Scroll to explore</span>
          <ChevronDown :size="14" />
        </button>
      </div>
    </div>
  </section>
</template>
