<script setup lang="ts">
useSeoMeta({
  title: 'Our Rooms',
  description: 'Explore our luxury rooms and cottages at Fox Resort. From elegant deluxe rooms to private cottages, find your perfect retreat.',
})

const rooms = [
  {
    id: 'deluxe',
    name: 'Deluxe Room',
    description: 'Our Deluxe Room offers an elegant retreat with panoramic forest views. Featuring a plush king-size bed, premium bedding, and a cozy fireplace, this room is perfect for couples seeking comfort and romance.',
    price: 199,
    size: '45 sqm',
    capacity: '2 Adults',
    bed: 'King Bed',
    image: '/images/room-deluxe.jpg',
    features: [
      'Panoramic Forest View',
      'King-Size Bed',
      'Cozy Fireplace',
      'Mini Bar',
      'Premium Toiletries',
      'Smart TV',
      'High-Speed WiFi',
      'Room Service'
    ],
    amenities: [
      { icon: 'i-lucide-bed-double', label: 'King Bed' },
      { icon: 'i-lucide-mountain', label: 'Forest View' },
      { icon: 'i-lucide-flame', label: 'Fireplace' },
      { icon: 'i-lucide-wine', label: 'Mini Bar' }
    ]
  },
  {
    id: 'family',
    name: 'Family Room',
    description: 'Perfect for family getaways, our spacious Family Room features two queen beds, a comfortable living area, and stunning mountain views. Kids will love the dedicated play corner.',
    price: 299,
    size: '65 sqm',
    capacity: '4 Adults + 2 Children',
    bed: 'Two Queen Beds',
    image: '/images/room-family.jpg',
    features: [
      'Mountain View',
      'Two Queen Beds',
      'Living Area',
      'Kids Corner',
      'Connecting Room Available',
      'Smart TV',
      'High-Speed WiFi',
      'Room Service'
    ],
    amenities: [
      { icon: 'i-lucide-bed-double', label: '2 Queen Beds' },
      { icon: 'i-lucide-mountain', label: 'Mountain View' },
      { icon: 'i-lucide-sofa', label: 'Living Area' },
      { icon: 'i-lucide-baby', label: 'Kids Corner' }
    ]
  },
  {
    id: 'cottage',
    name: 'Private Cottage',
    description: 'Experience ultimate privacy in our secluded cottage surrounded by nature. Features a private deck, outdoor hot tub, full kitchen, and a beautiful garden. Your own piece of paradise.',
    price: 449,
    size: '120 sqm',
    capacity: '4 Adults',
    bed: 'King Bed + Sofa Bed',
    image: '/images/room-cottage.jpg',
    features: [
      'Private Garden',
      'Outdoor Hot Tub',
      'Full Kitchen',
      'Private Deck',
      'BBQ Grill',
      'Living Room',
      'High-Speed WiFi',
      'Daily Housekeeping'
    ],
    amenities: [
      { icon: 'i-lucide-home', label: 'Private Cottage' },
      { icon: 'i-lucide-bath', label: 'Hot Tub' },
      { icon: 'i-lucide-utensils', label: 'Kitchen' },
      { icon: 'i-lucide-trees', label: 'Garden' }
    ]
  }
]

const selectedRoom = ref<string | null>(null)

function openRoom(roomId: string) {
  selectedRoom.value = roomId
}

function closeRoom() {
  selectedRoom.value = null
}

