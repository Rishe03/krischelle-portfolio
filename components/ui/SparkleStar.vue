<script setup lang="ts">
// Decorative four-point sparkle. Its color comes from the CSS `color` of the class you pass in.
const props = withDefaults(defineProps<{ size?: number }>(), { size: 40 })
</script>

<template>
  <svg
    class="sparkle"
    :style="{ width: props.size / 16 + 'rem', height: props.size / 16 + 'rem' }"
    viewBox="0 0 24 24"
    aria-hidden="true"
    focusable="false"
  >
    <path
      d="M12 0C12.8 7 17 11.2 24 12C17 12.8 12.8 17 12 24C11.2 17 7 12.8 0 12C7 11.2 11.2 7 12 0Z"
      fill="currentColor"
    />
  </svg>
</template>
