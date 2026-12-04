import { MessageCircle, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react'
import { useState } from 'react'
import { useAuth } from '@/modules/core/auth/AuthContext'
import { buildWhatsAppOrderUrl } from '@/modules/core/config/businessInfo'
import { useStore } from '@/modules/menu/context/StoreContext'

interface CartDrawerProps {
  open: boolean
  onClose: () => void
}

export function CartDrawer({ open, onClose }: CartDrawerProps) {
  const { cart, cartTotal, updateCartQty, removeFromCart, clearCart, recordOrder } = useStore()
  const { user } = useAuth()
  const [customerName, setCustomerName] = useState(user?.name || '')

  if (!open) return null

  const handleSendWhatsApp = () => {
    if (cart.length === 0) return

    const lines = cart.map((item) => {
      const addonsTotal = item.selectedAddons.reduce((s, a) => s + a.price, 0)
      const unitBase =
        item.product.isPromo && item.product.promoPrice ? item.product.promoPrice : item.product.price
      const unitTotal = unitBase + addonsTotal
      const addonsText =
        item.selectedAddons.length > 0 ? ` (+ ${item.selectedAddons.map((a) => a.name).join(', ')})` : ''
      const commentText = item.comment ? `\n   Nota: ${item.comment}` : ''
      return `• ${item.quantity}x ${item.product.name}${addonsText} — $${(unitTotal * item.quantity).toLocaleString('es-CO')}${commentText}`
    })

    const who = customerName.trim() ? `Cliente: ${customerName.trim()}\n` : ''
    const summary = `${who}${lines.join('\n')}\n\nTotal estimado: $${cartTotal.toLocaleString('es-CO')}`

    recordOrder(
      customerName.trim() || 'Cliente Web',
      cartTotal,
      cart.map((c) => `${c.quantity}x ${c.product.name}`).join(', '),
    )

    const url = buildWhatsAppOrderUrl(summary)
    window.open(url, '_blank', 'noopener,noreferrer')
    clearCart()
    onClose()
  }

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/55 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Tu pedido"
      onClick={onClose}
    >
      <div
        className="flex h-full w-full max-w-md flex-col border-l border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-4">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-[var(--accent-primary)]" />
            <h2 className="text-xl font-extrabold">Tu pedido</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar pedido"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-subtle)]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-4 flex-1 space-y-4 overflow-y-auto pr-1">
          {cart.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-[var(--border-subtle)] p-8 text-center">
              <p className="text-sm font-semibold">Tu pedido está vacío.</p>
              <p className="mt-1 text-xs text-[var(--text-secondary)]">
                Selecciona cualquier plato de la carta para agregar adiciones y enviarlo por WhatsApp.
              </p>
            </div>
          ) : (
            cart.map((item) => {
              const addonsSum = item.selectedAddons.reduce((s, a) => s + a.price, 0)
              const unitBase =
                item.product.isPromo && item.product.promoPrice ? item.product.promoPrice : item.product.price
              const linePrice = (unitBase + addonsSum) * item.quantity

              return (
                <div key={item.cartId} className="bg-card-editorial rounded-2xl p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="text-sm font-bold">{item.product.name}</h3>
                      {item.selectedAddons.length > 0 && (
                        <p className="mt-1 text-xs text-[var(--text-secondary)]">
                          Adiciones: {item.selectedAddons.map((a) => a.name).join(', ')}
                        </p>
                      )}
                      {item.comment && (
                        <p className="mt-1 text-xs italic text-[var(--text-secondary)]">“{item.comment}”</p>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => removeFromCart(item.cartId)}
                      aria-label={`Quitar ${item.product.name}`}
                      className="text-[var(--text-secondary)] hover:text-red-500"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>

                  <div className="mt-3 flex items-center justify-between">
                    <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] px-2 py-1">
                      <button
                        type="button"
                        onClick={() => updateCartQty(item.cartId, -1)}
                        aria-label="Disminuir cantidad"
                        className="p-1"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="min-w-[1.25rem] text-center text-xs font-bold">{item.quantity}</span>
                      <button
                        type="button"
                        onClick={() => updateCartQty(item.cartId, 1)}
                        aria-label="Aumentar cantidad"
                        className="p-1"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    <span className="text-sm font-bold text-[var(--accent-primary)]" style={{ fontFamily: 'var(--font-mono)' }}>
                      ${linePrice.toLocaleString('es-CO')}
                    </span>
                  </div>
                </div>
              )
            })
          )}
        </div>

        {cart.length > 0 && (
          <div className="mt-4 space-y-3 border-t border-[var(--border-subtle)] pt-4">
            <label className="block">
              <span className="text-xs font-bold text-[var(--text-secondary)]">Tu nombre (opcional)</span>
              <input
                type="text"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="Ej. Camila Pérez"
                className="mt-1 h-10 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 text-sm outline-none focus:border-[var(--accent-primary)]"
              />
            </label>

            <div className="flex items-center justify-between text-base font-extrabold">
              <span>Total</span>
              <span className="text-[var(--accent-primary)]" style={{ fontFamily: 'var(--font-mono)' }}>
                ${cartTotal.toLocaleString('es-CO')}
              </span>
            </div>

            <button
              type="button"
              onClick={handleSendWhatsApp}
              className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-5 text-sm font-bold text-white transition hover:brightness-95"
            >
              <MessageCircle className="h-4 w-4" />
              Enviar pedido por WhatsApp
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
