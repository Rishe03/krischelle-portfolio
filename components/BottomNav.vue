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
</script>

<template>
  <nav class="bottom-nav" aria-label="Sections">
    <a
      v-for="tab in tabs"
      :key="tab.id"
      :href="`#${tab.id}`"
      class="bottom-nav__tab"
      :aria-label="tab.label"
      :aria-current="activeTab === tab.id ? 'true' : undefined"
    >
      <template v-if="activeTab === tab.id">
        <span class="bottom-nav__bump"></span>
        <span class="bottom-nav__circle">
          <AppIcon :name="tab.icon" />
        </span>
      </template>
      <AppIcon v-else :name="tab.icon" />
    </a>
  </nav>
</template>
