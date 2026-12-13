<script setup>
import { computed } from 'vue'
import { ArrowUp, Phone } from '@lucide/vue'
import { useSiteData } from '@/data/useSiteData'

const { profile } = useSiteData()
const year = new Date().getFullYear()
const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })
const github = computed(() => profile.value.socials?.find(s => s.icon === 'github')?.url || '#')
const linkedin = computed(() => profile.value.socials?.find(s => s.icon === 'linkedin')?.url || '#')
const phoneHref = 'tel:+93786314450'
const whatsappHref = 'https://wa.me/93786314450'
</script>

<template>
  <footer class="border-t border-[#E7E5EC] bg-[#FAF9FD]">
    <div class="container-shell py-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
      <div>
        <div class="flex items-center gap-3 mb-4">
          <span class="w-10 h-10 rounded-[12px] border border-[#4F46E5]/30 flex items-center justify-center text-[#4F46E5] font-bold text-xs">ZA</span>
          <span class="text-[#0B0B10] font-bold tracking-[0.18em] text-xs uppercase">ZABI AZAMI</span>
        </div>
        <p class="text-[#0B0B10] text-sm font-medium max-w-md">{{ profile.title }}</p>
        <p class="text-[#6B6A76] text-sm mt-1.5">{{ profile.tagline }}</p>
      </div>

      <div class="flex items-center gap-4">
        <a :href="github" class="w-11 h-11 rounded-[14px] border border-[#E7E5EC] bg-white flex items-center justify-center text-[#6B6A76] hover:text-[#4F46E5] hover:border-[#4F46E5]/60 hover:bg-[#FAF9FD] transition-all" aria-label="GitHub" target="_blank" rel="noopener">
          <img src="/images/social/github.png" alt="" width="22" height="22" />
        </a>
        <a :href="linkedin" class="w-11 h-11 rounded-[14px] border border-[#E7E5EC] bg-white flex items-center justify-center text-[#6B6A76] hover:text-[#4F46E5] hover:border-[#4F46E5]/60 hover:bg-[#FAF9FD] transition-all" aria-label="LinkedIn" target="_blank" rel="noopener">
          <img src="/images/social/linkedin.png" alt="" width="22" height="22" />
        </a>
        <a :href="phoneHref" class="w-11 h-11 rounded-[14px] border border-[#E7E5EC] bg-white flex items-center justify-center text-[#6B6A76] hover:text-[#4F46E5] hover:border-[#4F46E5]/60 hover:bg-[#FAF9FD] transition-all" aria-label="Call +93 786 314450" title="Call +93 786 314450">
          <Phone :size="18" stroke-width="1.8" />
        </a>
        <a :href="whatsappHref" class="w-11 h-11 rounded-[14px] border border-[#22C55E]/30 bg-[#F0FDF4] flex items-center justify-center text-[#16A34A] hover:text-[#15803D] hover:border-[#15803D]/50 transition-all" aria-label="Message +93 786 314450 on WhatsApp" title="Message +93 786 314450 on WhatsApp" target="_blank" rel="noopener noreferrer">
          <img src="/images/social/whatsapp.png" alt="" width="22" height="22" />
        </a>
        <button @click="scrollTop" class="w-11 h-11 rounded-[14px] border border-[#E7E5EC] bg-white flex items-center justify-center text-[#6B6A76] hover:text-[#4F46E5] hover:border-[#4F46E5]/60 hover:bg-[#FAF9FD] transition-all ml-2" aria-label="Back to top">
          <ArrowUp :size="16" />
        </button>
      </div>
    </div>
    <div class="border-t border-[#E7E5EC]">
      <div class="container-shell py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-[#6B6A76]">
        <p>© {{ year }} {{ profile.name }}. All rights reserved.</p>
        <p class="text-[#9A98A4]">Built with Vue 3, Tailwind CSS & Vite.</p>
      </div>
    </div>
  </footer>
</template>
