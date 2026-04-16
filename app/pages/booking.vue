<script setup lang="ts">
useSeoMeta({
  title: 'Book Your Stay',
  description: 'Book your luxury stay at Fox Resort. Choose from deluxe rooms, family rooms, and private cottages. Easy online reservation.',
})

const roomTypes = [
  { value: 'deluxe', label: 'Deluxe Room - $199/night', price: 199 },
  { value: 'family', label: 'Family Room - $299/night', price: 299 },
  { value: 'cottage', label: 'Private Cottage - $449/night', price: 449 }
]

const guestCounts = [
  { value: '1', label: '1 Guest' },
  { value: '2', label: '2 Guests' },
  { value: '3', label: '3 Guests' },
  { value: '4', label: '4 Guests' },
  { value: '5+', label: '5+ Guests' }
]

const form = ref({
  name: '',
  email: '',
  phone: '',
  checkIn: '',
  checkOut: '',
  roomType: 'deluxe',
  guests: '2',
  specialRequests: ''
})

const isSubmitting = ref(false)
const isSubmitted = ref(false)

const selectedRoom = computed(() => roomTypes.find(r => r.value === form.value.roomType))

const nights = computed(() => {
  if (!form.value.checkIn || !form.value.checkOut) return 0
  const checkIn = new Date(form.value.checkIn)
  const checkOut = new Date(form.value.checkOut)
  const diff = checkOut.getTime() - checkIn.getTime()
  return Math.max(0, Math.ceil(diff / (1000 * 60 * 60 * 24)))
})

const totalPrice = computed(() => {
  if (!selectedRoom.value || nights.value === 0) return 0
  return selectedRoom.value.price * nights.value
})

