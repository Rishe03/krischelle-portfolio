<script setup lang="ts">
import { profile } from '~/data/profile'

const socials = [
  { label: 'GitHub', href: profile.github },
  { label: 'LinkedIn', href: profile.linkedin },
  { label: 'Facebook', href: profile.facebook }
]

// Copies the address, for visitors whose browser has no mail app set up.
const copyLabel = ref('Copy email')
let timer: ReturnType<typeof setTimeout> | undefined
const copyEmail = async () => {
  try {
    await navigator.clipboard.writeText(profile.email)
    copyLabel.value = 'Copied!'
  } catch {
    copyLabel.value = 'Copy blocked, select the address instead'
  }
  clearTimeout(timer)
  timer = setTimeout(() => (copyLabel.value = 'Copy email'), 2500)
}
onBeforeUnmount(() => clearTimeout(timer))
</script>

<template>
  <section id="contact" class="contact screen screen--center">
    <GumDrop :size="60" class="contact__gum--1" />
    <GumDrop :size="40" class="contact__gum--2" />
    <SparkleStar :size="56" class="contact__sparkle" />

    <div class="contact__card">
      <div class="scallop--top contact__scallops" aria-hidden="true"></div>
      <ScallopBadge
        :size="118"
        fill="var(--bg-badge)"
        text-color="var(--text-on-badge)"
        class="contact__badge"
        aria-hidden="true"
      >
        open to<br />work
      </ScallopBadge>

      <p class="contact__pill">Say hello</p>
      <h2 class="contact__title">Let's build<br />something sweet.</h2>
      <p class="contact__text">
        Have a project, an internship, or a question about my work? My inbox is open, and I usually
        reply within a day or two.
      </p>
      <a :href="`mailto:${profile.email}`" class="btn btn--solid contact__email">
        {{ profile.email }}
      </a>
      <ul class="contact__socials">
        <li>
          <button type="button" class="btn btn--outline btn--sm" @click="copyEmail">
            <span aria-live="polite">{{ copyLabel }}</span>
          </button>
        </li>
        <li v-for="social in socials" :key="social.label">
          <a
            :href="social.href"
            target="_blank"
            rel="noopener noreferrer"
            class="btn btn--outline btn--sm"
          >
            {{ social.label }}
          </a>
        </li>
      </ul>
    </div>
  </section>
</template>
