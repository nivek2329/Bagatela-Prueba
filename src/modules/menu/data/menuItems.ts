export const MENU_CATEGORIES = [
  'americano',
  'Bebidas con yogurt griego',
  'Acompañamientos',
  'Bebidas calientes',
  'Cacao y milo',
  'Refrescantes',
  'Panadería Artesanal',
  'Postres',
  'Bebidas con licor',
  'Waffles sin limites',
  'Waffles más pedidos',
  'Crumbl cookies de temporada',
  'Café',
] as const

export type MenuCategory = (typeof MENU_CATEGORIES)[number]

export interface MenuAddon {
  id: string
  name: string
  price: number
}

export interface MenuItem {
  id: string
  name: string
  category: MenuCategory
  price: number
  promoPrice?: number
  isPromo?: boolean
  featured?: boolean
  description: string
  image: string
  imageAlt: string
  tag?: string
  available: boolean
  addons?: MenuAddon[]
}

const BREAKFAST_ADDONS: MenuAddon[] = [
  { id: 'huevo', name: 'Huevo', price: 2000 },
  { id: 'queso', name: 'Queso', price: 3000 },
  { id: 'aguacate', name: 'Aguacate', price: 4000 },
  { id: 'cebolla-tomate', name: 'Cebolla y Tomate', price: 2500 },
]

