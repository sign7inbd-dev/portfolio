<script setup lang="ts">
const { global } = useAppConfig()
</script>

<template>
  <section class="relative min-h-screen flex items-center justify-center overflow-hidden">
    <!-- Background Image -->
    <div class="absolute inset-0">
      <NuxtImg
        src="/images/hero-resort.jpg"
        alt="Fox Resort Hotel"
        class="w-full h-full object-cover"
        loading="eager"
      />
      <div class="hero-overlay absolute inset-0" />
    </div>

    <!-- Content -->
    <div class="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-20">
      <Motion
        :initial="{ opacity: 0, y: 30 }"
        :animate="{ opacity: 1, y: 0 }"
        :transition="{ duration: 0.8, delay: 0.2 }"
      >
        <span class="inline-block px-4 py-2 bg-[#ff7a00]/20 border border-[#ff7a00]/30 rounded-full text-[#ff7a00] text-sm font-medium mb-6">
          Welcome to {{ global.name }}
        </span>
      </Motion>

      <Motion
        :initial="{ opacity: 0, y: 30 }"
        :animate="{ opacity: 1, y: 0 }"
        :transition="{ duration: 0.8, delay: 0.4 }"
      >
        <h1 class="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif font-bold text-white leading-tight mb-6 text-balance">
          Relax in Nature,<br />
          <span class="text-[#ff7a00]">Experience Luxury</span>
        </h1>
      </Motion>

      <Motion
        :initial="{ opacity: 0, y: 30 }"
        :animate="{ opacity: 1, y: 0 }"
        :transition="{ duration: 0.8, delay: 0.6 }"
      >
        <p class="text-lg sm:text-xl text-slate-300 max-w-2xl mx-auto mb-10 leading-relaxed text-pretty">
          Escape to a world where rustic charm meets modern elegance. Nestled in the heart of nature, Fox Resort offers an unforgettable retreat for the soul.
        </p>
      </Motion>

      <Motion
        :initial="{ opacity: 0, y: 30 }"
        :animate="{ opacity: 1, y: 0 }"
        :transition="{ duration: 0.8, delay: 0.8 }"
      >
        <div class="flex flex-col sm:flex-row items-center justify-center gap-4">
          <NuxtLink
            to="/booking"
            class="px-8 py-4 bg-[#ff7a00] text-white font-semibold rounded-lg glow-button text-lg"
          >
            Book Your Stay
          </NuxtLink>
          <NuxtLink
            to="/rooms"
            class="px-8 py-4 border border-white/30 text-white font-semibold rounded-lg hover:bg-white/10 transition-all text-lg"
          >
            Explore Rooms
          </NuxtLink>
        </div>
      </Motion>

      <!-- Stats -->
      <Motion
        :initial="{ opacity: 0, y: 30 }"
        :animate="{ opacity: 1, y: 0 }"
        :transition="{ duration: 0.8, delay: 1 }"
      >
        <div class="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 max-w-3xl mx-auto">
          <div class="text-center">
            <div class="text-3xl sm:text-4xl font-bold text-[#ff7a00]">50+</div>
            <div class="text-slate-400 text-sm mt-1">Luxury Rooms</div>
          </div>
          <div class="text-center">
            <div class="text-3xl sm:text-4xl font-bold text-[#ff7a00]">15+</div>
            <div class="text-slate-400 text-sm mt-1">Years Experience</div>
          </div>
          <div class="text-center">
            <div class="text-3xl sm:text-4xl font-bold text-[#ff7a00]">98%</div>
            <div class="text-slate-400 text-sm mt-1">Guest Satisfaction</div>
          </div>
          <div class="text-center">
            <div class="text-3xl sm:text-4xl font-bold text-[#ff7a00]">4.9</div>
            <div class="text-slate-400 text-sm mt-1">Star Rating</div>
          </div>
        </div>
      </Motion>
    </div>

    <!-- Scroll Indicator -->
    <div class="absolute bottom-8 left-1/2 transform -translate-x-1/2">
      <Motion
        :initial="{ opacity: 0 }"
        :animate="{ opacity: 1 }"
        :transition="{ duration: 0.8, delay: 1.2 }"
      >
        <div class="flex flex-col items-center text-slate-400">
          <span class="text-sm mb-2">Scroll to explore</span>
          <div class="w-6 h-10 border-2 border-slate-400 rounded-full flex justify-center">
            <div class="w-1.5 h-3 bg-[#ff7a00] rounded-full mt-2 animate-bounce" />
          </div>
        </div>
      </Motion>
    </div>
  </section>
</template>
