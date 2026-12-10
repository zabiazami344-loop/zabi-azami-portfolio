<script setup>
import { onMounted, onUnmounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { Menu, X, ArrowUpRight } from '@lucide/vue'

const router = useRouter()
const route = useRoute()
const isOpen = ref(false)
const scrolled = ref(false)

const links = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Services', href: '#services' },
  { label: 'Contact', href: '#contact' },
]

const onScroll = () => {
  scrolled.value = window.scrollY > 24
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
  <header class="site-nav" :class="{ 'site-nav-scrolled': scrolled, 'site-nav-open': isOpen }">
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
          @click.prevent="goTo(link.href)"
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
        @click.prevent="goTo(link.href)"
      >{{ link.label }}</a>
      <a href="#contact" class="nav-cta" @click.prevent="goTo('#contact')">
        Let's Talk <ArrowUpRight :size="15" />
      </a>
    </nav>
  </header>
</template>
