<script setup>
import { computed, onMounted, onUnmounted, ref, watch } from 'vue'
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
  if (route.path !== '/') return ''
  return activeSection.value
})

const onScroll = () => {
  scrolled.value = window.scrollY > 20
  if (typeof document === 'undefined') return

  const sections = links.map((link) => document.querySelector(link.href))
  let current = '#home'

  for (let index = sections.length - 1; index >= 0; index--) {
    const section = sections[index]
    if (!section) continue
    if (section.getBoundingClientRect().top <= 130) {
      current = links[index].href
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

const onKeydown = (event) => {
  if (event.key === 'Escape') isOpen.value = false
}

const onResize = () => {
  if (window.innerWidth > 940) isOpen.value = false
}

watch(isOpen, (open) => {
  if (typeof document === 'undefined') return
  document.body.style.overflow = open ? 'hidden' : ''
})

watch(() => route.fullPath, () => {
  isOpen.value = false
})

onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('keydown', onKeydown)
  window.addEventListener('resize', onResize)
})

onUnmounted(() => {
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('keydown', onKeydown)
  window.removeEventListener('resize', onResize)
  document.body.style.overflow = ''
})
</script>

<template>
  <header class="site-nav" :class="{ 'site-nav-scrolled': scrolled }">
    <div class="container-shell site-nav-inner">
      <a href="#home" class="brand" @click.prevent="goTo('#home')">
        <span class="brand-mark">ZA</span>
        <span class="brand-divider" aria-hidden="true"></span>
        <span class="brand-name">Zabiullah Azami</span>
      </a>

      <nav class="desktop-nav" aria-label="Main navigation">
        <a
          v-for="link in links"
          :key="link.href"
          :href="link.href"
          class="nav-link"
          :class="{ 'is-active': isActive === link.href }"
          :aria-current="isActive === link.href ? 'page' : undefined"
          @click.prevent="goTo(link.href)"
        >
          {{ link.label }}
        </a>
        <a href="#contact" class="nav-cta" @click.prevent="goTo('#contact')">
          <span>Let's Talk</span>
          <ArrowUpRight :size="14" />
        </a>
      </nav>

      <button
        class="mobile-menu-toggle"
        @click="isOpen = !isOpen"
        :aria-expanded="isOpen"
        aria-controls="mobile-navigation"
        aria-label="Toggle navigation menu"
      >
        <X v-if="isOpen" :size="20" />
        <Menu v-else :size="20" />
      </button>
    </div>

    <Transition name="mobile-menu">
      <nav
        v-if="isOpen"
        id="mobile-navigation"
        class="mobile-nav"
        aria-label="Mobile navigation"
      >
        <a
          v-for="(link, index) in links"
          :key="link.href"
          :href="link.href"
          class="nav-link"
          :class="{ 'is-active': isActive === link.href }"
          :aria-current="isActive === link.href ? 'page' : undefined"
          @click.prevent="goTo(link.href)"
        >
          <span class="mobile-link-index">{{ String(index + 1).padStart(2, '0') }}</span>
          <span>{{ link.label }}</span>
        </a>
        <a href="#contact" class="nav-cta" @click.prevent="goTo('#contact')">
          <span>Let's Talk</span>
          <ArrowUpRight :size="15" />
        </a>
      </nav>
    </Transition>
  </header>
</template>
