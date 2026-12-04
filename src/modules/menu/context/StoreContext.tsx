import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import { MENU_ITEMS, type MenuAddon, type MenuCategory, type MenuItem } from '../data/menuItems'

export interface CartItem {
  cartId: string
  product: MenuItem
  quantity: number
  selectedAddons: MenuAddon[]
  comment: string
}

export type OrderStatus = 'Pendiente' | 'En preparación' | 'Entregado'

export interface StoreOrder {
  id: string
  customerName: string
  createdAt: string
  total: number
  status: OrderStatus
  itemsSummary: string
}

export interface NewProductInput {
  name: string
  category: MenuCategory
  price: number
  promoPrice?: number
  isPromo?: boolean
  featured?: boolean
  description: string
  image: string
  tag?: string
  available: boolean
}

interface StoreContextValue {
  products: MenuItem[]
  cart: CartItem[]
  orders: StoreOrder[]
  cartTotal: number
  cartCount: number
  addProduct: (input: NewProductInput) => void
  updateProduct: (id: string, patch: Partial<MenuItem>) => void
  toggleProductAvailability: (id: string) => void
  deleteProduct: (id: string) => void
  addToCart: (product: MenuItem, quantity: number, selectedAddons: MenuAddon[], comment: string) => void
  updateCartQty: (cartId: string, delta: number) => void
  removeFromCart: (cartId: string) => void
  clearCart: () => void
  recordOrder: (customerName: string, total: number, itemsSummary: string) => void
  updateOrderStatus: (orderId: string, status: OrderStatus) => void
}

const PRODUCTS_KEY = 'bagatela_products_v3'
const ORDERS_KEY = 'bagatela_orders_v1'

const SEED_ORDERS: StoreOrder[] = [
  {
    id: 'ORD-104',
    customerName: 'Laura Gómez',
    createdAt: 'Hoy · 10:15 a.m.',
    total: 34300,
    status: 'Entregado',
    itemsSummary: '1x Clásico de masa madre, 1x Pastel de pollo',
  },
  {
    id: 'ORD-105',
    customerName: 'Mateo Rojas',
    createdAt: 'Hoy · 11:02 a.m.',
    total: 29000,
    status: 'En preparación',
    itemsSummary: '2x Changua (+Queso)',
  },
]

const StoreContext = createContext<StoreContextValue | null>(null)

export function StoreProvider({ children }: { children: ReactNode }) {
  const [products, setProducts] = useState<MenuItem[]>(() => {
    try {
      const raw = localStorage.getItem(PRODUCTS_KEY)
      if (!raw) return MENU_ITEMS
      const parsed = JSON.parse(raw) as MenuItem[]
      return parsed.map((p) =>
        String(p.category) === 'americano' ? { ...p, category: 'Americano' } : p,
      )
    } catch {
      return MENU_ITEMS
    }
  })

  const [orders, setOrders] = useState<StoreOrder[]>(() => {
    try {
      const raw = localStorage.getItem(ORDERS_KEY)
      return raw ? (JSON.parse(raw) as StoreOrder[]) : SEED_ORDERS
    } catch {
      return SEED_ORDERS
    }
  })

  const [cart, setCart] = useState<CartItem[]>([])

  useEffect(() => {
    try {
      localStorage.setItem(PRODUCTS_KEY, JSON.stringify(products))
    } catch {
      // Ignorar
    }
  }, [products])

  useEffect(() => {
    try {
      localStorage.setItem(ORDERS_KEY, JSON.stringify(orders))
    } catch {
      // Ignorar
    }
  }, [orders])

  const addProduct = (input: NewProductInput) => {
    const id = `${input.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${Date.now().toString(36)}`
    const created: MenuItem = {
      id,
      name: input.name.trim(),
      category: input.category,
      price: Number(input.price) || 0,
      promoPrice: input.promoPrice ? Number(input.promoPrice) : undefined,
      isPromo: Boolean(input.isPromo),
      featured: Boolean(input.featured),
      description: input.description.trim(),
      image: input.image || '/images/menu/clasico-masa-madre.png',
      imageAlt: input.name.trim(),
      tag: input.tag?.trim() || undefined,
      available: input.available,
    }
    setProducts((prev) => [created, ...prev])
  }

  const updateProduct = (id: string, patch: Partial<MenuItem>) => {
    setProducts((prev) => prev.map((p) => (p.id === id ? { ...p, ...patch } : p)))
  }

  const toggleProductAvailability = (id: string) => {
    setProducts((prev) => prev.map((p) => (p.id === id ? { ...p, available: !p.available } : p)))
  }

  const deleteProduct = (id: string) => {
    setProducts((prev) => prev.filter((p) => p.id !== id))
  }

  const addToCart = (product: MenuItem, quantity: number, selectedAddons: MenuAddon[], comment: string) => {
    const cartId = `${product.id}-${Date.now().toString(36)}`
    setCart((prev) => [...prev, { cartId, product, quantity, selectedAddons, comment: comment.trim() }])
  }

  const updateCartQty = (cartId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) => (item.cartId === cartId ? { ...item, quantity: item.quantity + delta } : item))
        .filter((item) => item.quantity > 0),
    )
  }

  const removeFromCart = (cartId: string) => {
    setCart((prev) => prev.filter((item) => item.cartId !== cartId))
  }

  const clearCart = () => setCart([])

  const recordOrder = (customerName: string, total: number, itemsSummary: string) => {
    const nextNum = 104 + orders.length + 1
    const newOrder: StoreOrder = {
      id: `ORD-${nextNum}`,
      customerName: customerName.trim() || 'Pedido WhatsApp',
      createdAt: 'Recién enviado',
      total,
      status: 'Pendiente',
      itemsSummary,
    }
    setOrders((prev) => [newOrder, ...prev])
  }

  const updateOrderStatus = (orderId: string, status: OrderStatus) => {
    setOrders((prev) => prev.map((o) => (o.id === orderId ? { ...o, status } : o)))
  }

  const cartTotal = cart.reduce((acc, item) => {
    const addonsPrice = item.selectedAddons.reduce((s, a) => s + a.price, 0)
    const basePrice = item.product.isPromo && item.product.promoPrice ? item.product.promoPrice : item.product.price
    return acc + (basePrice + addonsPrice) * item.quantity
  }, 0)

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0)

  return (
    <StoreContext.Provider
      value={{
        products,
        cart,
        orders,
        cartTotal,
        cartCount,
        addProduct,
        updateProduct,
        toggleProductAvailability,
        deleteProduct,
        addToCart,
        updateCartQty,
        removeFromCart,
        clearCart,
        recordOrder,
        updateOrderStatus,
      }}
    >
      {children}
    </StoreContext.Provider>
  )
}

export function useStore() {
  const ctx = useContext(StoreContext)
  if (!ctx) throw new Error('useStore debe usarse dentro de StoreProvider')
  return ctx
}
