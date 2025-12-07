<script setup lang="ts">


const modelValue = defineModel<boolean>({ required: true });

</script>

<template>
  <v-dialog v-model="modelValue" class="w-full md:w-3/4 lg:w-1/2">
    
    <v-card class="rounded-xl !py-5 sm:!py-10 px-5 sm:px-6">
  
<v-card-title>Login</v-card-title>
    </v-card>
  </v-dialog>
</template>
