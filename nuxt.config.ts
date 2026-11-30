// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: ['@nuxt/fonts', '@nuxt/image'],
  fonts: {
    provider: 'google',
    families: [
      { name: 'Inter', weights: [400, 500, 600, 700, 800, 900] }
    ]
  },
  
  css: [
    '~/assets/reset.css',
    '~/assets/style.css',
    '~/assets/css/main.css'
  ],
  ssr: true,
  nitro: {
    static: true,
    prerender: {
      failOnError: false,
      routes: [
        '/web',
        '/services',
        '/services/web-development',
        '/services/mobile-apps',
        '/services/ui-ux-design',
        '/services/seo-marketing',
        '/services/technical-support',
        '/services/consulting'
      ]
    }
  },
  app: {
    baseURL: '/promotion/',
    buildAssetsDir: '/assets/',
    head: {
      title: 'Разработка сайтов и приложений — AppWeb',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: 'Сайты и мобильные приложения под ключ: прототип за 5 дней, запуск от 3 недель, поддержка после сдачи.' }
      ],
      link: [
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' }
      ]
    }
  }
})