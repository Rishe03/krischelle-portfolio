<script setup lang="ts">
import { experience, stack } from '~/data/experience'
</script>

<template>
  <section id="experience" class="experience screen screen--center">
    <div class="experience__inner">
      <div>
        <h2 class="section-title">Experience</h2>
        <p class="experience__subtitle">Where I study and where I've worked</p>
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
        <p class="experience__subtitle">What I build with</p>
        <dl class="experience__groups">
          <div v-for="item in stack" :key="item.group" class="experience__group">
            <dt class="experience__period">{{ item.group }}</dt>
            <dd class="experience__chips">
              <span v-for="tool in item.tools" :key="tool" class="chip">{{ tool }}</span>
            </dd>
          </div>
        </dl>
      </div>
    </div>
  </section>
</template>
