<script setup lang="ts">
import { projects } from '~/data/projects'
import { profile } from '~/data/profile'

// notebook punch holes along the top of the card (fewer on phones)
const holes = Array.from({ length: 26 }, (_, i) => i)
</script>

<template>
  <section id="projects" class="projects screen screen--center">
    <div class="projects__card">
      <div class="projects__holes" aria-hidden="true">
        <span v-for="i in holes" :key="i" class="projects__hole"></span>
      </div>

      <header class="projects__head">
        <p class="projects__eyebrow">a few things I've made</p>
        <h2 class="projects__title">On the shelf</h2>
      </header>

      <div class="projects__grid">
        <ProjectCard
          v-for="project in projects"
          :key="project.name"
          :project="project"
          :featured="project.status === 'Live'"
        />
      </div>

      <div class="projects__cta">
        <a :href="profile.github" target="_blank" rel="noopener noreferrer" class="btn btn--solid">
          See everything on GitHub
        </a>
      </div>
    </div>
  </section>
</template>
