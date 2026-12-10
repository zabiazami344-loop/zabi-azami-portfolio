<script setup>
import { Monitor, Server, Database, Wrench, Sparkles } from '@lucide/vue'
import { useSiteData } from '@/data/useSiteData'
const { skillCategories } = useSiteData()

const iconMap = {
  Frontend: Monitor,
  Backend: Server,
  Database: Database,
  Tools: Wrench,
  'Other Interests': Sparkles,
}
</script>

<template>
  <section id="skills" class="section-pad site-section">
    <div class="container-shell">
      <div class="max-w-2xl mb-14 reveal-on-scroll">
        <p class="section-label">Skills</p>
        <h2 class="section-title">Technologies I work with.</h2>
        <p class="section-desc">A practical toolkit for building modern web, app, and AI-powered digital products.</p>
      </div>

      <div class="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
        <div
          v-for="category in skillCategories"
          :key="category.name"
          class="card-surface p-7 reveal-on-scroll"
          :style="{ '--reveal-delay': `${skillCategories.indexOf(category) * 75}ms` }"
        >
          <div class="flex items-center gap-4 mb-6">
            <div class="w-12 h-12 rounded-xl bg-gradient-to-br from-violet-500/15 to-blue-500/10 border border-violet-500/20 flex items-center justify-center text-violet-400">
              <component :is="iconMap[category.name] || Sparkles" :size="22" />
            </div>
            <h3 class="text-xl font-semibold text-white">{{ category.name }}</h3>
          </div>
          <div class="flex flex-wrap gap-3">
            <span
              v-for="skill in category.skills"
              :key="skill"
              class="px-4 py-2 rounded-lg bg-white/[0.04] border border-white/8 text-sm text-zinc-300 hover:border-violet-500/30 hover:text-white transition-colors"
            >
              {{ skill }}
            </span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
