import { ref } from 'vue'
import {
  profile as defaultProfile,
  skillCategories as defaultSkills,
  projects as defaultProjects,
  services as defaultServices,
} from '@/data/siteData'

const profile = ref(defaultProfile)
const skillCategories = ref(defaultSkills)
const projects = ref(defaultProjects)
const services = ref(defaultServices)

export function useSiteData() {
  return { profile, skillCategories, projects, services }
}
