<template>
  <section id="home" class="hero pattern-grid screen screen--center">
    <div class="hero__inner">
      <div class="hero__copy">
        <h1 class="hero__title">Hi, I'm Krischelle.<br />Welcome to my<br />PORTFOLIO</h1>
        <p class="hero__text">
          Thanks for stopping by! Get to know me better and feel free to look around and see the
          projects, designs, and ideas I've been working on.
        </p>
        <div class="hero__actions">
          <a href="#projects" class="btn btn--solid">See my projects</a>
          <a href="#contact" class="btn btn--outline">Say hello</a>
        </div>
      </div>

      <div class="hero__art-wrap">
        <div class="hero__art">
          <div class="hero__stripes pattern-stripes-sm" aria-hidden="true"></div>

          <div class="hero__window">
            <div class="hero__bar">
              <span class="hero__dot hero__dot--1"></span>
              <span class="hero__dot hero__dot--2"></span>
              <span class="hero__dot hero__dot--3"></span>
              <span class="hero__url">krischelle.vercel.app</span>
            </div>
            <img
              class="hero__photo"
              src="/images/me-hero.jpg"
              alt="Portrait of Krischelle"
              width="299"
              height="376"
            />
            <a href="#about" class="hero__view">View Profile</a>
            <SparkleStar :size="40" class="hero__sparkle--window" />
          </div>

          <ScallopBadge :size="124" class="hero__badge">BSIT<br />student</ScallopBadge>
          <p class="hero__note">catch me<br />if you code!</p>
          <GumDrop :size="38" class="hero__gum--1" />
          <GumDrop :size="30" class="hero__gum--2" />
          <SparkleStar :size="40" class="hero__sparkle--1" />
          <SparkleStar :size="40" class="hero__sparkle--2" />
        </div>
      </div>
    </div>
  </section>
</template>
