<script setup>
import { ArrowUpRight, ExternalLink, FolderCode } from '@lucide/vue'
import { RouterLink } from 'vue-router'
import { useSiteData } from '@/data/useSiteData'
const { projects } = useSiteData()
</script>

<template>
  <section id="projects" class="section-pad site-section relative">
    <div class="container-shell">
      <div class="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16 reveal-on-scroll">
        <div class="max-w-2xl">
          <p class="section-label">Projects</p>
          <h2 class="section-title">Selected work.</h2>
          <p class="section-desc">A closer look at products, ideas, and the details behind each build.</p>
        </div>
      </div>

      <div v-if="projects.length" class="grid md:grid-cols-2 xl:grid-cols-3 gap-8">
        <article
          v-for="(project, index) in projects"
          :key="project.id"
          class="card-surface overflow-hidden group flex flex-col reveal-on-scroll"
          :style="{ '--reveal-delay': `${index * 90}ms` }"
        >
          <div class="relative aspect-[16/9] bg-[#F3F2F6] border-b border-[#E7E5EC] overflow-hidden">
            <div class="absolute inset-0 opacity-20" style="background-image: radial-gradient(circle at 1px 1px, rgba(0,0,0,0.06) 1px, transparent 0); background-size: 20px 20px;"></div>
            <img
              v-if="project.image"
              :src="project.image"
              :alt="`${project.title} project preview`"
              loading="lazy"
              class="project-image absolute inset-0 h-full w-full object-cover"
            />
            <div v-if="!project.image" class="absolute inset-0 flex items-center justify-center">
              <div class="w-20 h-20 rounded-[20px] border border-[#E7E5EC] bg-[#F3F2F6] flex items-center justify-center text-[#4F46E5]">
                <FolderCode :size="32" />
              </div>
            </div>
            <div class="absolute top-4 left-4 z-10 flex gap-2">
              <span v-if="project.featured" class="px-3 py-1.5 rounded-full text-xs font-medium border border-[#E7E5EC] bg-white text-[#4F46E5] shadow-sm">Featured</span>
            </div>
            <div class="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-opacity duration-300" />
          </div>

          <div class="p-7 flex flex-col flex-1">
            <h3 class="text-xl font-semibold text-[#0B0B10] mb-3 group-hover:text-[#4F46E5] transition-colors">{{ project.title }}</h3>
            <p class="text-[#6B6A76] text-[15px] leading-7.5 mb-6 flex-1">{{ project.description }}</p>

            <div class="flex flex-wrap gap-3 mb-7">
              <span
                v-for="tech in project.technologies"
                :key="tech"
                class="px-3 py-1.5 rounded-xl border border-[#E7E5EC] bg-white text-xs font-medium text-[#6B6A76] hover:border-[#4F46E5]/50 hover:text-[#4F46E5] transition-colors"
              >
                {{ tech }}
              </span>
            </div>

            <div class="flex items-center justify-between gap-4 pt-6 border-t border-[#E7E5EC]">
              <RouterLink :to="`/projects/${project.slug}`" class="inline-flex items-center gap-2.5 text-sm font-semibold text-[#4F46E5] hover:text-[#4338CA] transition-colors">
                View Details
                <ArrowUpRight :size="15" />
              </RouterLink>
              <div class="flex items-center gap-3.5 text-[#9A98A4]">
                <span v-if="!project.githubUrl" class="opacity-50" aria-label="GitHub link not added">
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56v-2.17c-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.23-1.28-5.23-5.68 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.17 1.18a10.98 10.98 0 0 1 5.78 0c2.2-1.49 3.16-1.18 3.16-1.18.63 1.58.24 2.75.12 3.04.74.8 1.18 1.83 1.18 3.08 0 4.41-2.69 5.38-5.25 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z"/></svg>
                </span>
                <a v-else :href="project.githubUrl" target="_blank" rel="noopener" class="hover:text-[#0B0B10] transition-colors" aria-label="GitHub">
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56v-2.17c-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.23-1.28-5.23-5.68 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.17 1.18a10.98 10.98 0 0 1 5.78 0c2.2-1.49 3.16-1.18 3.16-1.18.63 1.58.24 2.75.12 3.04.74.8 1.18 1.83 1.18 3.08 0 4.41-2.69 5.38-5.25 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z"/></svg>
                </a>
                <a v-if="project.liveUrl" :href="project.liveUrl" target="_blank" rel="noopener" class="hover:text-[#0B0B10] transition-colors" aria-label="Live demo">
                  <ExternalLink :size="18" />
                </a>
                <span v-else class="opacity-50" aria-label="Live link not added"><ExternalLink :size="18" /></span>
              </div>
            </div>
          </div>
        </article>
      </div>

      <div v-else class="project-empty card-surface p-10 sm:p-14 text-center reveal-on-scroll">
        <div class="mx-auto mb-6 grid h-16 w-16 place-items-center rounded-[20px] border border-[#E7E5EC] bg-[#F3F2F6] text-[#4F46E5]">
          <FolderCode :size="30" />
        </div>
        <h3 class="text-lg font-semibold text-[#0B0B10]">New work is taking shape</h3>
        <p class="mx-auto mt-3 max-w-md text-sm leading-7.5 text-[#6B6A76]">Projects will appear here as they are added. In the meantime, get in touch to talk about what we could build together.</p>
      </div>
    </div>
  </section>
</template>
