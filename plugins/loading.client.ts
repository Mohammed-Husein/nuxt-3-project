import { useLoading } from '~/composables/useLoading'

export default defineNuxtPlugin((nuxtApp) => {
  const { startLoading , stopLoading } = useLoading();
    // navigation in pages

  // Hook into router navigation
  nuxtApp.hook('page:start', () => {
    startLoading(500);
  })

//   Hook when finish setup
  nuxtApp.hook('page:finish', () => { 
    stopLoading();
  })
})
