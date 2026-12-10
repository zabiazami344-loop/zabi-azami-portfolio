<script setup>
import { Globe, AppWindow, Smartphone, Server, Cable, Bot, Database } from '@lucide/vue'
import { useSiteData } from '@/data/useSiteData'
const { services } = useSiteData()

const iconMap = {
  globe: Globe,
  'app-window': AppWindow,
  smartphone: Smartphone,
  server: Server,
  cable: Cable,
  bot: Bot,
  database: Database,
}
</script>

<template>
  <section id="services" class="section-pad site-section">
    <div class="container-shell">
      <div class="max-w-2xl mb-14 reveal-on-scroll">
        <p class="section-label">Services</p>
        <h2 class="section-title">What I can build for you.</h2>
        <p class="section-desc">From idea to launch — practical digital solutions built with care, clarity, and modern technology.</p>
      </div>

      <div class="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
        <div
          v-for="(service, index) in services"
          :key="service.title"
          class="card-surface p-7 reveal-on-scroll"
          :style="{ '--reveal-delay': `${index * 70}ms` }"
        >
          <div class="w-12 h-12 rounded-xl bg-violet-500/10 border border-violet-500/20 flex items-center justify-center text-violet-400 mb-6">
            <component :is="iconMap[service.icon] || Globe" :size="22" />
          </div>
          <h3 class="text-xl font-semibold text-white mb-3">{{ service.title }}</h3>
          <p class="text-zinc-400 leading-7 text-[15px]">{{ service.description }}</p>
        </div>
      </div>
    </div>
  </section>
</template>
