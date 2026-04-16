<script setup lang="ts">
const rooms = [
  {
    name: 'Deluxe Room',
    description: 'Elegant comfort with panoramic forest views and premium amenities.',
    price: '$199',
    image: '/images/room-deluxe.jpg',
    features: ['King Bed', 'Forest View', 'Fireplace', 'Mini Bar']
  },
  {
    name: 'Family Room',
    description: 'Spacious accommodation perfect for family getaways and memorable moments.',
    price: '$299',
    image: '/images/room-family.jpg',
    features: ['Two Queen Beds', 'Living Area', 'Mountain View', 'Kids Corner']
  },
  {
    name: 'Private Cottage',
    description: 'Your own secluded retreat surrounded by nature and tranquility.',
    price: '$449',
    image: '/images/room-cottage.jpg',
    features: ['Private Deck', 'Hot Tub', 'Kitchen', 'Garden']
  }
]
</script>

<template>
  <section class="py-20 lg:py-32 bg-[#0f172a]">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <!-- Section Header -->
      <div class="text-center mb-16">
        <Motion
          :initial="{ opacity: 0, y: 20 }"
          :visible-once="{ opacity: 1, y: 0 }"
          :transition="{ duration: 0.6 }"
        >
          <span class="text-[#ff7a00] text-sm font-semibold uppercase tracking-wider">Accommodations</span>
          <h2 class="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-white mt-3 text-balance">
            Our Luxury Rooms
          </h2>
          <p class="text-slate-400 mt-4 max-w-2xl mx-auto text-pretty">
            Each room is thoughtfully designed to provide the perfect balance of rustic charm and modern comfort.
          </p>
        </Motion>
      </div>

      <!-- Room Cards -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <Motion
          v-for="(room, index) in rooms"
          :key="room.name"
          :initial="{ opacity: 0, y: 30 }"
          :visible-once="{ opacity: 1, y: 0 }"
          :transition="{ duration: 0.6, delay: index * 0.2 }"
        >
          <div class="resort-card rounded-2xl overflow-hidden group">
            <!-- Image -->
            <div class="relative h-64 overflow-hidden">
              <NuxtImg
                :src="room.image"
                :alt="room.name"
                class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div class="absolute top-4 right-4 px-4 py-2 bg-[#ff7a00] rounded-full">
                <span class="text-white font-bold">{{ room.price }}</span>
                <span class="text-white/80 text-sm">/night</span>
              </div>
            </div>

            <!-- Content -->
            <div class="p-6">
              <h3 class="text-xl font-semibold text-white mb-2">{{ room.name }}</h3>
              <p class="text-slate-400 text-sm mb-4 leading-relaxed">{{ room.description }}</p>

              <!-- Features -->
              <div class="flex flex-wrap gap-2 mb-6">
                <span
                  v-for="feature in room.features"
                  :key="feature"
                  class="px-3 py-1 bg-slate-800/50 rounded-full text-slate-300 text-xs"
                >
                  {{ feature }}
                </span>
              </div>

              <NuxtLink
                to="/booking"
                class="flex items-center justify-center gap-2 w-full py-3 border border-[#ff7a00] text-[#ff7a00] rounded-lg hover:bg-[#ff7a00] hover:text-white transition-all font-medium"
              >
                Book Now
                <UIcon name="i-lucide-arrow-right" />
              </NuxtLink>
            </div>
          </div>
        </Motion>
      </div>

      <!-- View All Link -->
      <div class="text-center mt-12">
        <NuxtLink
          to="/rooms"
          class="inline-flex items-center gap-2 text-[#ff7a00] hover:text-white transition-colors font-medium"
        >
          View All Rooms
          <UIcon name="i-lucide-arrow-right" />
        </NuxtLink>
      </div>
    </div>
  </section>
</template>
