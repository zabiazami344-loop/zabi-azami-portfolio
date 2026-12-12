<script setup>
import { Code2, Layers, Sparkles } from '@lucide/vue'
import { useSiteData } from '@/data/useSiteData'
const { profile } = useSiteData()

const icons = { 'What I Build': Code2, 'How I Work': Layers, 'What Drives Me': Sparkles }
</script>

<template>
  <section id="about" class="section-pad site-section relative">
    <div class="container-shell grid lg:grid-cols-2 gap-16 items-start">
      <div class="reveal-on-scroll">
        <p class="section-label">About Me</p>
        <h2 class="section-title">Turning ideas into <span class="text-[#4F46E5]">real digital products</span>.</h2>
        <p class="section-desc mb-8">{{ profile.bio }}</p>
        <div class="grid grid-cols-3 gap-6 mb-10">
          <div class="about-stat">
            <strong>03</strong>
            <span>Core disciplines<br />Web · Apps · AI</span>
          </div>
          <div class="about-stat">
            <strong>Full stack</strong>
            <span>Interface to API</span>
          </div>
          <div class="about-stat">
            <strong>Purpose</strong>
            <span>Build with intent</span>
          </div>
        </div>
        <p class="text-[#6B6A76] leading-8 text-[15px] mb-8">
          I work across the full development stack — from crafting responsive user interfaces to building backend systems, REST APIs, and database-driven applications.
        </p>
        <div class="flex flex-wrap gap-4">
          <span class="px-4 py-2.5 rounded-xl bg-[#FAF9FD] border border-[#E7E5EC] text-sm font-medium text-[#0B0B10] hover:border-[#4F46E5] transition-colors">Vue 3</span>
          <span class="px-4 py-2.5 rounded-xl bg-[#FAF9FD] border border-[#E7E5EC] text-sm font-medium text-[#0B0B10] hover:border-[#4F46E5] transition-colors">Laravel</span>
          <span class="px-4 py-2.5 rounded-xl bg-[#FAF9FD] border border-[#E7E5EC] text-sm font-medium text-[#0B0B10] hover:border-[#4F46E5] transition-colors">MySQL</span>
          <span class="px-4 py-2.5 rounded-xl bg-[#FAF9FD] border border-[#E7E5EC] text-sm font-medium text-[#0B0B10] hover:border-[#4F46E5] transition-colors">REST APIs</span>
          <span class="px-4 py-2.5 rounded-xl bg-[#FAF9FD] border border-[#E7E5EC] text-sm font-medium text-[#0B0B10] hover:border-[#4F46E5] transition-colors">AI Integration</span>
        </div>
      </div>

      <div class="space-y-6">
        <div
          v-for="(point, index) in profile.aboutPoints"
          :key="point.title"
          class="card-surface p-7 flex gap-6 reveal-on-scroll"
          :style="{ '--reveal-delay': `${index * 100}ms` }"
        >
          <div class="w-13 h-13 shrink-0 rounded-[20px] border border-[#E7E5EC] bg-[#FAF9FD] flex items-center justify-center text-[#4F46E5]">
            <component :is="icons[point.title] || Sparkles" :size="24" />
          </div>
          <div>
            <h3 class="text-lg font-semibold text-[#0B0B10] mb-2.5">{{ point.title }}</h3>
            <p class="text-[#6B6A76] leading-7.5 text-[15px]">{{ point.text }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
