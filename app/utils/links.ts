import type { NavigationMenuItem } from '@nuxt/ui'

export const navLinks: NavigationMenuItem[] = [{
  label: 'Home',
  icon: 'i-lucide-home',
  to: '/'
}, {
  label: 'Rooms',
  icon: 'i-lucide-bed-double',
  to: '/rooms'
}, {
  label: 'Gallery',
  icon: 'i-lucide-images',
  to: '/gallery'
}, {
  label: 'Booking',
  icon: 'i-lucide-calendar-check',
  to: '/booking'
}, {
  label: 'Contact',
  icon: 'i-lucide-phone',
  to: '/contact'
}]
