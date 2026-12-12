<script setup>
import { Monitor, Server, Database, Wrench, Sparkles } from '@lucide/vue'
import { useSiteData } from '@/data/useSiteData'
const { skillCategories } = useSiteData()

const iconMap = {
  'Frontend Development': Monitor,
  'Backend Development': Server,
  Databases: Database,
  'Tools & Technologies': Wrench,
  'AI & Application Development': Sparkles,
}
</script>

<template>
  <section id="skills" class="section-pad site-section">
    <div class="container-shell">
      <div class="max-w-2xl mb-16 reveal-on-scroll">
        <p class="section-label">Skills</p>
        <h2 class="section-title">Tools of the craft.</h2>
        <p class="section-desc">A practical, evolving toolkit for building modern web, app, and AI-powered digital products.</p>
      </div>

      <div class="grid md:grid-cols-2 xl:grid-cols-3 gap-7">
        <div
          v-for="category in skillCategories"
          :key="category.name"
          class="card-surface p-8 flex flex-col reveal-on-scroll group"
          :style="{ '--reveal-delay': `${skillCategories.indexOf(category) * 90}ms` }"
        >
          <div class="flex items-center gap-5 mb-7">
            <div class="w-13 h-13 rounded-[18px] border border-[#E7E5EC] bg-[#FAF9FD] flex items-center justify-center text-[#4F46E5] group-hover:bg-[#4F46E5] group-hover:text-white transition-colors">
              <component :is="iconMap[category.name] || Sparkles" :size="24" />
            </div>
            <h3 class="text-xl font-semibold text-[#0B0B10] tracking-tight">{{ category.name }}</h3>
          </div>
          <div class="flex flex-wrap gap-3">
            <span
              v-for="skill in category.skills"
              :key="skill"
              class="px-4 py-2.5 rounded-xl bg-[#FAF9FD] border border-[#E7E5EC] text-sm font-medium text-[#6B6A76] hover:bg-white hover:border-[#4F46E5]/50 hover:text-[#4F46E5] transition-all"
            >
              {{ skill }}
            </span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
