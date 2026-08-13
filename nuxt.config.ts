// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: ['@nuxtjs/tailwindcss', '@nuxtjs/i18n'],
  i18n: {
    langDir: '../locales',
    strategy: 'prefix_except_default',
    locales: [
      { code: 'ua', language: 'uk-UA', file: 'ua.json' },
      { code: 'ru', language: 'ru-RU', file: 'ru.json' }
    ],
    defaultLocale: 'ua',
  }
})