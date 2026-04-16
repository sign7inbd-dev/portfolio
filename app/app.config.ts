export default defineAppConfig({
  global: {
    name: 'Fox Resort Hotel',
    tagline: 'Relax in Nature, Experience Luxury',
    phone: '+1 (555) 123-4567',
    email: 'info@foxresort.com',
    address: '123 Forest Trail, Mountain Valley, MV 12345',
    mapEmbed: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3024.2219901290355!2d-74.00369368400567!3d40.71312937933185!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c25a23e28c1191%3A0x49f75d3281df052a!2s150%20Park%20Row%2C%20New%20York%2C%20NY%2010007%2C%20USA!5e0!3m2!1sen!2sin!4v1614684532247!5m2!1sen!2sin'
  },
  ui: {
    colors: {
      primary: 'fox',
      neutral: 'slate'
    },
    button: {
      defaultVariants: {
        color: 'primary'
      }
    }
  },
  footer: {
    credits: `Fox Resort Hotel - ${new Date().getFullYear()} All Rights Reserved`,
    colorMode: false,
    links: [{
      'icon': 'i-lucide-facebook',
      'to': 'https://facebook.com',
      'target': '_blank',
      'aria-label': 'Fox Resort on Facebook'
    }, {
      'icon': 'i-lucide-instagram',
      'to': 'https://instagram.com',
      'target': '_blank',
      'aria-label': 'Fox Resort on Instagram'
    }, {
      'icon': 'i-lucide-twitter',
      'to': 'https://twitter.com',
      'target': '_blank',
      'aria-label': 'Fox Resort on Twitter'
    }]
  }
})
