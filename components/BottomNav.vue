<script setup lang="ts">
// Fixed tab bar for phones. The raised circle marks the section in view.
const tabs = [
  { label: 'Home', id: 'home', icon: 'home' },
  { label: 'About', id: 'about', icon: 'user' },
  { label: 'Projects', id: 'projects', icon: 'folder' },
  { label: 'Experience', id: 'experience', icon: 'briefcase' },
  { label: 'Certifications', id: 'certifications', icon: 'award' },
  { label: 'Contact', id: 'contact', icon: 'mail' }
]

const current = useActiveSection([
  'home',
  'about',
  'projects',
  'experience',
  'certifications',
  'recommendations',
  'contact'
])

// "Recommendations" lives under the Certifications tab
const activeTab = computed(() =>
  current.value === 'recommendations' ? 'certifications' : current.value
)
const activeIndex = computed(() => tabs.findIndex((tab) => tab.id === activeTab.value))
</script>

<template>
  <nav class="bottom-nav" aria-label="Sections" :style="{ '--tab': activeIndex }">
    <!-- one circle that slides to the tab in view -->
    <span class="bottom-nav__slider" aria-hidden="true">
      <span class="bottom-nav__bump"></span>
      <span class="bottom-nav__circle"></span>
    </span>
    <a
      v-for="tab in tabs"
      :key="tab.id"
      :href="`#${tab.id}`"
      class="bottom-nav__tab"
      :aria-label="tab.label"
      :aria-current="activeTab === tab.id ? 'true' : undefined"
    >
      <span class="bottom-nav__icon">
        <AppIcon :name="tab.icon" />
      </span>
    </a>
  </nav>
</template>
