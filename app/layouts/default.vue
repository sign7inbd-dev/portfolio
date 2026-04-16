<script setup lang="ts">
</script>

<template>
  <div class="min-h-screen bg-[#0f172a]">
    <AppHeader :links="navLinks" />
    <slot />
    <AppFooter />
  </div>
</template>
