<script setup>
import { onMounted, onUnmounted, nextTick } from 'vue'
import { useRoute } from 'vue-router'
import PublicLayout from '@/layouts/PublicLayout.vue'
import HeroSection from '@/components/home/HeroSection.vue'
import AboutSection from '@/components/home/AboutSection.vue'
import SkillsSection from '@/components/home/SkillsSection.vue'
import ProjectsSection from '@/components/home/ProjectsSection.vue'
import ServicesSection from '@/components/home/ServicesSection.vue'
import ContactSection from '@/components/home/ContactSection.vue'
import { useSiteData } from '@/data/useSiteData'

const route = useRoute()
const { load } = useSiteData()
let revealObserver

onMounted(async () => {
  await load()
  await nextTick()

  const revealItems = document.querySelectorAll('.reveal-on-scroll')
  if ('IntersectionObserver' in window) {
    revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        }
      })
    }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' })
    revealItems.forEach(item => revealObserver.observe(item))
  } else {
    revealItems.forEach(item => item.classList.add('is-visible'))
  }

  if (route.hash) {
    setTimeout(() => {
      const el = document.querySelector(route.hash)
      if (el) el.scrollIntoView({ behavior: 'smooth' })
    }, 100)
  }
})

onUnmounted(() => revealObserver?.disconnect())
</script>

<template>
  <PublicLayout>
    <HeroSection />
    <AboutSection />
    <SkillsSection />
    <ProjectsSection />
    <ServicesSection />
    <ContactSection />
  </PublicLayout>
</template>
