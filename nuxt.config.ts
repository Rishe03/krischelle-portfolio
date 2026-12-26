// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2024-11-01',
  devtools: { enabled: false },
  modules: ['@nuxtjs/color-mode'],
  // register components by file name, without the folder name as a prefix
  components: [{ path: '~/components', pathPrefix: false }],
  css: [
    '~/assets/css/tokens.css',
    '~/assets/css/base.css',
    '~/assets/css/components.css',
    '~/assets/css/layout.css',
    '~/assets/css/hero.css',
    '~/assets/css/about.css',
    '~/assets/css/projects.css',
    '~/assets/css/experience.css',
    '~/assets/css/certifications.css',
    '~/assets/css/recommendations.css',
    '~/assets/css/contact.css'
  ],
  colorMode: {
    classSuffix: '',
    preference: 'system',
    fallback: 'light',
    storageKey: 'portfolio-theme'
  },
  app: {
    head: {
      htmlAttrs: { lang: 'en' },
      title: 'Krischelle Ann Mernilo | Portfolio',
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        {
          name: 'description',
          content:
            'Portfolio of Krischelle Ann Mernilo, a BSIT student building web apps with Nuxt, React, and Python.'
        },
        { property: 'og:title', content: 'Krischelle Ann Mernilo | Portfolio' },
        {
          property: 'og:description',
          content: 'Projects, experience, certifications, and ways to get in touch.'
        },
        { property: 'og:type', content: 'website' },
        { name: 'theme-color', content: '#D9E1F1' }
      ],
      link: [
        {
          rel: 'icon',
          href: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'></text></svg>"
        },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Caveat:wght@700&family=DM+Sans:ital,wght@0,400;0,500;0,700;1,400&family=Fraunces:opsz,wght@9..144,400;9..144,600&display=swap'
        }
      ]
    }
  }
})
