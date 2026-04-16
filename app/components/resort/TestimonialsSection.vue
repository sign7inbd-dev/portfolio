<script setup lang="ts">
const testimonials = [
  {
    name: 'Sarah Mitchell',
    location: 'New York, USA',
    rating: 5,
    text: 'Absolutely magical experience! The cottage was perfect, surrounded by nature. The staff went above and beyond to make our anniversary special. Will definitely return!',
    avatar: 'SM'
  },
  {
    name: 'James Chen',
    location: 'Toronto, Canada',
    rating: 5,
    text: 'Best family vacation we have ever had. The kids loved the nature walks and campfire nights. The rooms were spacious and the food was exceptional. Highly recommend!',
    avatar: 'JC'
  },
  {
    name: 'Emma Thompson',
    location: 'London, UK',
    rating: 5,
    text: 'A true hidden gem. The spa treatments were world-class and the infinity pool views are breathtaking. This place offers the perfect escape from city life.',
    avatar: 'ET'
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
          <span class="text-[#ff7a00] text-sm font-semibold uppercase tracking-wider">Guest Reviews</span>
          <h2 class="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-white mt-3 text-balance">
            What Our Guests Say
          </h2>
          <p class="text-slate-400 mt-4 max-w-2xl mx-auto text-pretty">
            Real experiences from guests who have discovered the magic of Fox Resort.
          </p>
        </Motion>
      </div>

      <!-- Testimonials Grid -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
        <Motion
          v-for="(testimonial, index) in testimonials"
          :key="testimonial.name"
          :initial="{ opacity: 0, y: 30 }"
          :visible-once="{ opacity: 1, y: 0 }"
          :transition="{ duration: 0.6, delay: index * 0.2 }"
        >
          <div class="resort-card rounded-2xl p-6 lg:p-8">
            <!-- Quote Icon -->
            <div class="text-[#ff7a00]/30 mb-4">
              <svg class="w-10 h-10" fill="currentColor" viewBox="0 0 24 24">
                <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
              </svg>
            </div>

            <!-- Rating -->
            <div class="flex items-center gap-1 mb-4">
              <UIcon
                v-for="star in testimonial.rating"
                :key="star"
                name="i-lucide-star"
                class="text-[#ff7a00] fill-current"
              />
            </div>

            <!-- Text -->
            <p class="text-slate-300 leading-relaxed mb-6">{{ testimonial.text }}</p>

            <!-- Author -->
            <div class="flex items-center gap-4">
              <div class="w-12 h-12 rounded-full bg-gradient-to-br from-[#ff7a00] to-[#ea580c] flex items-center justify-center text-white font-semibold">
                {{ testimonial.avatar }}
              </div>
              <div>
                <div class="text-white font-semibold">{{ testimonial.name }}</div>
                <div class="text-slate-500 text-sm">{{ testimonial.location }}</div>
              </div>
            </div>
          </div>
        </Motion>
      </div>
    </div>
  </section>
</template>
