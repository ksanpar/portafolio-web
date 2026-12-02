<script setup lang="ts">
import SiteFooter from '@/components/SiteFooter.vue'
</script>

<template>
  <div class="flex min-h-screen flex-col">
    <main class="flex-1"><RouterView /></main>
    <SiteFooter />
  </div>
</template>