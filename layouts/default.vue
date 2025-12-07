<script setup lang="ts">
  const route = useRoute();

  const loginDialog = ref(route.query["dialog-open"] === "true");

  const openLogin = () => {
    loginDialog.value = true;
  };
</script>

<template>
  <div class="min-h-screen flex flex-col">
    <!-- Trigger Login Dialog -->
    <LayoutNavbar @open-login="openLogin" />
    <main class="flex-1 w-full">
      <slot />
    </main>
    <LayoutFooter @open-login="openLogin" />

    <!-- Global login dialog -->
    <LoginDialog v-model="loginDialog" />
  </div>
</template>
