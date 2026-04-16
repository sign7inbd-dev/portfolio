<script setup lang="ts">
useSeoMeta({
  title: 'Contact Us',
  description: 'Get in touch with Fox Resort. Find our location, phone number, email, and send us a message for inquiries and reservations.',
})

const { global } = useAppConfig()

const form = ref({
  name: '',
  email: '',
  subject: '',
  message: ''
})

const isSubmitting = ref(false)
const isSubmitted = ref(false)

async function handleSubmit() {
  isSubmitting.value = true
  await new Promise(resolve => setTimeout(resolve, 1500))
  isSubmitting.value = false
  isSubmitted.value = true
}

const contactInfo = [
  {
    icon: 'i-lucide-map-pin',
    title: 'Address',
    value: global.address,
    link: null
  },
  {
    icon: 'i-lucide-phone',
    title: 'Phone',
    value: global.phone,
    link: `tel:${global.phone.replace(/\s/g, '')}`
  },
  {
    icon: 'i-lucide-mail',
    title: 'Email',
    value: global.email,
    link: `mailto:${global.email}`
  },
  {
    icon: 'i-lucide-clock',
    title: 'Reception Hours',
    value: '24/7 Available',
    link: null
  }
]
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
          <span class="text-[#ff7a00] text-sm font-semibold uppercase tracking-wider">Get in Touch</span>
          <h1 class="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold text-white mt-4 text-balance">
            Contact Us
          </h1>
          <p class="text-slate-400 mt-6 max-w-2xl mx-auto text-lg leading-relaxed text-pretty">
            Have questions or need assistance? We&apos;re here to help make your stay perfect.
          </p>
        </Motion>
      </div>
    </section>

    <!-- Contact Content -->
    <section class="pb-20 lg:pb-32">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          <!-- Contact Info & Map -->
          <Motion
            :initial="{ opacity: 0, x: -30 }"
            :animate="{ opacity: 1, x: 0 }"
            :transition="{ duration: 0.6, delay: 0.2 }"
          >
            <!-- Contact Cards -->
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              <div
                v-for="info in contactInfo"
                :key="info.title"
                class="resort-card rounded-xl p-5"
              >
                <div class="flex items-start gap-4">
                  <div class="w-12 h-12 rounded-full bg-[#ff7a00]/20 flex items-center justify-center flex-shrink-0">
                    <UIcon :name="info.icon" class="text-[#ff7a00] text-xl" />
                  </div>
                  <div>
                    <h3 class="text-white font-medium mb-1">{{ info.title }}</h3>
                    <a
                      v-if="info.link"
                      :href="info.link"
                      class="text-slate-400 text-sm hover:text-[#ff7a00] transition-colors"
                    >
                      {{ info.value }}
                    </a>
                    <p v-else class="text-slate-400 text-sm">{{ info.value }}</p>
                  </div>
                </div>
              </div>
            </div>

            <!-- Map -->
            <div class="rounded-2xl overflow-hidden h-80 lg:h-96 border border-slate-800">
              <iframe
                :src="global.mapEmbed"
                width="100%"
                height="100%"
                style="border:0;"
                allowfullscreen=""
                loading="lazy"
                referrerpolicy="no-referrer-when-downgrade"
                title="Fox Resort Location"
              />
            </div>

            <!-- Social Links -->
            <div class="mt-8">
              <h3 class="text-white font-semibold mb-4">Follow Us</h3>
              <div class="flex items-center gap-3">
                <a
                  href="https://facebook.com"
                  target="_blank"
                  class="w-12 h-12 rounded-full bg-slate-800/50 flex items-center justify-center text-slate-400 hover:bg-[#ff7a00] hover:text-white transition-all"
                >
                  <UIcon name="i-lucide-facebook" class="text-xl" />
                </a>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  class="w-12 h-12 rounded-full bg-slate-800/50 flex items-center justify-center text-slate-400 hover:bg-[#ff7a00] hover:text-white transition-all"
                >
                  <UIcon name="i-lucide-instagram" class="text-xl" />
                </a>
                <a
                  href="https://twitter.com"
                  target="_blank"
                  class="w-12 h-12 rounded-full bg-slate-800/50 flex items-center justify-center text-slate-400 hover:bg-[#ff7a00] hover:text-white transition-all"
                >
                  <UIcon name="i-lucide-twitter" class="text-xl" />
                </a>
              </div>
            </div>
          </Motion>

          <!-- Contact Form -->
          <Motion
            :initial="{ opacity: 0, x: 30 }"
            :animate="{ opacity: 1, x: 0 }"
            :transition="{ duration: 0.6, delay: 0.4 }"
          >
            <div class="resort-card rounded-2xl p-6 lg:p-8">
              <!-- Success Message -->
              <div v-if="isSubmitted" class="text-center py-8">
                <div class="w-16 h-16 rounded-full bg-green-500/20 flex items-center justify-center mx-auto mb-4">
                  <UIcon name="i-lucide-check" class="text-green-500 text-3xl" />
                </div>
                <h3 class="text-xl font-semibold text-white mb-2">Message Sent!</h3>
                <p class="text-slate-400 mb-6">Thank you for reaching out. We&apos;ll get back to you within 24 hours.</p>
                <button
                  class="px-6 py-2 border border-[#ff7a00] text-[#ff7a00] rounded-lg hover:bg-[#ff7a00] hover:text-white transition-all"
                  @click="isSubmitted = false; form = { name: '', email: '', subject: '', message: '' }"
                >
                  Send Another Message
                </button>
              </div>

              <!-- Form -->
              <template v-else>
                <h2 class="text-xl font-semibold text-white mb-6">Send us a Message</h2>

                <form class="space-y-6" @submit.prevent="handleSubmit">
                  <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label class="block text-slate-300 text-sm font-medium mb-2">Your Name *</label>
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
                    <label class="block text-slate-300 text-sm font-medium mb-2">Subject *</label>
                    <UInput
                      v-model="form.subject"
                      placeholder="How can we help?"
                      size="lg"
                      required
                      :ui="{ base: 'bg-slate-800/50 border-slate-700 text-white placeholder-slate-500' }"
                    />
                  </div>

                  <div>
                    <label class="block text-slate-300 text-sm font-medium mb-2">Message *</label>
                    <UTextarea
                      v-model="form.message"
                      placeholder="Tell us more about your inquiry..."
                      :rows="6"
                      required
                      :ui="{ base: 'bg-slate-800/50 border-slate-700 text-white placeholder-slate-500' }"
                    />
                  </div>

                  <button
                    type="submit"
                    class="w-full py-4 bg-[#ff7a00] text-white font-semibold rounded-lg glow-button text-lg flex items-center justify-center gap-2"
                    :disabled="isSubmitting"
                  >
                    <UIcon v-if="isSubmitting" name="i-lucide-loader-2" class="animate-spin" />
                    <UIcon v-else name="i-lucide-send" />
                    {{ isSubmitting ? 'Sending...' : 'Send Message' }}
                  </button>
                </form>
              </template>
            </div>

            <!-- FAQ Teaser -->
            <div class="mt-8 p-6 bg-[#ff7a00]/10 border border-[#ff7a00]/20 rounded-2xl">
              <div class="flex items-start gap-4">
                <div class="w-12 h-12 rounded-full bg-[#ff7a00]/20 flex items-center justify-center flex-shrink-0">
                  <UIcon name="i-lucide-help-circle" class="text-[#ff7a00] text-xl" />
                </div>
                <div>
                  <h3 class="text-white font-semibold mb-2">Frequently Asked Questions</h3>
                  <p class="text-slate-400 text-sm mb-3">
                    Find quick answers to common questions about reservations, amenities, and policies.
                  </p>
                  <NuxtLink
                    to="/#faq"
                    class="text-[#ff7a00] text-sm font-medium hover:underline inline-flex items-center gap-1"
                  >
                    View FAQ
                    <UIcon name="i-lucide-arrow-right" />
                  </NuxtLink>
                </div>
              </div>
            </div>
          </Motion>
        </div>
      </div>
    </section>
  </div>
</template>
