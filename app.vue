<script setup lang="ts">
import { useI18n } from '~/composables/useI18n'
  import { Toaster } from 'vue-sonner'
  import 'vue-sonner/style.css'
  
  const { locale } = useI18n();
  const { $dir: dir, $isRTL: isRTL } = useNuxtApp();

  useHead({
    htmlAttrs: {
      lang: locale,
      dir: dir,
    },
  });
</script>

<template>
  <Toaster
    position="top-right"
    :duration="4000"
    close-button
    rich-colors
    
    :toast-options="{
      style: {
        zIndex: 999999
      }
    }"
  />
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>

<style>
[data-sonner-toaster] {
  z-index: 999999 !important;
  position: fixed !important;
}

[data-sonner-toast] {
  z-index: 999999 !important;
}
</style>
