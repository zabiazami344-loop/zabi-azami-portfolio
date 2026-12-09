import { ref } from 'vue'
import api from '@/services/api'
import { profile as fallbackProfile, skillCategories as fallbackSkills, projects as fallbackProjects, services as fallbackServices } from '@/data/siteData'

const profile = ref(fallbackProfile)
const skillCategories = ref(fallbackSkills)
const projects = ref(fallbackProjects)
const services = ref(fallbackServices)
const loaded = ref(false)

export function useSiteData() {
  const load = async () => {
    if (loaded.value) return
    try {
      const [p, s, svc, pr] = await Promise.allSettled([
        api.get('/profile'),
        api.get('/skills'),
        api.get('/services'),
        api.get('/projects'),
      ])
      if (p.status === 'fulfilled' && p.value.data?.data) {
        const d = p.value.data.data
        profile.value = {
          ...fallbackProfile,
          ...d,
          name: d.full_name || fallbackProfile.name,
          title: d.title || fallbackProfile.title,
          tagline: d.tagline || fallbackProfile.tagline,
          intro: d.intro || fallbackProfile.intro,
          bio: d.bio || fallbackProfile.bio,
          email: d.email_public || '',
          socials: (d.social_links?.length ? d.social_links : fallbackProfile.socials),
        }
      }
      if (s.status === 'fulfilled' && Array.isArray(s.value.data?.data) && s.value.data.data.length) {
        skillCategories.value = s.value.data.data.map(c => ({ name: c.name, skills: (c.skills||[]).map(x => x.name) }))
      }
      if (svc.status === 'fulfilled' && Array.isArray(svc.value.data?.data) && svc.value.data.data.length) {
        services.value = svc.value.data.data
      }
      if (pr.status === 'fulfilled' && Array.isArray(pr.value.data?.data) && pr.value.data.data.length) {
        projects.value = pr.value.data.data.map(pj => ({
          id: pj.id,
          slug: pj.slug,
          title: pj.title,
          description: pj.short_description || pj.description || '',
          image: pj.cover_image_url,
          technologies: pj.technologies || [],
          githubUrl: pj.github_url || '',
          liveUrl: pj.live_url || '',
          featured: !!pj.is_featured,
        }))
      }
      loaded.value = true
    } catch {
      // keep fallbacks
    }
  }

  return { profile, skillCategories, projects, services, load }
}
