import { ref } from 'vue'
import {
  profile as defaultProfile,
  skillCategories as defaultSkills,
  projects as defaultProjects,
  services as defaultServices,
} from '@/data/siteData'
import api from '@/services/api'

const profile = ref(defaultProfile)
const skillCategories = ref(defaultSkills)
const projects = ref(defaultProjects)
const services = ref(defaultServices)
const settings = ref({})

let hydratePromise = null

const mapProject = (project) => ({
  id: project.id,
  title: project.title,
  slug: project.slug,
  shortDescription: project.short_description || '',
  description: project.description || project.short_description || '',
  image: project.cover_image_url || null,
  featured: Boolean(project.is_featured),
  technologies: Array.isArray(project.technologies) ? project.technologies : [],
  githubUrl: project.github_url || '',
  liveUrl: project.live_url || '',
  sortOrder: project.sort_order || 0,
  createdAt: project.created_at || null,
})

export function useSiteData() {
  return { profile, skillCategories, projects, services, settings }
}

/**
 * Load all public content from the Laravel API once, and whenever admin content changes.
 * Falls back to the bundled defaults if the API is temporarily unreachable.
 */
export function hydrateSiteData(force = false) {
  if (!force && hydratePromise) return hydratePromise

  hydratePromise = Promise.allSettled([
    api.get('/profile'),
    api.get('/projects'),
    api.get('/skills'),
    api.get('/services'),
    api.get('/settings'),
  ]).then(([profileResult, projectsResult, skillsResult, servicesResult, settingsResult]) => {
    if (profileResult.status === 'fulfilled' && profileResult.value?.data) {
      profile.value = { ...defaultProfile, ...profileResult.value.data }
    }
    if (projectsResult.status === 'fulfilled' && Array.isArray(projectsResult.value?.data)) {
      projects.value = projectsResult.value.data.map(mapProject)
    }
    if (skillsResult.status === 'fulfilled' && Array.isArray(skillsResult.value?.data)) {
      skillCategories.value = skillsResult.value.data
    }
    if (servicesResult.status === 'fulfilled' && Array.isArray(servicesResult.value?.data)) {
      services.value = servicesResult.value.data
    }
    if (settingsResult.status === 'fulfilled' && settingsResult.value?.data) {
      settings.value = settingsResult.value.data
    }
  }).finally(() => {
    hydratePromise = null
  })

  return hydratePromise
}

// Called after admin mutations so the public views refresh from the API instead of showing stale data.
export function invalidateSiteData() {
  window.dispatchEvent(new CustomEvent('site-data:invalidated'))
}

if (typeof window !== 'undefined') {
  window.addEventListener('site-data:invalidated', () => hydrateSiteData(true))
}
