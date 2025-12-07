import ar from '../i18n/locales/ar.json'
import en from '../i18n/locales/en.json'

const messages = { ar, en }

export const useI18n = () => {
  const locale = useState<'ar' | 'en'>('locale', () => {
    if (process.client) {
      return (localStorage.getItem('locale') as 'ar' | 'en') || 'en'
    }
    return 'en'
  })

  const dir = computed(() => (locale.value === 'ar' ? 'rtl' : 'ltr'))
  const isRTL = computed(() => dir.value === 'rtl')

  const setLocale = (newLocale: 'ar' | 'en') => {
    locale.value = newLocale
    if (process.client) {
      localStorage.setItem('locale', newLocale)
    }
  }

  const t = (key: string) => {
    const keys = key.split('.')
    let value: any = messages[locale.value]
    for (const k of keys) {
      value = value?.[k]
    }
    return value || key
  }

  return { locale, setLocale, t, dir, isRTL }
}
