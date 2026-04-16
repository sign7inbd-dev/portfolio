<script setup lang="ts">
const { footer, global } = useAppConfig()
</script>

<template>
  <footer class="bg-[#0a0f1a] border-t border-slate-800">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
        <!-- Brand -->
        <div class="lg:col-span-1">
          <div class="flex items-center gap-2 mb-4">
            <div class="w-10 h-10 rounded-full bg-gradient-to-br from-[#ff7a00] to-[#ea580c] flex items-center justify-center">
              <span class="text-white font-serif font-bold text-lg">F</span>
            </div>
            <span class="text-white font-serif text-xl">Fox Resort</span>
          </div>
          <p class="text-slate-400 text-sm leading-relaxed mb-4">
            Experience the perfect blend of rustic charm and modern luxury nestled in nature&apos;s embrace.
          </p>
          <div class="flex items-center gap-3">
            <UButton
              v-for="(link, index) of footer?.links"
              :key="index"
              v-bind="{ size: 'sm', color: 'neutral', variant: 'ghost', ...link }"
              class="text-slate-400 hover:text-[#ff7a00]"
            />
          </div>
        </div>

        <!-- Quick Links -->
        <div>
          <h4 class="text-white font-semibold mb-4">Quick Links</h4>
          <ul class="space-y-2">
            <li>
              <NuxtLink to="/" class="text-slate-400 hover:text-[#ff7a00] text-sm transition-colors">Home</NuxtLink>
            </li>
            <li>
              <NuxtLink to="/rooms" class="text-slate-400 hover:text-[#ff7a00] text-sm transition-colors">Our Rooms</NuxtLink>
            </li>
            <li>
              <NuxtLink to="/gallery" class="text-slate-400 hover:text-[#ff7a00] text-sm transition-colors">Gallery</NuxtLink>
            </li>
            <li>
              <NuxtLink to="/booking" class="text-slate-400 hover:text-[#ff7a00] text-sm transition-colors">Book Now</NuxtLink>
            </li>
            <li>
              <NuxtLink to="/contact" class="text-slate-400 hover:text-[#ff7a00] text-sm transition-colors">Contact Us</NuxtLink>
            </li>
          </ul>
        </div>

        <!-- Contact Info -->
        <div>
          <h4 class="text-white font-semibold mb-4">Contact Info</h4>
          <ul class="space-y-3">
            <li class="flex items-start gap-3">
              <UIcon name="i-lucide-map-pin" class="text-[#ff7a00] mt-0.5 flex-shrink-0" />
              <span class="text-slate-400 text-sm">{{ global.address }}</span>
            </li>
            <li class="flex items-center gap-3">
              <UIcon name="i-lucide-phone" class="text-[#ff7a00] flex-shrink-0" />
              <span class="text-slate-400 text-sm">{{ global.phone }}</span>
            </li>
            <li class="flex items-center gap-3">
              <UIcon name="i-lucide-mail" class="text-[#ff7a00] flex-shrink-0" />
              <span class="text-slate-400 text-sm">{{ global.email }}</span>
            </li>
          </ul>
        </div>

        <!-- Newsletter -->
        <div>
          <h4 class="text-white font-semibold mb-4">Newsletter</h4>
          <p class="text-slate-400 text-sm mb-4">Subscribe to receive special offers and updates.</p>
          <div class="flex gap-2">
            <UInput
              placeholder="Your email"
              class="flex-1"
              size="sm"
            />
            <UButton
              icon="i-lucide-send"
              color="primary"
              size="sm"
              class="bg-[#ff7a00] hover:bg-[#ea580c]"
            />
          </div>
        </div>
      </div>

      <!-- Bottom Bar -->
      <div class="mt-12 pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p class="text-slate-500 text-sm">{{ footer.credits }}</p>
        <div class="flex items-center gap-6">
          <NuxtLink to="#" class="text-slate-500 hover:text-[#ff7a00] text-sm transition-colors">Privacy Policy</NuxtLink>
          <NuxtLink to="#" class="text-slate-500 hover:text-[#ff7a00] text-sm transition-colors">Terms of Service</NuxtLink>
        </div>
      </div>
    </div>
  </footer>
</template>
