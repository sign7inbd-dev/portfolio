<script setup lang="ts">
</script>

<template>
  <section class="py-20 lg:py-32 bg-gradient-to-b from-[#0a0f1a] to-[#0f172a] relative overflow-hidden">
    <!-- Background Decorations -->
    <div class="absolute inset-0 overflow-hidden">
      <div class="absolute top-1/4 -left-32 w-64 h-64 bg-[#ff7a00]/10 rounded-full blur-3xl" />
      <div class="absolute bottom-1/4 -right-32 w-64 h-64 bg-[#ff7a00]/10 rounded-full blur-3xl" />
    </div>

    <div class="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
      <Motion
        :initial="{ opacity: 0, y: 20 }"
        :visible-once="{ opacity: 1, y: 0 }"
        :transition="{ duration: 0.6 }"
      >
        <span class="text-[#ff7a00] text-sm font-semibold uppercase tracking-wider">Start Your Journey</span>
      </Motion>

      <Motion
        :initial="{ opacity: 0, y: 20 }"
        :visible-once="{ opacity: 1, y: 0 }"
        :transition="{ duration: 0.6, delay: 0.2 }"
      >
        <h2 class="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-white mt-4 mb-6 text-balance">
          Ready to Experience<br />
          <span class="text-[#ff7a00]">Nature&apos;s Luxury?</span>
        </h2>
      </Motion>

      <Motion
        :initial="{ opacity: 0, y: 20 }"
        :visible-once="{ opacity: 1, y: 0 }"
        :transition="{ duration: 0.6, delay: 0.4 }"
      >
        <p class="text-slate-400 text-lg mb-10 max-w-2xl mx-auto leading-relaxed text-pretty">
          Book your stay today and discover why Fox Resort is the ultimate destination for those seeking tranquility, adventure, and unforgettable memories.
        </p>
      </Motion>

      <Motion
        :initial="{ opacity: 0, y: 20 }"
        :visible-once="{ opacity: 1, y: 0 }"
        :transition="{ duration: 0.6, delay: 0.6 }"
      >
        <div class="flex flex-col sm:flex-row items-center justify-center gap-4">
          <NuxtLink
            to="/booking"
            class="px-10 py-4 bg-[#ff7a00] text-white font-semibold rounded-lg glow-button text-lg"
          >
            Book Now
          </NuxtLink>
          <NuxtLink
            to="/contact"
            class="px-10 py-4 border border-slate-600 text-white font-semibold rounded-lg hover:border-[#ff7a00] hover:text-[#ff7a00] transition-all text-lg"
          >
            Contact Us
          </NuxtLink>
        </div>
      </Motion>

      <!-- Trust Badges -->
      <Motion
        :initial="{ opacity: 0, y: 20 }"
        :visible-once="{ opacity: 1, y: 0 }"
        :transition="{ duration: 0.6, delay: 0.8 }"
      >
        <div class="mt-12 flex flex-wrap items-center justify-center gap-8 text-slate-500">
          <div class="flex items-center gap-2">
            <UIcon name="i-lucide-shield-check" class="text-[#ff7a00]" />
            <span class="text-sm">Secure Booking</span>
          </div>
          <div class="flex items-center gap-2">
            <UIcon name="i-lucide-credit-card" class="text-[#ff7a00]" />
            <span class="text-sm">Flexible Payment</span>
          </div>
          <div class="flex items-center gap-2">
            <UIcon name="i-lucide-calendar-x" class="text-[#ff7a00]" />
            <span class="text-sm">Free Cancellation</span>
          </div>
        </div>
      </Motion>
    </div>
  </section>
</template>