const WAFFLE_ADDONS: MenuAddon[] = [
  { id: 'helado', name: 'Bola de helado artesanal', price: 4500 },
  { id: 'fresas', name: 'Fresas frescas', price: 3500 },
  { id: 'queso-extra', name: 'Queso campesino extra', price: 3000 },
  { id: 'maple', name: 'Miel de maple adicional', price: 2500 },
]

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'clasico-masa-madre',
    name: 'Clásico de masa madre',
    category: 'americano',
    price: 17800,
    description: 'Tostada artesanal de masa madre con queso fundido, tomate asado, aguacate en láminas y huevo frito.',
    image: '/images/menu/clasico-masa-madre.png',
    imageAlt: 'Clásico de masa madre servido con aguacate y huevo frito',
    tag: 'Favorito de la casa',
    featured: true,
    available: true,
    addons: BREAKFAST_ADDONS,
  },
  {
    id: 'bowl-griego',
    name: 'Bowl Griego',
    category: 'americano',
    price: 18500,
    description: 'Yogur griego cremoso con fresas frescas, arándanos, banano, granola crocante y coulis de frutos rojos.',
    image: '/images/menu/bowl-griego.png',
    imageAlt: 'Bowl Griego con yogur, fresas, arándanos, banano y granola',
    tag: 'Fresco',
    available: true,
    addons: [
      { id: 'granola-extra', name: 'Granola extra', price: 2500 },
      { id: 'arandanos', name: 'Arándanos adicionales', price: 3500 },
      { id: 'miel', name: 'Miel de abejas', price: 2000 },
    ],
  },
  {
    id: 'huevos-tortilla',
    name: 'Huevos tortilla',
    category: 'americano',
    price: 16500,
    description: 'Tortilla esponjosa de huevos frescos al sartén con hierbas de la casa y acompañamiento de panadería.',
    image: '/images/menu/huevos-tortilla.png',
    imageAlt: 'Huevos tortilla dorados servidos al plato',
    available: true,
    addons: BREAKFAST_ADDONS,
  },
  {
    id: 'changua',
    name: 'Changua',
    category: 'americano',
    price: 14500,
    description: 'Caldo en leche integrada de huevo, queso, almojábana y tostada de masa madre.',
    image: '/images/menu/changua.png',
    imageAlt: 'Changua tradicional con huevo, queso y almojábana',
    tag: 'Tradicional',
    featured: true,
    available: true,
    addons: BREAKFAST_ADDONS,
  },
  {
    id: 'waffle-almojabana-griego',
    name: 'Waffle de almojábana griego',
    category: 'Waffles más pedidos',
    price: 12500,
    description: 'Masa de almojábana horneada en wafflera con yogur griego, arándanos frescos y reducción de frutos rojos.',
    image: '/images/menu/waffle-almojabana-griego.png',
    imageAlt: 'Waffle de almojábana con yogur griego y arándanos',
    tag: 'Más pedido',
    featured: true,
    isPromo: true,
    promoPrice: 10900,
    available: true,
    addons: WAFFLE_ADDONS,
  },
  {
    id: 'waffle-pan-de-yuca',
    name: 'Waffle de pan de yuca',
    category: 'Waffles más pedidos',
    price: 15500,
    description: 'Crocante por fuera y suave por dentro, preparado con queso campesino y almidón de yuca tradicional.',
    image: '/images/menu/waffle-pan-de-yuca.png',
    imageAlt: 'Waffle de pan de yuca recién horneado',
    available: true,
    addons: WAFFLE_ADDONS,
  },
  {
    id: 'waffle-de-platano',
    name: 'Waffle de plátano',
    category: 'Waffles más pedidos',
    price: 20500,
    description: 'Base tibia de plátano maduro con queso gratinado y contraste dulce-salado hecho al momento.',
    image: '/images/menu/waffle-de-platano.png',
    imageAlt: 'Waffle de plátano maduro servido en plato artesanal',
    tag: 'De autor',
    available: true,
    addons: WAFFLE_ADDONS,
  },
  {
    id: 'waffle-masa-madre',
    name: 'Waffle de masa madre',
    category: 'Waffles sin limites',
    price: 19500,
    description: 'Fermentación natural de masa madre llevada a wafflera para una textura ligera y aroma tostado.',
    image: '/images/menu/waffle-masa-madre.png',
    imageAlt: 'Waffle de masa madre dorado y crujiente',
    available: true,
    addons: WAFFLE_ADDONS,
  },
  {
    id: 'banana-waffle',
    name: 'Banana waffle',
    category: 'Waffles sin limites',
    price: 18500,
    description: 'Waffle dorado con rodajas de banano fresco y toque dulce ideal para acompañar tu café de la mañana.',
    image: '/images/menu/banana-waffle.png',
    imageAlt: 'Banana waffle con rodajas de banano fresco',
    available: true,
    addons: WAFFLE_ADDONS,
  },
  {
    id: 'waffle-con-maple',
    name: 'Waffle con maple',
    category: 'Waffles sin limites',
    price: 17000,
    description: 'Clásico waffle esponjoso bañado en miel de maple pura y mantequilla tibia.',
    image: '/images/menu/waffle-con-maple.png',
    imageAlt: 'Waffle clásico con miel de maple',
    available: true,
    addons: WAFFLE_ADDONS,
  },
  {
    id: 'pastel-de-pollo',
    name: 'Pastel de pollo',
    category: 'Panadería Artesanal',
    price: 9500,
    description: 'Hojaldre dorado de múltiples capas relleno de pollo desmechado en salsa suave de la casa.',
    image: '/images/menu/pastel-de-pollo.png',
    imageAlt: 'Pastel de pollo en hojaldre dorado',
    tag: 'Horneado hoy',
    available: true,
  },
  {
    id: 'pastel-espinaca-queso',
    name: 'Pastel de espinaca y queso',
    category: 'Panadería Artesanal',
    price: 9500,
    description: 'Masa hojaldrada crocante con relleno tibio de espinaca fresca y mezcla de quesos.',
    image: '/images/menu/pastel-espinaca-queso.png',
    imageAlt: 'Pastel de espinaca y queso en hojaldre',
    available: true,
  },
  {
    id: 'deditos',
    name: 'Deditos artesanales',
    category: 'Acompañamientos',
    price: 8500,
    description: 'Palitos horneados rellenos de queso fresco, crujientes y listos para compartir en la mesa.',
    image: '/images/menu/deditos.png',
    imageAlt: 'Deditos artesanales de queso recién horneados',
    available: true,
  },
  {
    id: 'corazones',
    name: 'Corazones de hojaldre',
    category: 'Postres',
    price: 7500,
    description: 'Hojaldre caramelizado con azúcar dorada y mantequilla, perfecto para acompañar un espresso.',
    image: '/images/menu/corazones.png',
    imageAlt: 'Corazones de hojaldre caramelizados',
    available: true,
  },
  {
    id: 'smoothies',
    name: 'Smoothies con yogurt griego',
    category: 'Bebidas con yogurt griego',
    price: 14000,
    description: 'Batidos fríos preparados con yogurt griego y fruta fresca de temporada, sin saborizantes artificiales.',
    image: '/images/menu/smoothies.png',
    imageAlt: 'Smoothies naturales con yogurt griego y frutas frescas',
    available: true,
  },
]
