<script setup lang="ts">
const offers = [
  {
    title: 'Romantic Getaway',
    discount: '25% OFF',
    description: 'Candlelit dinner, spa treatment, and champagne included.',
    validUntil: 'Valid until June 2026',
    badge: 'Popular'
  },
  {
    title: 'Family Adventure',
    discount: '20% OFF',
    description: 'Kids stay free with complimentary activities and meals.',
    validUntil: 'Valid until August 2026',
    badge: 'New'
  },
  {
    title: 'Extended Stay',
    discount: '30% OFF',
    description: 'Stay 5 nights, pay for 4. Free airport transfer included.',
    validUntil: 'Valid until May 2026',
    badge: 'Best Value'
  }
]
</script>

<template>
  <section class="py-20 lg:py-32 bg-[#0a0f1a]">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <!-- Section Header -->
      <div class="text-center mb-16">
        <Motion
          :initial="{ opacity: 0, y: 20 }"
          :visible-once="{ opacity: 1, y: 0 }"
          :transition="{ duration: 0.6 }"
        >
          <span class="text-[#ff7a00] text-sm font-semibold uppercase tracking-wider">Special Deals</span>
          <h2 class="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-white mt-3 text-balance">
            Exclusive Offers
          </h2>
          <p class="text-slate-400 mt-4 max-w-2xl mx-auto text-pretty">
            Take advantage of our limited-time offers and make your stay even more memorable.
          </p>
        </Motion>
      </div>

      <!-- Offers Cards -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
        <Motion
          v-for="(offer, index) in offers"
          :key="offer.title"
          :initial="{ opacity: 0, y: 30 }"
          :visible-once="{ opacity: 1, y: 0 }"
          :transition="{ duration: 0.6, delay: index * 0.2 }"
        >
          <div class="resort-card rounded-2xl p-6 lg:p-8 relative overflow-hidden">
            <!-- Badge -->
            <span class="absolute top-4 right-4 px-3 py-1 bg-[#ff7a00] text-white text-xs font-semibold rounded-full">
              {{ offer.badge }}
            </span>

            <!-- Discount -->
            <div class="text-4xl lg:text-5xl font-bold text-[#ff7a00] mb-4">
              {{ offer.discount }}
            </div>

            <!-- Content -->
            <h3 class="text-xl font-semibold text-white mb-2">{{ offer.title }}</h3>
            <p class="text-slate-400 text-sm leading-relaxed mb-4">{{ offer.description }}</p>

            <!-- Valid Until -->
            <div class="flex items-center gap-2 text-slate-500 text-sm mb-6">
              <UIcon name="i-lucide-calendar" />
              <span>{{ offer.validUntil }}</span>
            </div>

            <!-- CTA -->
            <NuxtLink
              to="/booking"
              class="block w-full py-3 bg-[#ff7a00] text-white text-center rounded-lg hover:bg-[#ea580c] transition-colors font-medium"
            >
              Claim Offer
            </NuxtLink>

            <!-- Decorative Element -->
            <div class="absolute -bottom-10 -right-10 w-40 h-40 bg-[#ff7a00]/5 rounded-full" />
          </div>
        </Motion>
      </div>
    </div>
  </section>
</template>
