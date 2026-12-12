<script setup>
import { Globe, AppWindow, Server, Database, Bot, Smartphone } from '@lucide/vue'
import { useSiteData } from '@/data/useSiteData'
const { services } = useSiteData()

const iconMap = {
  globe: Globe,
  'app-window': AppWindow,
  server: Server,
  database: Database,
  bot: Bot,
  smartphone: Smartphone,
}
</script>

<template>
  <section id="services" class="section-pad site-section">
    <div class="container-shell">
      <div class="max-w-2xl mb-16 reveal-on-scroll">
        <p class="section-label">Services</p>
        <h2 class="section-title">What I can build for you.</h2>
        <p class="section-desc">From idea to launch — practical digital solutions built with care, clarity, and modern technology.</p>
      </div>

      <div class="grid md:grid-cols-2 xl:grid-cols-3 gap-7">
        <div
          v-for="(service, index) in services"
          :key="service.title"
          class="card-surface p-8 flex flex-col reveal-on-scroll group"
          :style="{ '--reveal-delay': `${index * 80}ms` }"
        >
          <div class="w-13 h-13 rounded-[18px] border border-[#E7E5EC] bg-[#FAF9FD] flex items-center justify-center text-[#4F46E5] group-hover:bg-[#4F46E5] group-hover:text-white transition-colors mb-7">
            <component :is="iconMap[service.icon] || Globe" :size="24" />
          </div>
          <h3 class="text-xl font-semibold text-[#0B0B10] mb-3 tracking-tight">{{ service.title }}</h3>
          <p class="text-[#6B6A76] leading-7.5 text-[15px]">{{ service.description }}</p>
        </div>
      </div>
    </div>
  </section>
</template>
