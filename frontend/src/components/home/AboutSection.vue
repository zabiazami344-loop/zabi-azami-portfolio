<script setup>
import { Code2, Layers, Sparkles } from '@lucide/vue'
import { useSiteData } from '@/data/useSiteData'
import SectionHeading from '@/components/home/SectionHeading.vue'

const { profile } = useSiteData()

const icons = {
  'What I Build': Code2,
  'How I Work': Layers,
  'What Drives Me': Sparkles,
}
</script>

<template>
  <section id="about" class="section-pad site-section">
    <div class="container-shell about-grid">
      <div>
        <SectionHeading
          index="01"
          label="About"
          :description="profile.bio"
        >
          Turning ideas into <em>real digital products</em>.
        </SectionHeading>

        <div class="about-stats reveal-on-scroll">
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

        <p class="about-detail reveal-on-scroll" style="--reveal-delay: 80ms">
          I work across the full development stack — from crafting responsive interfaces and
          backend systems to designing databases, APIs, and reliable deployment workflows.
        </p>

        <div class="tag-list reveal-on-scroll" style="--reveal-delay: 140ms">
          <span class="tag">Vue.js</span>
          <span class="tag">Laravel</span>
          <span class="tag">TypeScript</span>
          <span class="tag">Tailwind CSS</span>
          <span class="tag">MySQL</span>
          <span class="tag">Docker</span>
        </div>
      </div>

      <div class="about-points">
        <article
          v-for="(point, index) in profile.aboutPoints"
          :key="point.title"
          class="card-surface about-point reveal-on-scroll"
          :style="{ '--reveal-delay': `${index * 100}ms` }"
        >
          <div class="about-point-head">
            <span class="about-point-icon">
              <component :is="icons[point.title] || Sparkles" :size="20" :stroke-width="1.7" />
            </span>
            <span class="about-point-index">{{ String(index + 1).padStart(2, '0') }}</span>
          </div>
          <h3>{{ point.title }}</h3>
          <p>{{ point.text }}</p>
        </article>
      </div>
    </div>
  </section>
</template>