async function handleSubmit() {
  isSubmitting.value = true
  // Simulate API call
  await new Promise(resolve => setTimeout(resolve, 1500))
  isSubmitting.value = false
  isSubmitted.value = true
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
          <span class="text-[#ff7a00] text-sm font-semibold uppercase tracking-wider">Reservations</span>
          <h1 class="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold text-white mt-4 text-balance">
            Book Your Stay
          </h1>
          <p class="text-slate-400 mt-6 max-w-2xl mx-auto text-lg leading-relaxed text-pretty">
            Reserve your perfect getaway at Fox Resort. Fill out the form below and we&apos;ll confirm your booking shortly.
          </p>
        </Motion>
      </div>
    </section>

    <!-- Booking Form -->
    <section class="pb-20 lg:pb-32">
      <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <Motion
          :initial="{ opacity: 0, y: 30 }"
          :animate="{ opacity: 1, y: 0 }"
          :transition="{ duration: 0.6, delay: 0.2 }"
        >
          <!-- Success Message -->
          <div v-if="isSubmitted" class="text-center py-16">
            <div class="w-20 h-20 rounded-full bg-green-500/20 flex items-center justify-center mx-auto mb-6">
              <UIcon name="i-lucide-check" class="text-green-500 text-4xl" />
            </div>
            <h2 class="text-3xl font-serif font-bold text-white mb-4">Booking Request Received!</h2>
            <p class="text-slate-400 max-w-md mx-auto mb-8">
              Thank you for choosing Fox Resort. We&apos;ll send a confirmation email within 24 hours with your booking details.
            </p>
            <NuxtLink
              to="/"
              class="inline-flex items-center gap-2 px-8 py-3 bg-[#ff7a00] text-white font-semibold rounded-lg"
            >
              <UIcon name="i-lucide-home" />
              Return Home
            </NuxtLink>
          </div>

          <!-- Booking Form -->
          <div v-else class="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <!-- Form -->
            <div class="lg:col-span-2">
              <div class="resort-card rounded-2xl p-6 lg:p-8">
                <h2 class="text-xl font-semibold text-white mb-6">Guest Information</h2>

                <form class="space-y-6" @submit.prevent="handleSubmit">
                  <!-- Personal Info -->
                  <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label class="block text-slate-300 text-sm font-medium mb-2">Full Name *</label>
                      <UInput
                        v-model="form.name"
                        placeholder="John Doe"
                        size="lg"
                        required
                        :ui="{ base: 'bg-slate-800/50 border-slate-700 text-white placeholder-slate-500' }"
                      />
                    </div>
                    <div>
                      <label class="block text-slate-300 text-sm font-medium mb-2">Email Address *</label>
                      <UInput
                        v-model="form.email"
                        type="email"
                        placeholder="john@example.com"
                        size="lg"
                        required
                        :ui="{ base: 'bg-slate-800/50 border-slate-700 text-white placeholder-slate-500' }"
                      />
                    </div>
                  </div>

                  <div>
                    <label class="block text-slate-300 text-sm font-medium mb-2">Phone Number *</label>
                    <UInput
                      v-model="form.phone"
                      type="tel"
                      placeholder="+1 (555) 123-4567"
                      size="lg"
                      required
                      :ui="{ base: 'bg-slate-800/50 border-slate-700 text-white placeholder-slate-500' }"
                    />
                  </div>

                  <div class="section-divider my-8" />

                  <h2 class="text-xl font-semibold text-white mb-6">Booking Details</h2>

                  <!-- Dates -->
                  <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label class="block text-slate-300 text-sm font-medium mb-2">Check-in Date *</label>
                      <UInput
                        v-model="form.checkIn"
                        type="date"
                        size="lg"
                        required
                        :ui="{ base: 'bg-slate-800/50 border-slate-700 text-white' }"
                      />
                    </div>
                    <div>
                      <label class="block text-slate-300 text-sm font-medium mb-2">Check-out Date *</label>
                      <UInput
                        v-model="form.checkOut"
                        type="date"
                        size="lg"
                        required
                        :ui="{ base: 'bg-slate-800/50 border-slate-700 text-white' }"
                      />
                    </div>
                  </div>

                  <!-- Room & Guests -->
                  <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label class="block text-slate-300 text-sm font-medium mb-2">Room Type *</label>
                      <USelectMenu
                        v-model="form.roomType"
                        :items="roomTypes"
                        value-key="value"
                        size="lg"
                        :ui="{ base: 'bg-slate-800/50 border-slate-700 text-white' }"
                      />
                    </div>
                    <div>
                      <label class="block text-slate-300 text-sm font-medium mb-2">Number of Guests *</label>
                      <USelectMenu
                        v-model="form.guests"
                        :items="guestCounts"
                        value-key="value"
                        size="lg"
                        :ui="{ base: 'bg-slate-800/50 border-slate-700 text-white' }"
                      />
                    </div>
                  </div>

                  <!-- Special Requests -->
                  <div>
                    <label class="block text-slate-300 text-sm font-medium mb-2">Special Requests (Optional)</label>
                    <UTextarea
                      v-model="form.specialRequests"
                      placeholder="Any special requirements or preferences..."
                      :rows="4"
                      :ui="{ base: 'bg-slate-800/50 border-slate-700 text-white placeholder-slate-500' }"
                    />
                  </div>

                  <!-- Submit -->
                  <button
                    type="submit"
                    class="w-full py-4 bg-[#ff7a00] text-white font-semibold rounded-lg glow-button text-lg flex items-center justify-center gap-2"
                    :disabled="isSubmitting"
                  >
                    <UIcon v-if="isSubmitting" name="i-lucide-loader-2" class="animate-spin" />
                    {{ isSubmitting ? 'Processing...' : 'Confirm Booking' }}
                  </button>
                </form>
              </div>
            </div>

            <!-- Booking Summary -->
            <div class="lg:col-span-1">
              <div class="resort-card rounded-2xl p-6 sticky top-24">
                <h3 class="text-lg font-semibold text-white mb-6">Booking Summary</h3>

                <!-- Selected Room Preview -->
                <div class="relative rounded-xl overflow-hidden mb-6">
                  <NuxtImg
                    :src="`/images/room-${form.roomType}.jpg`"
                    :alt="selectedRoom?.label"
                    class="w-full h-40 object-cover"
                  />
                </div>

                <!-- Summary Details -->
                <div class="space-y-4 mb-6">
                  <div class="flex justify-between text-sm">
                    <span class="text-slate-400">Room Type</span>
                    <span class="text-white font-medium">
                      {{ form.roomType === 'deluxe' ? 'Deluxe Room' : form.roomType === 'family' ? 'Family Room' : 'Private Cottage' }}
                    </span>
                  </div>
                  <div class="flex justify-between text-sm">
                    <span class="text-slate-400">Price per Night</span>
                    <span class="text-white font-medium">${{ selectedRoom?.price }}</span>
                  </div>
                  <div class="flex justify-between text-sm">
                    <span class="text-slate-400">Number of Nights</span>
                    <span class="text-white font-medium">{{ nights > 0 ? nights : '-' }}</span>
                  </div>
                  <div class="flex justify-between text-sm">
                    <span class="text-slate-400">Guests</span>
                    <span class="text-white font-medium">{{ form.guests }}</span>
                  </div>
                </div>

                <div class="section-divider my-4" />

                <!-- Total -->
                <div class="flex justify-between items-center">
                  <span class="text-slate-300 font-medium">Total</span>
                  <span class="text-2xl font-bold text-[#ff7a00]">
                    {{ totalPrice > 0 ? `$${totalPrice}` : '-' }}
                  </span>
                </div>

                <!-- Guarantees -->
                <div class="mt-6 space-y-3">
                  <div class="flex items-center gap-2 text-slate-400 text-sm">
                    <UIcon name="i-lucide-shield-check" class="text-[#ff7a00]" />
                    <span>Secure booking</span>
                  </div>
                  <div class="flex items-center gap-2 text-slate-400 text-sm">
                    <UIcon name="i-lucide-calendar-x" class="text-[#ff7a00]" />
                    <span>Free cancellation up to 48h</span>
                  </div>
                  <div class="flex items-center gap-2 text-slate-400 text-sm">
                    <UIcon name="i-lucide-credit-card" class="text-[#ff7a00]" />
                    <span>Pay at property</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Motion>
      </div>
    </section>
  </div>
</template>
