export default defineNuxtConfig({
  compatibilityDate: '2024-11-01',
  devtools: { enabled: false },
  css: ['~/assets/styles/index.scss'],
  experimental: {
    viewTransition: true,
  },
  app: {
    head: {
      link: [{ rel: 'icon', type: 'image/svg+xml', href: '/favicon-tekture.svg' }],
    },
  },
  modules: ['@pinia/nuxt'],
})
