import * as TablerIcons from '@tabler/icons-vue'

export default defineNuxtPlugin((nuxtApp) => {
  // Register all Tabler icons globally
  for (const [name, component] of Object.entries(TablerIcons)) {
    if (typeof component === 'object' && component !== null && 'name' in component) {
      nuxtApp.vueApp.component(name, component)
    }
  }
})