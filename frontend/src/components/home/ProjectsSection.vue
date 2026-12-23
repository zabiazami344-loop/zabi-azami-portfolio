<script setup>
import { ArrowUpRight, ExternalLink, FolderCode } from '@lucide/vue'
import { RouterLink } from 'vue-router'
import { useSiteData } from '@/data/useSiteData'
import SectionHeading from '@/components/home/SectionHeading.vue'

const { projects } = useSiteData()
</script>

<template>
  <section id="projects" class="section-pad site-section">
    <div class="container-shell">
      <SectionHeading
        index="03"
        label="Projects"
        description="A closer look at products, ideas, and the details behind each build."
      >
        Selected <em>work</em>.
      </SectionHeading>

      <div v-if="projects.length" class="projects-grid">
        <article
          v-for="(project, index) in projects"
          :key="project.id"
          class="card-surface project-card group reveal-on-scroll"
          :style="{ '--reveal-delay': `${index * 90}ms` }"
        >
          <div class="project-media">
            <img
              v-if="project.image"
              :src="project.image"
              :alt="`${project.title} project preview`"
              loading="lazy"
              class="project-image"
            />
            <div v-else class="absolute inset-0 grid place-items-center">
              <span class="empty-icon" style="width: 68px; height: 68px">
                <FolderCode :size="26" :stroke-width="1.5" />
              </span>
            </div>

            <span v-if="project.featured" class="project-featured">Featured</span>
          </div>

          <div class="project-body">
            <h3>{{ project.title }}</h3>
            <p>{{ project.shortDescription || project.description }}</p>

            <div class="tag-list">
              <span v-for="tech in project.technologies" :key="tech" class="tag">{{ tech }}</span>
            </div>

            <div class="project-footer">
              <RouterLink :to="`/projects/${project.slug}`" class="project-link">
                View Details
                <ArrowUpRight :size="14" />
              </RouterLink>

              <div class="project-links">
                <span v-if="!project.githubUrl" class="opacity-40" aria-label="GitHub link not added">
                  <svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56v-2.17c-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.23-1.28-5.23-5.68 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.17 1.18a10.98 10.98 0 0 1 5.78 0c2.2-1.49 3.16-1.18 3.16-1.18.63 1.58.24 2.75.12 3.04.74.8 1.18 1.83 1.18 3.08 0 4.41-2.69 5.38-5.25 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z"/></svg>
                </span>
                <a v-else :href="project.githubUrl" target="_blank" rel="noopener" aria-label="GitHub">
                  <svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56v-2.17c-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.23-1.28-5.23-5.68 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.17 1.18a10.98 10.98 0 0 1 5.78 0c2.2-1.49 3.16-1.18 3.16-1.18.63 1.58.24 2.75.12 3.04.74.8 1.18 1.83 1.18 3.08 0 4.41-2.69 5.38-5.25 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z"/></svg>
                </a>

                <a v-if="project.liveUrl" :href="project.liveUrl" target="_blank" rel="noopener" aria-label="Live demo">
                  <ExternalLink :size="17" />
                </a>
                <span v-else class="opacity-40" aria-label="Live link not added">
                  <ExternalLink :size="17" />
                </span>
              </div>
            </div>
          </div>
        </article>
      </div>

      <div v-else class="project-empty reveal-on-scroll">
        <div class="project-empty-copy">
          <p class="empty-eyebrow">Currently in the studio</p>
          <h3>New work is taking shape.</h3>
          <p>
            Projects will appear here as they are added. In the meantime, get in touch to talk
            about what we could build together.
          </p>
          <a href="#contact" class="btn btn-outline">
            Start a project
            <ArrowUpRight :size="15" />
          </a>
        </div>

        <div class="empty-visual" aria-hidden="true">
          <div class="empty-orbit">
            <span class="empty-orbit-dot"></span>
          </div>
          <span class="empty-icon">
            <FolderCode :size="32" :stroke-width="1.4" />
          </span>
        </div>
      </div>
    </div>
  </section>
</template>
