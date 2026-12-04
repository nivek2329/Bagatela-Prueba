import { Check, MessageCircle, Minus, Plus, ShoppingBag, X } from 'lucide-react'
import { useState } from 'react'
import { buildWhatsAppOrderUrl } from '@/modules/core/config/businessInfo'
import { useStore } from '../context/StoreContext'
import type { MenuAddon, MenuItem } from '../data/menuItems'

interface ProductDetailModalProps {
  product: MenuItem | null
  onClose: () => void
}

export function ProductDetailModal({ product, onClose }: ProductDetailModalProps) {
  const { addToCart, recordOrder } = useStore()
  const [selectedIds, setSelectedIds] = useState<string[]>([])
  const [quantity, setQuantity] = useState(1)
  const [comment, setComment] = useState('')

  if (!product) return null

  const addons = product.addons ?? []
  const selectedAddons: MenuAddon[] = addons.filter((a) => selectedIds.includes(a.id))
  const addonsTotal = selectedAddons.reduce((s, a) => s + a.price, 0)
  const unitBase = product.isPromo && product.promoPrice ? product.promoPrice : product.price
  const lineTotal = (unitBase + addonsTotal) * quantity

  const toggleAddon = (id: string) => {
    setSelectedIds((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]))
  }

  const resetAndClose = () => {
    setSelectedIds([])
    setQuantity(1)
    setComment('')
    onClose()
  }

  const handleAddToCart = () => {
    addToCart(product, quantity, selectedAddons, comment)
    resetAndClose()
  }

  const handleDirectWhatsApp = () => {
    const addonsText = selectedAddons.length > 0 ? ` (+ ${selectedAddons.map((a) => a.name).join(', ')})` : ''
    const noteText = comment.trim() ? `\nNota: ${comment.trim()}` : ''
    const summary = `• ${quantity}x ${product.name}${addonsText} — $${lineTotal.toLocaleString('es-CO')}${noteText}`
    recordOrder('Pedido directo WhatsApp', lineTotal, `${quantity}x ${product.name}`)
    window.open(buildWhatsAppOrderUrl(summary), '_blank', 'noopener,noreferrer')
    resetAndClose()
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      onClick={resetAndClose}
    >
      <div
        className="bg-card-editorial relative grid max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-3xl shadow-2xl md:grid-cols-[0.95fr_1.05fr]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={resetAndClose}
          aria-label="Cerrar detalle del producto"
          className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[var(--bg-canvas)]/90 text-[var(--text-primary)] shadow-md backdrop-blur-sm transition hover:scale-105"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="bg-[var(--bg-surface-strong)]">
          <img src={product.image} alt={product.imageAlt} className="h-64 w-full object-cover md:h-full" />
        </div>

        <div className="flex flex-col justify-between p-6 sm:p-7">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[var(--accent-primary)]">
              {product.category}
            </span>
            <h2 id="product-modal-title" className="mt-1 text-2xl font-extrabold sm:text-3xl">
              {product.name}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">{product.description}</p>
            <div className="mt-3 flex items-baseline gap-2" style={{ fontFamily: 'var(--font-mono)' }}>
              <p className="text-xl font-extrabold text-[var(--accent-primary)]">
                ${unitBase.toLocaleString('es-CO')}
              </p>
              {product.isPromo && product.promoPrice && (
                <span className="text-sm text-[var(--text-secondary)] line-through">
                  ${product.price.toLocaleString('es-CO')}
                </span>
              )}
            </div>

            {addons.length > 0 && (
              <div className="mt-5 border-t border-[var(--border-subtle)] pt-4">
                <p className="text-sm font-bold">¿Alguna adición?</p>
                <p className="text-xs text-[var(--text-secondary)]">Selecciona las opciones que desees</p>
                <div className="mt-3 space-y-2">
                  {addons.map((addon) => {
                    const checked = selectedIds.includes(addon.id)
                    return (
                      <button
                        key={addon.id}
                        type="button"
                        onClick={() => toggleAddon(addon.id)}
                        className={`flex w-full items-center justify-between rounded-xl border px-3.5 py-2.5 text-left text-sm transition ${
                          checked
                            ? 'border-[var(--accent-primary)] bg-[var(--accent-primary)]/10 font-semibold'
                            : 'border-[var(--border-subtle)] hover:border-[var(--accent-primary)]/50'
                        }`}
                      >
                        <div>
                          <span>{addon.name}</span>
                          <span
                            className="ml-2 text-xs text-[var(--text-secondary)]"
                            style={{ fontFamily: 'var(--font-mono)' }}
                          >
                            + ${addon.price.toLocaleString('es-CO')}
                          </span>
                        </div>
                        <span
                          className={`inline-flex h-5 w-5 items-center justify-center rounded-md border ${
                            checked
                              ? 'border-[var(--accent-primary)] bg-[var(--accent-primary)] text-white'
                              : 'border-[var(--border-subtle)]'
                          }`}
                        >
                          {checked && <Check className="h-3.5 w-3.5" />}
                        </span>
                      </button>
                    )
                  })}
                </div>
              </div>
            )}

            <label className="mt-5 block">
              <span className="text-xs font-bold uppercase tracking-wider text-[var(--text-secondary)]">
                Comentarios (opcional)
              </span>
              <textarea
                rows={2}
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Ej. Sin cebolla, pan bien tostado..."
                className="mt-1.5 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2 text-sm outline-none focus:border-[var(--accent-primary)]"
              />
            </label>
          </div>

          <div className="mt-6 space-y-2.5 border-t border-[var(--border-subtle)] pt-4">
            <div className="flex items-center justify-between gap-3">
              <div className="inline-flex h-11 items-center gap-3 rounded-full border border-[var(--border-subtle)] px-3">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Disminuir cantidad"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="min-w-[1.5rem] text-center text-sm font-bold">{quantity}</span>
                <button type="button" onClick={() => setQuantity((q) => q + 1)} aria-label="Aumentar cantidad">
                  <Plus className="h-4 w-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={handleAddToCart}
                className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-full bg-[var(--accent-primary)] px-5 text-sm font-bold text-white transition hover:bg-[var(--accent-primary-hover)]"
              >
                <ShoppingBag className="h-4 w-4" />
                Agregar · ${lineTotal.toLocaleString('es-CO')}
              </button>
            </div>

            <button
              type="button"
              onClick={handleDirectWhatsApp}
              className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-full border border-[#25D366]/50 bg-[#25D366]/10 text-xs font-bold text-[#168A41] transition hover:bg-[#25D366] hover:text-white dark:text-[#57E88B]"
            >
              <MessageCircle className="h-4 w-4" />
              Pedir este plato directo por WhatsApp
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
