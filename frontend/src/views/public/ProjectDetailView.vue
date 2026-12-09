<script setup>
import { computed, onMounted } from 'vue'
import { useRoute, RouterLink } from 'vue-router'
import { ArrowLeft, ExternalLink, FolderCode } from '@lucide/vue'
import PublicLayout from '@/layouts/PublicLayout.vue'
import { useSiteData } from '@/data/useSiteData'
const { projects, load } = useSiteData()

const route = useRoute()
const project = computed(() => projects.find((p) => p.slug === route.params.slug))
</script>

<template>
  <PublicLayout>
    <section class="pt-32 pb-20 bg-[#07080b] min-h-screen">
      <div class="container-shell">
        <RouterLink to="/" class="inline-flex items-center gap-2 text-zinc-400 hover:text-white mb-10 transition-colors">
          <ArrowLeft :size="18" />
          Back to home
        </RouterLink>

        <div v-if="project" class="grid lg:grid-cols-2 gap-12 items-start">
          <div class="card-surface overflow-hidden">
            <div class="aspect-[16/10] bg-gradient-to-br from-violet-600/15 via-[#14161d] to-blue-600/10 flex items-center justify-center relative">
              <div class="absolute inset-0 opacity-30" style="background-image: radial-gradient(circle at 1px 1px, rgba(255,255,255,0.35) 1px, transparent 0); background-size: 22px 22px;"></div>
              <div class="w-20 h-20 rounded-2xl bg-white/[0.05] border border-white/10 flex items-center justify-center text-violet-300">
                <FolderCode :size="36" />
              </div>
            </div>
          </div>

          <div>
            <p class="section-label">Project</p>
            <h1 class="text-4xl md:text-5xl font-bold tracking-tight mb-5">{{ project.title }}</h1>
            <p class="text-zinc-400 leading-8 mb-8">{{ project.description }}</p>

            <div class="mb-8">
              <p class="text-sm font-semibold text-white mb-3">Technologies</p>
              <div class="flex flex-wrap gap-2">
                <span v-for="tech in project.technologies" :key="tech" class="px-3 py-1.5 rounded-lg bg-white/[0.04] border border-white/8 text-sm text-zinc-300">{{ tech }}</span>
              </div>
            </div>

            <div class="flex flex-wrap gap-4">
              <a v-if="project.githubUrl" :href="project.githubUrl" target="_blank" rel="noopener" class="btn-secondary">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56v-2.17c-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.23-1.28-5.23-5.68 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.17 1.18a10.98 10.98 0 0 1 5.78 0c2.2-1.49 3.16-1.18 3.16-1.18.63 1.58.24 2.75.12 3.04.74.8 1.18 1.83 1.18 3.08 0 4.41-2.69 5.38-5.25 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z"/></svg>
                GitHub
              </a>
              <a v-if="project.liveUrl" :href="project.liveUrl" target="_blank" rel="noopener" class="btn-primary">
                <ExternalLink :size="18" /> Live Demo
              </a>
              <p v-if="!project.githubUrl && !project.liveUrl" class="text-zinc-500 text-sm">Project links will be added when available.</p>
            </div>
          </div>
        </div>

        <div v-else class="card-surface p-10 text-center max-w-xl">
          <h1 class="text-2xl font-bold mb-3">Project not found</h1>
          <p class="text-zinc-400 mb-6">The project you�re looking for doesn�t exist or hasn�t been published yet.</p>
          <RouterLink to="/" class="btn-primary">Go Home</RouterLink>
        </div>
      </div>
    </section>
  </PublicLayout>
</template>
