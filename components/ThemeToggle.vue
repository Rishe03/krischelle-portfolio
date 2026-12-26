<script setup lang="ts">
// System / Light / Dark switch. The choice is saved by @nuxtjs/color-mode.
const colorMode = useColorMode()

const options = [
  { value: 'system', label: 'Use system theme', icon: 'monitor' },
  { value: 'light', label: 'Use light theme', icon: 'sun' },
  { value: 'dark', label: 'Use dark theme', icon: 'moon' }
]

// The saved preference is only known in the browser, so wait until mounted
// before highlighting a button (avoids a server/client mismatch).
const mounted = ref(false)
onMounted(() => (mounted.value = true))
const isActive = (value: string) => mounted.value && colorMode.preference === value
</script>

<template>
  <div class="theme-toggle" role="radiogroup" aria-label="Color theme">
    <button
      v-for="option in options"
      :key="option.value"
      type="button"
      role="radio"
      class="theme-toggle__btn"
      :class="{ 'is-active': isActive(option.value) }"
      :aria-checked="isActive(option.value)"
      :aria-label="option.label"
      :title="option.label"
      @click="colorMode.preference = option.value"
    >
      <AppIcon :name="option.icon" :size="16" />
    </button>
  </div>
</template>
