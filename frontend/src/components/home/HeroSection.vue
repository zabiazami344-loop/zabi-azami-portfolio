<script setup>
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { ArrowRight, ChevronDown, Mail } from '@lucide/vue'
import { useSiteData } from '@/data/useSiteData'

const { profile } = useSiteData()
const typedCode = ref('')
let typingTimer

const code = [
  'const developer = {',
  "  name: 'Zabi Azami',",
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
    <div class="hero-glow hero-glow-one"></div>
    <div class="hero-glow hero-glow-two"></div>

    <div class="container-shell hero-content">
      <div class="hero-grid">
        <div class="hero-copy">
          <p class="hero-kicker"><span></span> Full-Stack Developer</p>
          <h1 class="hero-title">
            <span>Zabi</span>
            <span class="hero-title-accent">Azami</span>
          </h1>
          <p class="hero-subtitle">{{ profile.title }}</p>
          <p class="hero-description">{{ profile.intro }}</p>

          <div class="hero-actions">
            <button class="btn-primary" @click="scrollTo('#projects')">
              Explore My Work <ArrowRight :size="18" />
            </button>
            <button class="btn-secondary" @click="scrollTo('#contact')">
              <Mail :size="17" /> Contact Me
            </button>
          </div>
        </div>

        <div class="hero-editor-wrap">
          <div class="editor-glow"></div>
          <article class="code-window" aria-label="Animated JavaScript code editor">
            <div class="code-window-header">
              <div class="window-controls" aria-hidden="true">
                <span></span><span></span><span></span>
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
                <span>Laravel</span>
                <span>MySQL</span>
              </div>
              <span class="availability"><i></i> Available for projects</span>
            </div>
          </article>
        </div>
      </div>

      <div class="hero-specialties" aria-label="Areas of focus">
        <div>
          <span class="specialty-mark">01</span>
          <span><strong>Web</strong><small>Modern websites</small></span>
        </div>
        <div>
          <span class="specialty-mark">02</span>
          <span><strong>Apps</strong><small>Web &amp; mobile</small></span>
        </div>
        <div>
          <span class="specialty-mark">03</span>
          <span><strong>AI</strong><small>Intelligent features</small></span>
        </div>
        <button class="hero-scroll" @click="scrollTo('#about')" aria-label="Scroll to about section">
          <span>Scroll to explore</span><ChevronDown :size="16" />
        </button>
      </div>
    </div>
  </section>
</template>
