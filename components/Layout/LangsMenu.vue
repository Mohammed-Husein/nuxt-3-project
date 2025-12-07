<script lang="ts" setup>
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
