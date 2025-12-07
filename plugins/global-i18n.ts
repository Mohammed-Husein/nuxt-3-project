export default defineNuxtPlugin(() => {
  const { dir, locale } = useI18n()
  
  const isRTL = computed(() => dir.value === 'rtl')
  
  return {
    provide: {
      dir,
      isRTL
    }
  }
})
