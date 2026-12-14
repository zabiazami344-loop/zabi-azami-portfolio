<script setup>
import { Globe, AppWindow, Server, Database, Bot, Smartphone, ArrowUpRight } from '@lucide/vue'
import { useSiteData } from '@/data/useSiteData'
import SectionHeading from '@/components/home/SectionHeading.vue'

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
  <section id="services" class="section-pad site-section section-alt">
    <div class="container-shell">
      <SectionHeading
        index="04"
        label="Services"
        description="From idea to launch — practical digital solutions built with care, clarity, and modern technology."
      >
        What I can <em>build for you</em>.
      </SectionHeading>

      <div class="services-grid">
        <article
          v-for="(service, index) in services"
          :key="service.title"
          class="card-surface service-card reveal-on-scroll"
          :style="{ '--reveal-delay': `${index * 70}ms` }"
        >
          <div class="service-card-head">
            <span class="service-icon">
              <component :is="iconMap[service.icon] || Globe" :size="20" :stroke-width="1.7" />
            </span>
            <span class="service-index">{{ String(index + 1).padStart(2, '0') }}</span>
          </div>

          <h3>{{ service.title }}</h3>
          <p>{{ service.description }}</p>

          <div class="service-foot">
            <span>Built to ship</span>
            <span class="service-arrow">
              <ArrowUpRight :size="14" />
            </span>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>