const currentRoom = computed(() => rooms.find(r => r.id === selectedRoom.value))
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
          <span class="text-[#ff7a00] text-sm font-semibold uppercase tracking-wider">Accommodations</span>
          <h1 class="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold text-white mt-4 text-balance">
            Our Luxury Rooms
          </h1>
          <p class="text-slate-400 mt-6 max-w-2xl mx-auto text-lg leading-relaxed text-pretty">
            Choose from our carefully designed accommodations, each offering a unique blend of rustic charm and modern luxury.
          </p>
        </Motion>
      </div>
    </section>

    <!-- Rooms Grid -->
    <section class="pb-20 lg:pb-32">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="space-y-16 lg:space-y-24">
          <Motion
            v-for="(room, index) in rooms"
            :key="room.id"
            :initial="{ opacity: 0, y: 40 }"
            :visible-once="{ opacity: 1, y: 0 }"
            :transition="{ duration: 0.6, delay: index * 0.15 }"
          >
            <div
              class="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center"
              :class="index % 2 === 1 ? 'lg:flex-row-reverse' : ''"
            >
              <!-- Image -->
              <div
                class="relative rounded-2xl overflow-hidden h-80 lg:h-[500px] group cursor-pointer"
                :class="index % 2 === 1 ? 'lg:order-2' : ''"
                @click="openRoom(room.id)"
              >
                <NuxtImg
                  :src="room.image"
                  :alt="room.name"
                  class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div class="absolute inset-0 bg-gradient-to-t from-[#0f172a]/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                  <span class="text-white font-medium">Click to view details</span>
                </div>
                <!-- Price Badge -->
                <div class="absolute top-6 right-6 px-4 py-2 bg-[#ff7a00] rounded-full">
                  <span class="text-white font-bold text-lg">${{ room.price }}</span>
                  <span class="text-white/80 text-sm">/night</span>
                </div>
              </div>

              <!-- Content -->
              <div :class="index % 2 === 1 ? 'lg:order-1' : ''">
                <h2 class="text-3xl lg:text-4xl font-serif font-bold text-white mb-4">{{ room.name }}</h2>
                <p class="text-slate-400 leading-relaxed mb-6">{{ room.description }}</p>

                <!-- Quick Info -->
                <div class="grid grid-cols-3 gap-4 mb-8">
                  <div class="text-center p-4 bg-slate-800/50 rounded-xl">
                    <UIcon name="i-lucide-maximize" class="text-[#ff7a00] text-xl mb-2" />
                    <div class="text-white text-sm font-medium">{{ room.size }}</div>
                  </div>
                  <div class="text-center p-4 bg-slate-800/50 rounded-xl">
                    <UIcon name="i-lucide-users" class="text-[#ff7a00] text-xl mb-2" />
                    <div class="text-white text-sm font-medium">{{ room.capacity }}</div>
                  </div>
                  <div class="text-center p-4 bg-slate-800/50 rounded-xl">
                    <UIcon name="i-lucide-bed-double" class="text-[#ff7a00] text-xl mb-2" />
                    <div class="text-white text-sm font-medium">{{ room.bed }}</div>
                  </div>
                </div>

                <!-- Amenities -->
                <div class="flex flex-wrap gap-3 mb-8">
                  <div
                    v-for="amenity in room.amenities"
                    :key="amenity.label"
                    class="flex items-center gap-2 px-4 py-2 bg-[#ff7a00]/10 border border-[#ff7a00]/20 rounded-full"
                  >
                    <UIcon :name="amenity.icon" class="text-[#ff7a00]" />
                    <span class="text-slate-300 text-sm">{{ amenity.label }}</span>
                  </div>
                </div>

                <!-- CTA -->
                <div class="flex flex-col sm:flex-row gap-4">
                  <NuxtLink
                    to="/booking"
                    class="px-8 py-3 bg-[#ff7a00] text-white font-semibold rounded-lg glow-button text-center"
                  >
                    Book This Room
                  </NuxtLink>
                  <button
                    class="px-8 py-3 border border-slate-600 text-white font-semibold rounded-lg hover:border-[#ff7a00] hover:text-[#ff7a00] transition-all"
                    @click="openRoom(room.id)"
                  >
                    View Details
                  </button>
                </div>
              </div>
            </div>
          </Motion>
        </div>
      </div>
    </section>

    <!-- Room Detail Modal -->
    <UModal
      v-model:open="selectedRoom"
      :ui="{ content: 'max-w-4xl bg-[#1e293b]' }"
    >
      <template #content>
        <div v-if="currentRoom" class="p-0">
          <!-- Modal Image -->
          <div class="relative h-64 lg:h-80">
            <NuxtImg
              :src="currentRoom.image"
              :alt="currentRoom.name"
              class="w-full h-full object-cover"
            />
            <button
              class="absolute top-4 right-4 w-10 h-10 bg-black/50 rounded-full flex items-center justify-center text-white hover:bg-black/70 transition-colors"
              @click="closeRoom"
            >
              <UIcon name="i-lucide-x" />
            </button>
          </div>

          <!-- Modal Content -->
          <div class="p-6 lg:p-8">
            <div class="flex items-start justify-between mb-4">
              <h3 class="text-2xl lg:text-3xl font-serif font-bold text-white">{{ currentRoom.name }}</h3>
              <div class="text-right">
                <div class="text-2xl font-bold text-[#ff7a00]">${{ currentRoom.price }}</div>
                <div class="text-slate-500 text-sm">per night</div>
              </div>
            </div>

            <p class="text-slate-400 leading-relaxed mb-6">{{ currentRoom.description }}</p>

            <!-- Features Grid -->
            <h4 class="text-white font-semibold mb-4">Room Features</h4>
            <div class="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
              <div
                v-for="feature in currentRoom.features"
                :key="feature"
                class="flex items-center gap-2 text-slate-300 text-sm"
              >
                <UIcon name="i-lucide-check" class="text-[#ff7a00]" />
                {{ feature }}
              </div>
            </div>

            <!-- Book Now -->
            <NuxtLink
              to="/booking"
              class="block w-full py-4 bg-[#ff7a00] text-white font-semibold rounded-lg text-center hover:bg-[#ea580c] transition-colors"
            >
              Book This Room Now
            </NuxtLink>
          </div>
        </div>
      </template>
    </UModal>
  </div>
</template>
