// Removed manual Pinia registration because `@pinia/nuxt` module
// registers Pinia automatically. Keeping a no-op plugin here to
// avoid double-registration errors during runtime.

export default defineNuxtPlugin(() => {
  // Intentionally empty - Pinia is provided by @pinia/nuxt
})
