<script setup>
import { computed, onMounted } from 'vue'
import { useRoute, RouterLink } from 'vue-router'
import { ArrowLeft, ExternalLink, FolderCode } from '@lucide/vue'
import PublicLayout from '@/layouts/PublicLayout.vue'
import { useSiteData } from '@/data/useSiteData'
const { projects, load } = useSiteData()

const route = useRoute()
const project = computed(() => projects.find((p) => p.slug === route.params.slug))

onMounted(() => {
  load()
})
</script>

<template>
  <PublicLayout>
    <section class="pt-36 pb-20 bg-[#FAF9FD] min-h-screen">
      <div class="container-shell">
        <RouterLink to="/" class="inline-flex items-center gap-2 text-[#6B6A76] hover:text-[#4F46E5] mb-12 transition-colors">
          <ArrowLeft :size="17" />
          Back to home
        </RouterLink>

        <div v-if="project" class="grid lg:grid-cols-2 gap-12 items-start">
          <div class="card-surface overflow-hidden">
            <div class="aspect-[16/10] bg-[#F3F2F6] border border-[#E7E5EC] flex items-center justify-center relative overflow-hidden">
              <div class="absolute inset-0 opacity-20" style="background-image: radial-gradient(circle at 1px 1px, rgba(0,0,0,0.06) 1px, transparent 0); background-size: 20px 20px;"></div>
              <img
                v-if="project.image"
                :src="project.image"
                :alt="`${project.title} project preview`"
                loading="lazy"
                class="absolute inset-0 h-full w-full object-cover"
              />
              <div v-if="!project.image" class="w-24 h-24 rounded-[20px] border border-[#E7E5EC] bg-[#F3F2F6] flex items-center justify-center text-[#4F46E5]">
                <FolderCode :size="40" />
              </div>
            </div>
          </div>

          <div>
            <p class="section-label">Project</p>
            <h1 class="text-4xl md:text-5xl font-bold tracking-tight mb-6 text-[#0B0B10]">{{ project.title }}</h1>
            <p class="text-[#6B6A76] leading-8 mb-8 text-[16px]">{{ project.description }}</p>

            <div class="mb-9">
              <p class="text-sm font-semibold text-[#0B0B10] mb-3.5 uppercase tracking-widest">Technologies</p>
              <div class="flex flex-wrap gap-3">
                <span v-for="tech in project.technologies" :key="tech" class="px-4 py-2 rounded-xl border border-[#E7E5EC] bg-white text-sm font-medium text-[#6B6A76] hover:border-[#4F46E5]/50 hover:text-[#4F46E5] transition-colors">
                  {{ tech }}
                </span>
              </div>
            </div>

            <div class="flex flex-wrap gap-5">
              <a v-if="project.githubUrl" :href="project.githubUrl" target="_blank" rel="noopener" class="inline-flex items-center gap-2.5 btn-secondary px-5 py-3 text-sm font-semibold">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56v-2.17c-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.23-1.28-5.23-5.68 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.17 1.18a10.98 10.98 0 0 1 5.78 0c2.2-1.49 3.16-1.18 3.16-1.18.63 1.58.24 2.75.12 3.04.74.8 1.18 1.83 1.18 3.08 0 4.41-2.69 5.38-5.25 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z"/></svg>
                GitHub
              </a>
              <a v-if="project.liveUrl" :href="project.liveUrl" target="_blank" rel="noopener" class="inline-flex items-center gap-2.5 btn-primary px-6 py-3 text-sm font-semibold">
                <ExternalLink :size="18" /> Live Demo
              </a>
              <p v-if="!project.githubUrl && !project.liveUrl" class="text-[#6B6A76] text-sm">Project links will be added when available.</p>
            </div>
          </div>
        </div>

        <div v-else class="card-surface p-10 sm:p-14 text-center max-w-xl mx-auto">
          <div class="mx-auto mb-5 grid h-14 w-14 place-items-center rounded-[20px] border border-[#E7E5EC] bg-[#F3F2F6] text-[#4F46E5]">
            <FolderCode :size="28" />
          </div>
          <h1 class="text-2xl font-bold text-[#0B0B10] mb-3">Project not found</h1>
          <p class="text-[#6B6A76] mb-8">The project you're looking for doesn't exist or hasn't been published yet.</p>
          <RouterLink to="/" class="btn-primary">Go Home</RouterLink>
        </div>
      </div>
    </section>
  </PublicLayout>
</template>
