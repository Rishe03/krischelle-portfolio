<script setup lang="ts">
const facts = [
  { title: 'BS Information Technology', caption: 'Caraga State University' },
  { title: 'Frontend & UI/UX', caption: 'Design to code' },
  { title: 'Open to Work', caption: 'Internships & collabs' }
]
</script>

<template>
  <section id="about" class="about screen">
    <div class="about__copy">
      <h2 class="about__title">
        Krischelle Ann Mernilo
        <span class="about__role">BSIT Student</span>
      </h2>
      <p class="about__text">
        Hello, I am Krischelle Ann M. Mernilo, passionate about technology, web development, and
        continuous learning. I enjoy exploring new technologies, solving problems, and turning rough
        ideas into screens people can click through. I'm always eager to learn, grow, and turn ideas
        into meaningful projects.
      </p>
      <ul class="about__facts">
        <li v-for="fact in facts" :key="fact.title" class="about__fact card-hover">
          <p class="about__fact-title">{{ fact.title }}</p>
          <p class="about__fact-caption">{{ fact.caption }}</p>
        </li>
      </ul>
    </div>

    <div class="about__panel pattern-stripes-lg">
      <figure class="about__polaroid">
        <p class="about__tag">Human behind the code</p>
        <img
          class="about__photo"
          src="/images/me-about.jpg"
          alt="Krischelle smiling at the camera"
          width="280"
          height="300"
        />
        <figcaption class="about__caption">Nice to meet you!</figcaption>
      </figure>
      <GumDrop :size="44" class="about__gum--1" />
      <GumDrop :size="36" class="about__gum--2" />
      <GumDrop :size="32" class="about__gum--3" />
    </div>
  </section>
</template>
