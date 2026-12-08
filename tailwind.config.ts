import type { Config } from 'tailwindcss'

// Colors point at CSS variables (see assets/css/main.css) so the
// whole site switches between light and dark by changing one class.
export default <Partial<Config>>{
  darkMode: 'class',
  content: [
    './components/**/*.{vue,ts}',
    './layouts/**/*.vue',
    './pages/**/*.vue',
    './app.vue'
  ],
  theme: {
    extend: {
      colors: {
        page: 'var(--bg-page)',
        card: 'var(--bg-card)',
        tint: 'var(--bg-tint)',
        band: 'var(--bg-band)',
        strong: 'var(--bg-strong)',
        footer: 'var(--bg-footer)',
        contact: 'var(--bg-contact)',
        navbar: 'var(--bg-navbar)',
        badge: 'var(--bg-badge)',
        ink: 'var(--text-primary)',
        muted: 'var(--text-secondary)',
        'on-strong': 'var(--text-on-strong)',
        'on-strong-soft': 'var(--text-on-strong-soft)',
        'on-band': 'var(--text-on-band)',
        'on-band-soft': 'var(--text-on-band-soft)',
        'on-footer': 'var(--text-on-footer)',
        'on-badge': 'var(--text-on-badge)',
        line: 'var(--border-strong)',
        'line-soft': 'var(--border-secondary)',
        jordy: '#8FB3E2',
        navy: '#1E2E4F',
        'blue-deep': '#31487A',
        lavender: '#D9E1F1',
        paper: '#F7F9FD'
      },
      fontFamily: {
        display: ['Fraunces', 'Georgia', 'serif'],
        sans: ['"DM Sans"', 'system-ui', 'sans-serif'],
        hand: ['Caveat', 'cursive']
      },
      boxShadow: {
        hard: '0 0.25rem 0 0 var(--border-strong)',
        'hard-lg': '0 0.5rem 0 0 var(--border-strong)'
      }
    }
  }
}
