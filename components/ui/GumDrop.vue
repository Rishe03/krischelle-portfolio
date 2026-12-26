<script setup lang="ts">
// Decorative gumdrop. Its color comes from the CSS `color` of the class you pass in.
const props = withDefaults(defineProps<{ size?: number }>(), { size: 36 })
</script>

<template>
  <svg
    class="gumdrop"
    :style="{ width: props.size / 16 + 'rem', height: props.size / 16 + 'rem' }"
    viewBox="0 0 40 40"
    aria-hidden="true"
    focusable="false"
  >
    <ellipse cx="20" cy="23" rx="20" ry="17" fill="currentColor" />
    <ellipse cx="10" cy="15" rx="6" ry="3.6" fill="#fff" opacity="0.55" />
  </svg>
</template>
