<script setup lang="ts">
import { recommendations } from '~/data/recommendations'
</script>

<template>
  <section id="recommendations" class="recs screen screen--center">
    <div class="recs__inner">
      <h2 class="section-title section-title--lg recs__title">Kind words</h2>
      <p class="recs__subtitle">What people say about my projects</p>
      <ul class="recs__list">
        <li v-for="rec in recommendations" :key="rec.name" class="rec-card card-hover">
          <figure class="rec-card__figure">
            <span class="rec-card__mark" aria-hidden="true">&ldquo;</span>
            <blockquote class="rec-card__quote">{{ rec.quote }}</blockquote>
            <figcaption class="rec-card__person">
              <span class="rec-card__avatar" aria-hidden="true">{{ rec.initials }}</span>
              <span>
                <span class="rec-card__name">{{ rec.name }}</span>
                <span class="rec-card__role">{{ rec.role }}</span>
              </span>
            </figcaption>
          </figure>
        </li>
      </ul>
    </div>
  </section>
</template>
