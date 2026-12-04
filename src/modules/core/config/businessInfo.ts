export interface ScheduleDay {
  dayIndex: number // 0 = Domingo ... 6 = Sábado
  label: string
  hours: string
  closed?: boolean
}

export const BUSINESS_INFO = {
  name: 'La Bagatela Café',
  shortName: 'Bagatela',
  city: 'Zipaquirá, Cundinamarca',
  address: 'Cra. 15 #4-26, Zipaquirá, Cundinamarca, Colombia',
  coverageZone: 'Centro',
  coverageNote: 'Aceptamos recibir pedidos fuera de la zona de cobertura.',
  services: ['A domicilio', 'En mesa', 'Recoger en tienda'],
  phoneDisplay: '+57 313 404 6406',
  links: {
    whatsappDirect:
      'https://api.whatsapp.com/send?phone=573134046406&text=%F0%9F%91%8B+Hola%2C+vengo+de+la+web+de+La+Bagatela+Caf%C3%A9%0ADeseo+realizar+el+siguiente+pedido%3A%0A',
    instagram: 'https://www.instagram.com/labagatelazipaquira/',
    instagramHandle: '@labagatelazipaquira',
    tiktok: 'https://www.tiktok.com/@bagatela09',
    tiktokHandle: '@bagatela09',
  },
  schedule: [
    { dayIndex: 0, label: 'Domingo', hours: '9:00 AM – 8:00 PM' },
    { dayIndex: 1, label: 'Lunes', hours: '9:00 AM – 8:00 PM' },
    { dayIndex: 2, label: 'Martes', hours: 'Cerrado', closed: true },
    { dayIndex: 3, label: 'Miércoles', hours: '9:00 AM – 8:00 PM' },
    { dayIndex: 4, label: 'Jueves', hours: '9:00 AM – 8:00 PM' },
    { dayIndex: 5, label: 'Viernes', hours: '9:00 AM – 8:00 PM' },
    { dayIndex: 6, label: 'Sábado', hours: '9:00 AM – 8:00 PM' },
  ] as ScheduleDay[],
}

export function buildWhatsAppOrderUrl(details: string): string {
  const baseText = `👋 Hola, vengo de la web de La Bagatela Café\nDeseo realizar el siguiente pedido:\n\n${details}`
  return `https://api.whatsapp.com/send?phone=573134046406&text=${encodeURIComponent(baseText)}`
}
