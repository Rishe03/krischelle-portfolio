<script setup lang="ts">
// A sticker with a scalloped (wavy) edge. Put the text in the default slot.
const props = withDefaults(
  defineProps<{ size?: number; fill?: string; textColor?: string }>(),
  { size: 124, fill: 'var(--jordy)', textColor: 'var(--navy)' }
)

// 16 bumps: alternate between the outer and inner radius around a circle
const points = computed(() => {
  const count = 16
  const pts: string[] = []
  for (let i = 0; i < count * 2; i++) {
    const r = i % 2 === 0 ? 50 : 45
    const a = (i * Math.PI) / count - Math.PI / 2
    pts.push(`${(50 + r * Math.cos(a)).toFixed(2)},${(50 + r * Math.sin(a)).toFixed(2)}`)
  }
  return pts.join(' ')
})
</script>

<template>
  <!-- the parent passes a class to place the sticker (position, rotation) -->
  <div :style="{ width: props.size / 16 + 'rem', height: props.size / 16 + 'rem' }">
    <div class="scallop-badge">
      <svg class="scallop-badge__shape" viewBox="0 0 100 100" aria-hidden="true">
        <polygon :points="points" :style="{ fill: props.fill }" />
      </svg>
      <span class="scallop-badge__text" :style="{ color: props.textColor }">
        <slot />
      </span>
    </div>
  </div>
</template>
