<script setup>
import Navbar from '@/components/layout/Navbar.vue'
import Footer from '@/components/layout/Footer.vue'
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
    <Footer />
  </div>
</template>
