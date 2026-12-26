<script setup lang="ts">
import { profile } from '~/data/profile'
import { useActiveSection } from '~/composables/useActiveSection'
import { ref, onMounted, onBeforeUnmount } from 'vue'

const leftLinks = [
  { label: 'About', id: 'home' },
  { label: 'Profile', id: 'about' },
  { label: 'Projects', id: 'projects' },
  { label: 'Experience', id: 'experience' }
]
const rightLinks = [
  { label: 'Certifications', id: 'certifications' },
  { label: 'Recommendations', id: 'recommendations' },
  { label: 'Contact', id: 'contact' }
]

const active = useActiveSection([
  'home',
  'about',
  'projects',
  'experience',
  'certifications',
  'recommendations',
  'contact'
])

const scrolled = ref(false)
const onScroll = () => (scrolled.value = window.scrollY > 8)
onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
})
onBeforeUnmount(() => window.removeEventListener('scroll', onScroll))
</script>

<template>
  <header class="site-header" :class="{ 'site-header--scrolled': scrolled }">
    <div class="site-header__bar">
      <nav class="site-header__nav" aria-label="Main">
        <a
          v-for="link in leftLinks"
          :key="link.id"
          :href="`#${link.id}`"
          class="nav-link"
          :aria-current="active === link.id ? 'true' : undefined"
        >
          {{ link.label }}
        </a>
      </nav>

      <a href="#home" class="site-header__brand">{{ profile.brand }}</a>

      <div class="site-header__right">
        <nav class="site-header__nav" aria-label="More sections">
          <a
            v-for="link in rightLinks"
            :key="link.id"
            :href="`#${link.id}`"
            class="nav-link"
            :aria-current="active === link.id ? 'true' : undefined"
          >
            {{ link.label }}
          </a>
        </nav>
        <ThemeToggle />
      </div>
    </div>
    <div class="scallop--bottom" aria-hidden="true"></div>
  </header>
</template>