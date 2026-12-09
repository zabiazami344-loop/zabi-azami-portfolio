<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { Menu, X } from '@lucide/vue'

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
  scrolled.value = window.scrollY > 20
}

const goTo = async (href) => {
  isOpen.value = false
  if (route.path !== '/') {
    await router.push({ path: '/', hash: href })
    return
  }
  const el = document.querySelector(href)
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

onMounted(() => window.addEventListener('scroll', onScroll))
onUnmounted(() => window.removeEventListener('scroll', onScroll))
</script>

<template>
  <header
    class="fixed top-0 left-0 w-full z-50 transition-all duration-300"
    :class="scrolled ? 'bg-[#07080b]/88 backdrop-blur-xl border-b border-white/8' : 'bg-transparent'"
  >
    <div class="container-shell h-20 flex items-center justify-between">
      <a href="#home" class="flex items-center gap-3" @click.prevent="goTo('#home')">
        <span class="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500 to-indigo-500 flex items-center justify-center text-white font-bold text-sm shadow-lg shadow-violet-500/20">ZA</span>
        <span class="text-white font-bold tracking-[0.18em] text-sm sm:text-base">ZABI AZAMI</span>
      </a>

      <nav class="hidden md:flex items-center gap-8">
        <a
          v-for="link in links"
          :key="link.href"
          :href="link.href"
          class="text-sm text-zinc-300 hover:text-white transition-colors"
          @click.prevent="goTo(link.href)"
        >
          {{ link.label }}
        </a>
        <a href="#contact" class="btn-primary !py-3 !px-5 !text-sm" @click.prevent="goTo('#contact')">Let's Talk</a>
      </nav>

      <button class="md:hidden text-white p-2" @click="isOpen = !isOpen" aria-label="Toggle menu">
        <X v-if="isOpen" :size="24" />
        <Menu v-else :size="24" />
      </button>
    </div>

    <div v-if="isOpen" class="md:hidden border-t border-white/8 bg-[#0b0c10]/96 backdrop-blur-xl">
      <nav class="container-shell py-5 flex flex-col gap-4">
        <a
          v-for="link in links"
          :key="link.href"
          :href="link.href"
          class="text-zinc-300 hover:text-white py-1"
          @click.prevent="goTo(link.href)"
        >
          {{ link.label }}
        </a>
      </nav>
    </div>
  </header>
</template>
