<script setup lang="ts">
const activities = [
  {
    name: 'Infinity Pool',
    description: 'Swim with a view overlooking the majestic mountain valley.',
    image: '/images/activity-pool.jpg',
    icon: 'i-lucide-waves'
  },
  {
    name: 'Campfire Nights',
    description: 'Gather around the fire under the stars for unforgettable evenings.',
    image: '/images/activity-campfire.jpg',
    icon: 'i-lucide-flame'
  },
  {
    name: 'Nature Walks',
    description: 'Explore scenic trails through pristine forests and meadows.',
    image: '/images/activity-nature.jpg',
    icon: 'i-lucide-trees'
  },
  {
    name: 'Spa & Wellness',
    description: 'Rejuvenate your body and mind with our premium spa treatments.',
    image: '/images/activity-spa.jpg',
    icon: 'i-lucide-sparkles'
  }
]
</script>

<template>
  <section class="py-20 lg:py-32 bg-gradient-to-b from-[#0f172a] to-[#0a0f1a]">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <!-- Section Header -->
      <div class="text-center mb-16">
        <Motion
          :initial="{ opacity: 0, y: 20 }"
          :visible-once="{ opacity: 1, y: 0 }"
          :transition="{ duration: 0.6 }"
        >
          <span class="text-[#ff7a00] text-sm font-semibold uppercase tracking-wider">Experiences</span>
          <h2 class="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-white mt-3 text-balance">
            Resort Activities
          </h2>
          <p class="text-slate-400 mt-4 max-w-2xl mx-auto text-pretty">
            Create lasting memories with our curated selection of activities designed for relaxation and adventure.
          </p>
        </Motion>
      </div>

      <!-- Activities Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
        <Motion
          v-for="(activity, index) in activities"
          :key="activity.name"
          :initial="{ opacity: 0, y: 30 }"
          :visible-once="{ opacity: 1, y: 0 }"
          :transition="{ duration: 0.6, delay: index * 0.15 }"
        >
          <div class="relative group rounded-2xl overflow-hidden h-72 lg:h-80">
            <!-- Background Image -->
            <NuxtImg
              :src="activity.image"
              :alt="activity.name"
              class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />

            <!-- Overlay -->
            <div class="absolute inset-0 bg-gradient-to-t from-[#0f172a] via-[#0f172a]/50 to-transparent" />

            <!-- Content -->
            <div class="absolute inset-0 p-6 lg:p-8 flex flex-col justify-end">
              <div class="flex items-center gap-3 mb-3">
                <div class="w-12 h-12 rounded-full bg-[#ff7a00]/20 border border-[#ff7a00]/30 flex items-center justify-center">
                  <UIcon :name="activity.icon" class="text-[#ff7a00] text-xl" />
                </div>
                <h3 class="text-xl lg:text-2xl font-semibold text-white">{{ activity.name }}</h3>
              </div>
              <p class="text-slate-300 text-sm lg:text-base leading-relaxed">{{ activity.description }}</p>
            </div>
          </div>
        </Motion>
      </div>
    </div>
  </section>
</template>
