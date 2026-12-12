<script setup>
import { onMounted, onUnmounted, ref, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { Menu, X, ArrowUpRight } from '@lucide/vue'

const router = useRouter()
const route = useRoute()
const isOpen = ref(false)
const scrolled = ref(false)
const activeSection = ref('#home')

const links = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Services', href: '#services' },
  { label: 'Contact', href: '#contact' },
]

const isActive = computed(() => {
  if (route.hash) return route.hash
  return activeSection.value
})

const onScroll = () => {
  scrolled.value = window.scrollY > 20
  if (typeof document === 'undefined') return
  const sections = links.map((l) => document.querySelector(l.href))
  const visible = sections.filter(Boolean)
  let current = '#home'
  for (let i = visible.length - 1; i >= 0; i--) {
    const rect = visible[i].getBoundingClientRect()
    if (rect.top <= 120) {
      current = links[i].href
      break
    }
  }
  if (current !== activeSection.value) activeSection.value = current
}

const goTo = async (href) => {
  isOpen.value = false
  if (route.path !== '/') {
    await router.push({ path: '/', hash: href })
    return
  }
  document.querySelector(href)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
})

onUnmounted(() => window.removeEventListener('scroll', onScroll))
</script>

<template>
  <header class="site-nav" :class="{ 'site-nav-scrolled': scrolled }">
    <div class="container-shell site-nav-inner">
      <a href="#home" class="brand" @click.prevent="goTo('#home')" aria-label="Zabi Azami home">
        <span class="brand-mark">ZA</span>
        <span class="brand-name">ZABI AZAMI</span>
      </a>

      <nav class="desktop-nav" aria-label="Main navigation">
        <a
          v-for="link in links"
          :key="link.href"
          :href="link.href"
          :class="{ 'is-active': isActive === link.href }"
          @click.prevent="goTo(link.href)"
          aria-current="page"
        >{{ link.label }}</a>
        <a href="#contact" class="nav-cta" @click.prevent="goTo('#contact')">
          Let's Talk <ArrowUpRight :size="15" />
        </a>
      </nav>

      <button
        class="mobile-menu-toggle"
        @click="isOpen = !isOpen"
        :aria-expanded="isOpen"
        aria-label="Toggle navigation menu"
      >
        <X v-if="isOpen" :size="22" />
        <Menu v-else :size="22" />
      </button>
    </div>

    <nav v-if="isOpen" class="mobile-nav" aria-label="Mobile navigation">
      <a
        v-for="link in links"
        :key="link.href"
        :href="link.href"
        :class="{ 'is-active': isActive === link.href }"
        @click.prevent="goTo(link.href)"
      >{{ link.label }}</a>
      <a href="#contact" class="nav-cta" @click.prevent="goTo('#contact')">
        Let's Talk <ArrowUpRight :size="15" />
      </a>
    </nav>
  </header>
</template>
