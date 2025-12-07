<script lang="ts" setup>
import { useI18n } from '~/composables/useI18n';
  const { locale, setLocale } = useI18n();

  const toggleLanguage = () => {
    setLocale(locale.value === 'ar' ? 'en' : 'ar');
  };
</script>

<template>
  <button @click="toggleLanguage" class="flex gap-1">
    <span class="font-bold">{{ locale === 'ar' ? 'EN' : 'AR' }}</span>
  </button>
</template>
