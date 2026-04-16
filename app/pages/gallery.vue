<script setup lang="ts">
useSeoMeta({
  title: 'Gallery',
  description: 'Explore the beauty of Fox Resort through our gallery. View stunning photos of our rooms, nature surroundings, and resort amenities.',
})

const categories = ['All', 'Rooms', 'Nature', 'Dining', 'Activities']
const activeCategory = ref('All')

const images = [
  { src: '/images/hero-resort.jpg', alt: 'Fox Resort Overview', category: 'Nature' },
  { src: '/images/room-deluxe.jpg', alt: 'Deluxe Room', category: 'Rooms' },
  { src: '/images/room-family.jpg', alt: 'Family Room', category: 'Rooms' },
  { src: '/images/room-cottage.jpg', alt: 'Private Cottage', category: 'Rooms' },
  { src: '/images/activity-pool.jpg', alt: 'Infinity Pool', category: 'Activities' },
  { src: '/images/activity-campfire.jpg', alt: 'Campfire Night', category: 'Activities' },
  { src: '/images/activity-nature.jpg', alt: 'Nature Walk', category: 'Nature' },
  { src: '/images/activity-spa.jpg', alt: 'Spa Treatment', category: 'Activities' },
  { src: '/images/gallery-1.jpg', alt: 'Aerial View', category: 'Nature' },
  { src: '/images/gallery-2.jpg', alt: 'Resort Restaurant', category: 'Dining' },
  { src: '/images/gallery-3.jpg', alt: 'Sunrise Valley', category: 'Nature' },
  { src: '/images/gallery-4.jpg', alt: 'Room Balcony', category: 'Rooms' }
]

const filteredImages = computed(() => {
  if (activeCategory.value === 'All') return images
  return images.filter(img => img.category === activeCategory.value)
})

const lightboxOpen = ref(false)
const currentImageIndex = ref(0)

function openLightbox(index: number) {
  currentImageIndex.value = index
  lightboxOpen.value = true
}

function closeLightbox() {
  lightboxOpen.value = false
}

function nextImage() {
  currentImageIndex.value = (currentImageIndex.value + 1) % filteredImages.value.length
}

function prevImage() {
  currentImageIndex.value = (currentImageIndex.value - 1 + filteredImages.value.length) % filteredImages.value.length
}
</script>

<template>
  <div class="bg-[#0f172a] min-h-screen pt-24">
    <!-- Page Header -->
    <section class="py-16 lg:py-20">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <Motion
          :initial="{ opacity: 0, y: 20 }"
          :animate="{ opacity: 1, y: 0 }"
          :transition="{ duration: 0.6 }"
        >
          <span class="text-[#ff7a00] text-sm font-semibold uppercase tracking-wider">Photo Gallery</span>
          <h1 class="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold text-white mt-4 text-balance">
            Explore Our Resort
          </h1>
          <p class="text-slate-400 mt-6 max-w-2xl mx-auto text-lg leading-relaxed text-pretty">
            Take a visual journey through Fox Resort and discover the beauty that awaits you.
          </p>
        </Motion>
      </div>
    </section>

    <!-- Category Filter -->
    <section class="pb-10">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Motion
          :initial="{ opacity: 0, y: 20 }"
          :animate="{ opacity: 1, y: 0 }"
          :transition="{ duration: 0.6, delay: 0.2 }"
        >
          <div class="flex flex-wrap justify-center gap-3">
            <button
              v-for="category in categories"
              :key="category"
              class="px-6 py-2.5 rounded-full font-medium transition-all"
              :class="activeCategory === category
                ? 'bg-[#ff7a00] text-white'
                : 'bg-slate-800/50 text-slate-400 hover:bg-slate-800 hover:text-white'"
              @click="activeCategory = category"
            >
              {{ category }}
            </button>
          </div>
        </Motion>
      </div>
    </section>

    <!-- Gallery Grid -->
    <section class="pb-20 lg:pb-32">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <Motion
            v-for="(image, index) in filteredImages"
            :key="image.src"
            :initial="{ opacity: 0, scale: 0.9 }"
            :visible-once="{ opacity: 1, scale: 1 }"
            :transition="{ duration: 0.4, delay: index * 0.1 }"
          >
            <div
              class="relative group rounded-2xl overflow-hidden cursor-pointer aspect-[4/3]"
              @click="openLightbox(index)"
            >
              <NuxtImg
                :src="image.src"
                :alt="image.alt"
                class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div class="absolute inset-0 bg-[#0f172a]/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <div class="text-center">
                  <div class="w-14 h-14 rounded-full bg-[#ff7a00] flex items-center justify-center mx-auto mb-3">
                    <UIcon name="i-lucide-zoom-in" class="text-white text-xl" />
                  </div>
                  <p class="text-white font-medium">{{ image.alt }}</p>
                  <span class="text-slate-400 text-sm">{{ image.category }}</span>
                </div>
              </div>
            </div>
          </Motion>
        </div>
      </div>
    </section>

    <!-- Lightbox Modal -->
    <Teleport to="body">
      <Transition name="fade">
        <div
          v-if="lightboxOpen"
          class="fixed inset-0 z-50 bg-black/95 flex items-center justify-center"
          @click.self="closeLightbox"
        >
          <!-- Close Button -->
          <button
            class="absolute top-6 right-6 w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors"
            @click="closeLightbox"
          >
            <UIcon name="i-lucide-x" class="text-2xl" />
          </button>

          <!-- Previous Button -->
          <button
            class="absolute left-6 w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors"
            @click="prevImage"
          >
            <UIcon name="i-lucide-chevron-left" class="text-2xl" />
          </button>

          <!-- Image -->
          <div class="max-w-5xl mx-auto px-16">
            <NuxtImg
              :src="filteredImages[currentImageIndex].src"
              :alt="filteredImages[currentImageIndex].alt"
              class="max-h-[80vh] w-auto rounded-lg"
            />
            <div class="text-center mt-4">
              <p class="text-white font-medium text-lg">{{ filteredImages[currentImageIndex].alt }}</p>
              <span class="text-slate-500 text-sm">{{ currentImageIndex + 1 }} / {{ filteredImages.length }}</span>
            </div>
          </div>

          <!-- Next Button -->
          <button
            class="absolute right-6 w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors"
            @click="nextImage"
          >
            <UIcon name="i-lucide-chevron-right" class="text-2xl" />
          </button>
        </div>
      </Transition>
    </Teleport>
  </div>
</template>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
