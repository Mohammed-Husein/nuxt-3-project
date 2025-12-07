import { useI18n } from '~/composables/useI18n'

export const useDirection = () => {
  const { locale } = useI18n()
  
  const direction = computed(() => {
    return locale.value === 'ar' ? 'rtl' : 'ltr'
  })

  const isRTL = computed(() => direction.value === 'rtl')

  const textAlign = computed(() => {
    return isRTL.value ? 'text-right' : 'text-left'
  })

  const flexDirection = computed(() => {
    return isRTL.value ? 'flex-row-reverse' : 'flex-row'
  })

  const marginStart = computed(() => {
    return isRTL.value ? 'mr' : 'ml'
  })

  const marginEnd = computed(() => {
    return isRTL.value ? 'ml' : 'mr'
  })

  const paddingStart = computed(() => {
    return isRTL.value ? 'pr' : 'pl'
  })

  const paddingEnd = computed(() => {
    return isRTL.value ? 'pl' : 'pr'
  })

  return {
    direction: readonly(direction),
    isRTL,
    textAlign,
    flexDirection,
    marginStart,
    marginEnd,
    paddingStart,
    paddingEnd
  }
}
