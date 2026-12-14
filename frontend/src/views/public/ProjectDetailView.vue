<script setup>
import { computed } from 'vue'
import { useRoute, RouterLink } from 'vue-router'
import { ArrowLeft, ExternalLink, FolderCode } from '@lucide/vue'
import PublicLayout from '@/layouts/PublicLayout.vue'
import { useSiteData } from '@/data/useSiteData'

const { projects } = useSiteData()

const route = useRoute()
const project = computed(() => projects.value.find((item) => item.slug === route.params.slug))
</script>

<template>
  <PublicLayout>
    <section class="project-detail">
      <div class="container-shell">
        <RouterLink to="/" class="back-link">
          <ArrowLeft :size="15" />
          Back to home
        </RouterLink>

        <div v-if="project" class="project-detail-grid">
          <div class="project-detail-media">
            <img
              v-if="project.image"
              :src="project.image"
              :alt="`${project.title} project preview`"
              loading="lazy"
              class="project-image"
            />
            <div v-else class="absolute inset-0 grid place-items-center">
              <span class="empty-icon">
                <FolderCode :size="34" :stroke-width="1.4" />
              </span>
            </div>
          </div>

          <div>
            <p class="section-label">
              <span class="section-index">Project</span>
              <span>Case Study</span>
            </p>

            <h1 class="project-detail-title">{{ project.title }}</h1>
            <p class="project-detail-desc">{{ project.description }}</p>

            <div>
              <p class="project-detail-label">Technologies</p>
              <div class="tag-list">
                <span v-for="tech in project.technologies" :key="tech" class="tag">{{ tech }}</span>
              </div>
            </div>

            <div class="project-detail-actions">
              <a
                v-if="project.githubUrl"
                :href="project.githubUrl"
                target="_blank"
                rel="noopener"
                class="btn btn-outline"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56v-2.17c-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.23-1.28-5.23-5.68 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.17 1.18a10.98 10.98 0 0 1 5.78 0c2.2-1.49 3.16-1.18 3.16-1.18.63 1.58.24 2.75.12 3.04.74.8 1.18 1.83 1.18 3.08 0 4.41-2.69 5.38-5.25 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z"/></svg>
                GitHub
              </a>

              <a
                v-if="project.liveUrl"
                :href="project.liveUrl"
                target="_blank"
                rel="noopener"
                class="btn btn-primary"
              >
                <ExternalLink :size="16" />
                Live Demo
              </a>

              <p v-if="!project.githubUrl && !project.liveUrl" class="project-detail-label">
                Project links will be added when available.
              </p>
            </div>
          </div>
        </div>

        <div v-else class="card-surface not-found">
          <span class="not-found-icon">
            <FolderCode :size="28" :stroke-width="1.4" />
          </span>
          <h1>Project not found</h1>
          <p>The project you're looking for doesn't exist or hasn't been published yet.</p>
          <RouterLink to="/" class="btn btn-primary">Go Home</RouterLink>
        </div>
      </div>
    </section>
  </PublicLayout>
</template>
