<script setup lang="ts">
import type { Project } from '~/data/projects'

const props = defineProps<{ project: Project; featured?: boolean }>()
const isLive = computed(() => props.project.status === 'Live')
</script>

<template>
  <article class="project-card" :class="{ 'project-card--featured': featured }">
    <span class="project-card__status" :class="{ 'project-card__status--live': isLive }">
      {{ project.status }}
    </span>
    <img
      class="project-card__image"
      :src="project.image"
      :alt="project.imageAlt"
      width="60"
      height="60"
    />
    <h3 class="project-card__name">{{ project.name }}</h3>
    <p class="project-card__tags">{{ project.tags }}</p>
    <p class="project-card__text">{{ project.description }}</p>
    <a
      class="btn btn--sm project-card__link"
      :href="project.href"
      target="_blank"
      rel="noopener noreferrer"
    >
      {{ project.linkLabel }}
    </a>
  </article>
</template>
