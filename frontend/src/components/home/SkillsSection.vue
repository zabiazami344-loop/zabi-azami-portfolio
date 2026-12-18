<script setup>
import { ref } from 'vue'
import { Monitor, Server, Database, Cloud, FlaskConical, Layers, Sparkles } from '@lucide/vue'
import { useSiteData } from '@/data/useSiteData'
import SectionHeading from '@/components/home/SectionHeading.vue'

const { skillCategories } = useSiteData()
const expandedCategories = ref(new Set())

const toggleCategory = (categoryName) => {
  const updatedCategories = new Set(expandedCategories.value)
  if (updatedCategories.has(categoryName)) updatedCategories.delete(categoryName)
  else updatedCategories.add(categoryName)
  expandedCategories.value = updatedCategories
}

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

          <div :id="`skill-list-${index}`" class="tag-list">
            <span
              v-for="(skill, skillIndex) in category.skills"
              :key="skill"
              :class="['tag', { 'skill-tag--collapsed': skillIndex >= 3 && !expandedCategories.has(category.name) }]"
            >
              {{ skill }}
            </span>
          </div>
          <button
            v-if="category.skills.length > 3"
            type="button"
            class="skill-expand-toggle"
            :aria-expanded="expandedCategories.has(category.name)"
            :aria-controls="`skill-list-${index}`"
            @click="toggleCategory(category.name)"
          >
            <span v-if="expandedCategories.has(category.name)">Show less</span>
            <span v-else>Show {{ category.skills.length - 3 }} more</span>
          </button>
        </article>
      </div>
    </div>
  </section>
</template>
