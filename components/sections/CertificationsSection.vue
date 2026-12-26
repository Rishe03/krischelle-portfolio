<script setup lang="ts">
import { certifications } from '~/data/certifications'
</script>

<template>
  <section id="certifications" class="certs screen screen--center">
    <div class="certs__inner">
      <h2 class="section-title section-title--lg">Certifications</h2>
      <ul class="certs__list">
        <li
          v-for="cert in certifications"
          :key="cert.title + cert.issuer"
          class="cert-card card-hover"
        >
          <img
            class="cert-card__image"
            :src="cert.image"
            :alt="`${cert.issuer.split(',')[0]} logo`"
            width="92"
            height="92"
          />
          <h3 class="cert-card__title">{{ cert.title }}</h3>
          <p class="cert-card__issuer">{{ cert.issuer }}</p>
          <p class="cert-card__id">Credential ID: {{ cert.credential }}</p>
          <a
            class="btn btn--outline btn--sm cert-card__verify"
            :href="cert.href"
            target="_blank"
            rel="noopener noreferrer"
          >
            Verify
          </a>
        </li>
      </ul>
    </div>
  </section>
</template>
