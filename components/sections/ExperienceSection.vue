<script setup lang="ts">
import { experience, stack } from '~/data/experience'
</script>

<template>
  <section id="experience" class="experience screen screen--center">
    <div class="experience__inner">
      <div>
        <h2 class="section-title">Experience</h2>
        <ul class="experience__list">
          <li v-for="item in experience" :key="item.role" class="experience__item">
            <p class="experience__period">{{ item.period }}</p>
            <div>
              <h3 class="experience__role">{{ item.role }}</h3>
              <p class="experience__org">{{ item.organization }}</p>
              <p class="experience__text">{{ item.description }}</p>
            </div>
          </li>
        </ul>
      </div>

      <div id="stack" class="experience__stack">
        <h2 class="section-title">Stack</h2>
        <ul class="experience__chips">
          <li v-for="tool in stack" :key="tool" class="chip">{{ tool }}</li>
          <li class="chip chip--dashed">+ learning</li>
        </ul>
      </div>
    </div>
  </section>
</template>
