export const siteConfig = {
  brand: "English O'Clock",
  whatsappNumber: '+5491150103082',
  email: 'support@englishoclock.com.ar',
  instagramUrl: '@englishoclock.ar',
  domain: 'www.englishoclock.com.ar',
}

const digits = (n) => n.replace(/\D/g, '')

export const whatsappLink = (message = '') =>
  `https://wa.me/${digits(siteConfig.whatsappNumber)}${message ? `?text=${encodeURIComponent(message)}` : ''}`

export const instagramHref = siteConfig.instagramUrl.startsWith('http')
  ? siteConfig.instagramUrl
  : `https://instagram.com/${siteConfig.instagramUrl.replace('@', '')}`
