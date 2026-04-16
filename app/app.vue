<script setup lang="ts">
const color = computed(() => '#0f172a')

useHead({
  meta: [
    { charset: 'utf-8' },
    { name: 'viewport', content: 'width=device-width, initial-scale=1' },
    { key: 'theme-color', name: 'theme-color', content: color }
  ],
  link: [
    { rel: 'icon', href: '/favicon.ico' }
  ],
  htmlAttrs: {
    lang: 'en',
    class: 'dark'
  }
})

useSeoMeta({
  title: 'Fox Resort Hotel',
  titleTemplate: '%s | Fox Resort Hotel',
  description: 'Luxury village resort with natural beauty. Experience the perfect blend of rustic charm and modern comfort at Fox Resort Hotel.',
  ogImage: '/images/hero-resort.jpg',
  twitterCard: 'summary_large_image',
  keywords: 'Fox Resort, village resort, nature hotel, luxury resort, rustic hotel, mountain retreat'
})
</script>

<template>
  <UApp class="bg-[#0f172a] min-h-screen">
    <NuxtLayout>
      <UMain class="relative">
        <NuxtPage />
      </UMain>
    </NuxtLayout>
  </UApp>
</template>
