<script setup lang="ts">
import { profile } from '~/data/profile'
const year = new Date().getFullYear()
</script>

<template>
  <footer class="site-footer">
    <p>© {{ year }} {{ profile.name }}</p>
    <p>Designed in Figma, built with Nuxt, hosted on Vercel</p>
  </footer>
</template>
