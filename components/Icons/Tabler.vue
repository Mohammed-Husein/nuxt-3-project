<template>
  <component :is="iconComponent" v-bind="$attrs" />
</template>

<script setup lang="ts">
  import * as TablerIcons from "@tabler/icons-vue";

  const props = defineProps<{
    name: string;
  }>();

  const iconComponent = computed(() => {
    const iconName = props.name.charAt(0).toUpperCase() + props.name.slice(1);
    return (TablerIcons as any)[`Icon${iconName}`] || null;
  });
</script>
