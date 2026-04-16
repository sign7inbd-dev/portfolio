<script setup lang="ts">
import type { NavigationMenuItem } from '@nuxt/ui'

defineProps<{
  links: NavigationMenuItem[]
}>()

const isScrolled = ref(false)

onMounted(() => {
  window.addEventListener('scroll', () => {
    isScrolled.value = window.scrollY > 50
  })
})
</script>

<template>
  <header
    class="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
    :class="isScrolled ? 'bg-[#0f172a]/95 backdrop-blur-md shadow-lg shadow-black/20' : 'bg-transparent'"
  >
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex items-center justify-between h-16 sm:h-20">
        <!-- Logo -->
        <NuxtLink to="/" class="flex items-center gap-2">
          <div class="w-10 h-10 rounded-full bg-gradient-to-br from-[#ff7a00] to-[#ea580c] flex items-center justify-center">
            <span class="text-white font-serif font-bold text-lg">F</span>
          </div>
          <span class="text-white font-serif text-xl hidden sm:block">Fox Resort</span>
        </NuxtLink>

        <!-- Desktop Navigation -->
        <nav class="hidden md:flex items-center gap-1">
          <NuxtLink
            v-for="link in links"
            :key="link.to"
            :to="link.to"
            class="px-4 py-2 text-sm font-medium text-slate-300 hover:text-[#ff7a00] transition-colors rounded-lg hover:bg-white/5"
          >
            {{ link.label }}
          </NuxtLink>
          <NuxtLink
            to="/booking"
            class="ml-4 px-6 py-2.5 bg-[#ff7a00] text-white text-sm font-semibold rounded-lg glow-button"
          >
            Book Now
          </NuxtLink>
        </nav>

        <!-- Mobile Menu Button -->
        <UButton
          icon="i-lucide-menu"
          color="neutral"
          variant="ghost"
          class="md:hidden text-white"
          size="lg"
          aria-label="Open menu"
        />
      </div>
    </div>
  </header>
</template>
