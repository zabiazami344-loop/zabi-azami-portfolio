<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'
import Navbar from '@/components/layout/Navbar.vue'
import Footer from '@/components/layout/Footer.vue'

const footerRef = ref(null)
const footerRevealSpaceRef = ref(null)
const isFooterRevealed = ref(false)
let revealObserver
let footerResizeObserver

const syncFooterRevealSpace = () => {
  const footerElement = footerRef.value?.$el
  if (!footerElement || !footerRevealSpaceRef.value) return

  footerRevealSpaceRef.value.style.height = `${Math.ceil(footerElement.getBoundingClientRect().height)}px`
}

onMounted(() => {
  const footerElement = footerRef.value?.$el
  syncFooterRevealSpace()

  if (footerElement && 'ResizeObserver' in window) {
    footerResizeObserver = new ResizeObserver(syncFooterRevealSpace)
    footerResizeObserver.observe(footerElement)
  }

  if (!('IntersectionObserver' in window)) {
    isFooterRevealed.value = true
    return
  }

  revealObserver = new IntersectionObserver(
    ([entry]) => {
      isFooterRevealed.value = entry.isIntersecting
    },
    { threshold: 0 }
  )

  if (footerRevealSpaceRef.value) revealObserver.observe(footerRevealSpaceRef.value)
})

onBeforeUnmount(() => {
  revealObserver?.disconnect()
  footerResizeObserver?.disconnect()
})
</script>

<template>
  <div class="relative isolate min-h-screen bg-bg text-text">
    <div class="public-content-layer relative z-10 bg-bg">
      <a href="#main" class="skip-link">Skip to content</a>
      <Navbar />
      <main id="main">
        <slot />
      </main>
    </div>
    <div ref="footerRevealSpaceRef" class="footer-reveal-space" aria-hidden="true"></div>
    <Footer ref="footerRef" :revealed="isFooterRevealed" />
  </div>
</template>

<style scoped>
.footer-reveal-space {
  pointer-events: none;
}
</style>
