import { ChevronDown, Plus, Search } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { ProductDetailModal } from '../components/ProductDetailModal'
import { useStore } from '../context/StoreContext'
import { MENU_CATEGORIES, type MenuCategory, type MenuItem } from '../data/menuItems'

const CATEGORIES: ('Todas' | MenuCategory)[] = ['Todas', ...MENU_CATEGORIES]

export default function MenuPage() {
  const { products } = useStore()
  const [searchParams] = useSearchParams()
  const urlCat = searchParams.get('cat')
  const initialCat: 'Todas' | MenuCategory =
    urlCat && (MENU_CATEGORIES as readonly string[]).includes(urlCat) ? (urlCat as MenuCategory) : 'Todas'

  const [selected, setSelected] = useState<'Todas' | MenuCategory>(initialCat)
  const [onlyPromo, setOnlyPromo] = useState(false)
  const [query, setQuery] = useState('')
  const [activeProduct, setActiveProduct] = useState<MenuItem | null>(null)

  useEffect(() => {
    if (urlCat && (MENU_CATEGORIES as readonly string[]).includes(urlCat)) {
      setSelected(urlCat as MenuCategory)
    }
  }, [urlCat])

  const items = products.filter((item) => {
    const matchCategory = selected === 'Todas' || item.category === selected
    const matchPromo = !onlyPromo || Boolean(item.isPromo)
    const q = query.trim().toLowerCase()
    const matchQuery = !q || item.name.toLowerCase().includes(q) || item.description.toLowerCase().includes(q)
    return matchCategory && matchPromo && matchQuery
  })

  return (
    <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--accent-primary)]">Carta de la casa</p>
          <h1 className="mt-2 text-4xl font-extrabold">Nuestra carta</h1>
          <p className="mt-2 max-w-xl text-sm text-[var(--text-secondary)]">
            Toca cualquier plato para agregar adiciones, dejar comentarios y enviar tu pedido por WhatsApp.
          </p>
        </div>

        <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
          <label className="relative block w-full sm:w-64">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-secondary)]" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar platos o waffles..."
              className="h-11 w-full rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] pl-10 pr-4 text-sm outline-none focus:border-[var(--accent-primary)]"
            />
          </label>

          <label className="relative block w-full sm:w-60">
            <select
              aria-label="Filtrar por categoría"
              value={selected}
              onChange={(e) => setSelected(e.target.value as 'Todas' | MenuCategory)}
              className="h-11 w-full appearance-none rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] pl-4 pr-10 text-sm font-semibold outline-none focus:border-[var(--accent-primary)]"
            >
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat === 'Todas' ? 'Todas las categorías' : cat}
                </option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-secondary)]" />
          </label>
        </div>
      </div>

      {/* Filtros rápidos en chips */}
      <div className="mt-6 flex flex-wrap gap-2" role="tablist" aria-label="Categorías del menú">
        <button
          type="button"
          onClick={() => setOnlyPromo((v) => !v)}
          className={`h-9 rounded-full px-3.5 text-xs font-bold transition ${
            onlyPromo
              ? 'bg-[var(--accent-warm)] text-[#1C1411] shadow-sm'
              : 'border border-[var(--accent-primary)]/40 bg-[var(--accent-primary)]/10 text-[var(--accent-primary)]'
          }`}
        >
          ★ Promociones
        </button>
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setSelected(cat)}
            className={`h-9 rounded-full px-3.5 text-xs font-bold transition ${
              selected === cat
                ? 'bg-[var(--accent-primary)] text-white shadow-sm'
                : 'border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {items.length === 0 ? (
        <div className="bg-card-editorial mt-10 rounded-3xl p-10 text-center">
          <p className="text-base font-bold">Aún no hay productos visibles en “{selected}”.</p>
          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            Puedes explorar otra categoría o agregar nuevos productos desde el Panel Admin.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelected('Todas')
              setQuery('')
            }}
            className="mt-5 inline-flex h-10 items-center rounded-full bg-[var(--accent-primary)] px-5 text-xs font-bold text-white"
          >
            Ver toda la carta
          </button>
        </div>
      ) : (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <article
              key={item.id}
              className="bg-card-editorial group flex flex-col overflow-hidden rounded-2xl transition hover:-translate-y-0.5 hover:shadow-lg"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[var(--bg-surface-strong)]">
                <img
                  src={item.image}
                  alt={item.imageAlt}
                  loading="lazy"
                  className={`h-full w-full object-cover transition duration-500 group-hover:scale-105 ${
                    !item.available ? 'grayscale opacity-70' : ''
                  }`}
                />
                {(item.isPromo || item.tag) && (
                  <span className="absolute left-3 top-3 rounded-full bg-[var(--bg-canvas)]/90 px-3 py-1 text-[11px] font-bold text-[var(--accent-primary)] backdrop-blur-sm">
                    {item.isPromo ? 'Promoción' : item.tag}
                  </span>
                )}
              </div>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-secondary)]">
                      {item.category}
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                        item.available
                          ? 'bg-[var(--tone-olive)]/15 text-[var(--tone-olive)]'
                          : 'bg-red-500/15 text-red-500'
                      }`}
                    >
                      {item.available ? 'Disponible hoy' : 'Agotado'}
                    </span>
                  </div>
                  <h2 className="mt-3 text-xl font-bold leading-snug">{item.name}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">{item.description}</p>
                </div>

                <div className="mt-5 flex items-center justify-between gap-3">
                  <div className="flex items-baseline gap-2" style={{ fontFamily: 'var(--font-mono)' }}>
                    <p className="text-base font-bold text-[var(--accent-primary)]">
                      ${(item.isPromo && item.promoPrice ? item.promoPrice : item.price).toLocaleString('es-CO')}
                    </p>
                    {item.isPromo && item.promoPrice && (
                      <span className="text-xs text-[var(--text-secondary)] line-through">
                        ${item.price.toLocaleString('es-CO')}
                      </span>
                    )}
                  </div>

                  <button
                    type="button"
                    disabled={!item.available}
                    onClick={() => setActiveProduct(item)}
                    className="inline-flex h-10 items-center gap-1.5 rounded-full bg-[var(--accent-primary)] px-4 text-xs font-bold text-white transition hover:bg-[var(--accent-primary-hover)] disabled:cursor-not-allowed disabled:opacity-45"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    {item.available ? 'Pedir' : 'Agotado'}
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      <ProductDetailModal product={activeProduct} onClose={() => setActiveProduct(null)} />
    </main>
  )
}
