import { useI18n } from '~/composables/useI18n'

export default defineNuxtPlugin(() => {
  const { locale, dir } = useI18n()

  watch(locale, (newLocale) => {
    if (process.client) {
      const direction = newLocale === 'ar' ? 'rtl' : 'ltr'
      document.documentElement.setAttribute('dir', direction)
      document.documentElement.setAttribute('lang', newLocale)
      localStorage.setItem('locale', newLocale)
    }
  })
})
