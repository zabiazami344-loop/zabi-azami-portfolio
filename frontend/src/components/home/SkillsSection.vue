<script setup>
import { Monitor, Server, Database, Cloud, FlaskConical, Layers, Sparkles } from '@lucide/vue'
import { useSiteData } from '@/data/useSiteData'
import SectionHeading from '@/components/home/SectionHeading.vue'

const { skillCategories } = useSiteData()

const iconMap = {
  Frontend: Monitor,
  Backend: Server,
  'Databases & Caching': Database,
  'DevOps, Cloud & Servers': Cloud,
  'Testing & Monitoring': FlaskConical,
  'Architecture & Engineering': Layers,
}
</script>

<template>
  <section id="skills" class="section-pad site-section section-alt">
    <div class="container-shell">
      <SectionHeading
        index="02"
        label="Skills"
        description="A full-stack toolkit spanning interface, server, data, delivery, and architecture."
      >
        Tools of <em>the craft</em>.
      </SectionHeading>

      <div class="skills-grid">
        <article
          v-for="(category, index) in skillCategories"
          :key="category.name"
          class="card-surface skill-card reveal-on-scroll"
          :style="{ '--reveal-delay': `${index * 80}ms` }"
        >
          <div class="skill-card-head">
            <span class="skill-icon">
              <component :is="iconMap[category.name] || Sparkles" :size="20" :stroke-width="1.7" />
            </span>
            <span class="skill-index">{{ String(index + 1).padStart(2, '0') }}</span>
          </div>

          <h3>{{ category.name }}</h3>

          <div class="tag-list">
            <span v-for="skill in category.skills" :key="skill" class="tag">{{ skill }}</span>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>
