<template>
  <div class="min-h-screen flex flex-col font-sans bg-background text-foreground">
    <AppHeader />
    <main class="flex-grow">
      <NuxtPage />
    </main>
    <AppFooter />
  </div>
</template>

<script setup>
import { useHead } from '#imports'

useHead({
  titleTemplate: (titleChunk) => {
    return titleChunk ? `${titleChunk} - Cozy Thrift Shop` : 'Cozy Thrift Shop';
  }
})
</script>
