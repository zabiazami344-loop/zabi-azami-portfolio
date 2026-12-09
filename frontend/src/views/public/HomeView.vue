<script setup>
import { onMounted } from 'vue'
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

onMounted(async () => {
  await load()
  if (route.hash) {
    setTimeout(() => {
      const el = document.querySelector(route.hash)
      if (el) el.scrollIntoView({ behavior: 'smooth' })
    }, 100)
  }
})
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
