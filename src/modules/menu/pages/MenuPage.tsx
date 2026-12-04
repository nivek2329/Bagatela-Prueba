import {
  Coffee,
  Cookie,
  Croissant,
  CupSoda,
  Flame,
  LayoutGrid,
  Plus,
  Search,
  Sparkles,
  Utensils,
  Wine,
} from 'lucide-react'
import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { ProductDetailModal } from '../components/ProductDetailModal'
import { useStore } from '../context/StoreContext'
import { MENU_CATEGORIES, type MenuCategory, type MenuItem } from '../data/menuItems'

type FilterKey = 'Todas' | 'Promociones' | MenuCategory

function getCategoryIcon(cat: FilterKey) {
  if (cat === 'Todas') return LayoutGrid
  if (cat === 'Promociones') return Sparkles
  if (cat === 'Americano' || cat === 'Acompañamientos') return Utensils
  if (cat.includes('Waffles')) return Flame
  if (cat === 'Panadería Artesanal') return Croissant
  if (cat === 'Postres' || cat.includes('cookies')) return Cookie
  if (cat === 'Bebidas con licor') return Wine
  if (cat === 'Café' || cat === 'Bebidas calientes' || cat === 'Cacao y milo') return Coffee
  return CupSoda
}

export default function MenuPage() {
  const { products } = useStore()
  const [searchParams] = useSearchParams()
  const urlCat = searchParams.get('cat')
  const initialCat: FilterKey =
    urlCat && (MENU_CATEGORIES as readonly string[]).includes(urlCat) ? (urlCat as MenuCategory) : 'Todas'

  const [selected, setSelected] = useState<FilterKey>(initialCat)
  const [query, setQuery] = useState('')
  const [activeProduct, setActiveProduct] = useState<MenuItem | null>(null)

  useEffect(() => {
    if (urlCat && (MENU_CATEGORIES as readonly string[]).includes(urlCat)) {
      setSelected(urlCat as MenuCategory)
    }
  }, [urlCat])

  const filters: FilterKey[] = ['Todas', 'Promociones', ...MENU_CATEGORIES]

  const items = products.filter((item) => {
    const matchFilter =
      selected === 'Todas'
        ? true
        : selected === 'Promociones'
          ? Boolean(item.isPromo)
          : item.category === selected
    const q = query.trim().toLowerCase()
    const matchQuery = !q || item.name.toLowerCase().includes(q) || item.description.toLowerCase().includes(q)
    return matchFilter && matchQuery
  })

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      {/* Cabecera del catálogo */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--accent-primary)]">Nuestro menú</p>
          <h1 className="mt-1 text-4xl font-extrabold">Nuestro Catálogo</h1>
          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            Descubre nuestros platos, waffles y panadería artesanal.
          </p>
        </div>

        <label className="relative block w-full sm:w-72">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-secondary)]" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar en el menú..."
            className="h-11 w-full rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface-strong)] pl-11 pr-4 text-sm shadow-sm outline-none focus:border-[var(--accent-primary)]"
          />
        </label>
      </div>

      {/* Layout con Sidebar izquierdo + Grilla de tarjetas */}
      <div className="mt-7 grid gap-6 lg:grid-cols-[240px_1fr]">
        {/* Sidebar de categorías */}
        <aside className="bg-card-editorial h-fit rounded-3xl p-3">
          <nav className="flex gap-1.5 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible lg:pb-0" aria-label="Categorías del catálogo">
            {filters.map((cat) => {
              const Icon = getCategoryIcon(cat)
              const active = selected === cat
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelected(cat)}
                  className={`flex h-10 shrink-0 items-center gap-2.5 rounded-2xl px-3.5 text-left text-xs font-bold transition ${
                    active
                      ? 'bg-[var(--accent-primary)] text-white shadow-sm'
                      : 'text-[var(--text-secondary)] hover:bg-[var(--bg-surface-strong)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <span className="truncate">{cat}</span>
                </button>
              )
            })}
          </nav>
        </aside>

        {/* Grilla de productos */}
        <div>
          {items.length === 0 ? (
            <div className="bg-card-editorial rounded-3xl p-10 text-center">
              <p className="text-base font-bold">Aún no hay productos en “{selected}”.</p>
              <p className="mt-1 text-sm text-[var(--text-secondary)]">
                Explora otra categoría o agrega productos nuevos desde el Panel Admin.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelected('Todas')
                  setQuery('')
                }}
                className="btn-bagatela-primary mt-5 inline-flex h-10 items-center rounded-full px-5 text-xs font-bold"
              >
                Ver todo el catálogo
              </button>
            </div>
          ) : (
            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {items.map((item) => (
                <article
                  key={item.id}
                  className="bg-card-editorial group flex flex-col overflow-hidden rounded-3xl p-3 transition hover:-translate-y-0.5 hover:shadow-xl"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-[var(--bg-surface-strong)]">
                    <img
                      src={item.image}
                      alt={item.imageAlt}
                      loading="lazy"
                      className={`h-full w-full object-cover transition duration-500 group-hover:scale-105 ${
                        !item.available ? 'grayscale opacity-65' : ''
                      }`}
                    />
                    {(item.isPromo || !item.available) && (
                      <span
                        className={`absolute left-2.5 top-2.5 rounded-full px-2.5 py-0.5 text-[10px] font-extrabold ${
                          !item.available
                            ? 'bg-red-500 text-white'
                            : 'bg-[var(--bg-canvas)]/90 text-[var(--accent-primary)] backdrop-blur-sm'
                        }`}
                      >
                        {!item.available ? 'Agotado' : 'Promoción'}
                      </span>
                    )}
                  </div>

                  <div className="flex flex-1 flex-col justify-between px-1.5 pb-1 pt-3">
                    <div>
                      <h2 className="text-base font-bold leading-snug">{item.name}</h2>
                      <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                        {item.description}
                      </p>
                    </div>

                    <div className="mt-4 flex items-center justify-between gap-2">
                      <div className="flex items-baseline gap-1.5" style={{ fontFamily: 'var(--font-mono)' }}>
                        <p className="text-base font-extrabold text-[var(--accent-primary)]">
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
                        aria-label={`Agregar ${item.name}`}
                        className="btn-bagatela-primary inline-flex h-9 w-9 items-center justify-center rounded-full disabled:cursor-not-allowed disabled:opacity-40"
                      >
                        <Plus className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </div>

      <ProductDetailModal product={activeProduct} onClose={() => setActiveProduct(null)} />
    </main>
  )
}
