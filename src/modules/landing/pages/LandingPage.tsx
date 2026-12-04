import { ArrowRight, MessageCircle, Plus, UtensilsCrossed } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { BUSINESS_INFO } from '@/modules/core/config/businessInfo'
import { ProductDetailModal } from '@/modules/menu/components/ProductDetailModal'
import { useStore } from '@/modules/menu/context/StoreContext'
import type { MenuItem } from '@/modules/menu/data/menuItems'

const MOMENTS = [
  {
    id: 'desayunos',
    step: '01',
    tab: 'Mañanas de masa madre',
    title: 'Fermentación lenta y desayuno completo',
    copy: 'Empezamos el día horneando hogazas de 36 horas para servir tostadas con aguacate, huevos al gusto y changua tradicional bogotana.',
    pairing: 'Maridaje sugerido: Clásico de masa madre + Smoothie natural',
    productId: 'clasico-masa-madre',
  },
  {
    id: 'waffles',
    step: '02',
    tab: 'Waffles de raíz local',
    title: 'Almojábana, pan de yuca y plátano en wafflera',
    copy: 'Tomamos masas tradicionales colombianas y las llevamos a la wafflera para lograr bordes crocantes e interior tibio, dulces o salados.',
    pairing: 'Maridaje sugerido: Waffle de almojábana griego + Café',
    productId: 'waffle-almojabana-griego',
  },
  {
    id: 'hojaldre',
    step: '03',
    tab: 'Tardes de hojaldre',
    title: 'Capas doradas recién salidas del horno',
    copy: 'Pasteles de pollo, espinaca con queso, deditos y corazones caramelizados preparados en lotes pequeños durante todo el día.',
    pairing: 'Maridaje sugerido: Pastel de pollo + Corazones de hojaldre',
    productId: 'pastel-de-pollo',
  },
] as const

export default function LandingPage() {
  const { products } = useStore()
  const [activeProduct, setActiveProduct] = useState<MenuItem | null>(null)
  const [momentIdx, setMomentIdx] = useState(0)

  const heroIds = new Set(['clasico-masa-madre', 'waffle-almojabana-griego', 'pastel-de-pollo'])
  const featuredItems = products.filter((i) => i.featured && i.available && !heroIds.has(i.id))
  const fallbackItems = products.filter((i) => i.available && !heroIds.has(i.id))
  const destacados = (featuredItems.length >= 3 ? featuredItems : [...featuredItems, ...fallbackItems]).slice(0, 3)

  const currentMoment = MOMENTS[momentIdx]
  const momentProduct = products.find((p) => p.id === currentMoment.productId) || products[0]

  return (
    <main className="mx-auto max-w-6xl space-y-12 px-4 py-8 sm:px-6 sm:py-12">
      {/* 1. Hero limpio y enfocado (sin repetir horarios ni enlaces que ya están en Info/Footer) */}
      <section className="bg-card-editorial grid gap-8 rounded-3xl p-7 shadow-xl sm:p-12 lg:grid-cols-[1.08fr_0.92fr] lg:items-center">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface-strong)]/80 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-[var(--accent-primary)]">
            <UtensilsCrossed className="h-3.5 w-3.5" />
            {BUSINESS_INFO.name}
          </span>

          <div className="bagatela-accent-line mt-5" />

          <h1 className="mt-4 max-w-xl text-4xl font-extrabold leading-[1.06] tracking-tight sm:text-5xl lg:text-6xl">
            Pequeños placeres, <span className="italic text-[var(--accent-primary)]">mesa abierta.</span>
          </h1>

          <p className="mt-5 max-w-lg text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
            Panadería de masa madre horneada cada mañana, waffles artesanales y desayunos hechos al momento.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/menu"
              className="btn-bagatela-primary inline-flex h-12 items-center gap-2 rounded-full px-6 text-sm font-bold"
            >
              Explorar la carta
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href={BUSINESS_INFO.links.whatsappDirect}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center gap-2 rounded-full bg-[#25D366] px-6 text-sm font-bold text-white transition hover:brightness-95"
            >
              <MessageCircle className="h-4 w-4" />
              Pedir por WhatsApp
            </a>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="col-span-2 overflow-hidden rounded-2xl border border-[var(--border-subtle)] shadow-md">
            <img
              src="/images/menu/clasico-masa-madre.png"
              alt="Clásico de masa madre con aguacate y huevo frito"
              className="aspect-[16/10] w-full object-cover transition duration-500 hover:scale-105"
            />
          </div>
          <div className="overflow-hidden rounded-2xl border border-[var(--border-subtle)] shadow-md">
            <img
              src="/images/menu/waffle-almojabana-griego.png"
              alt="Waffle de almojábana con yogur griego y arándanos"
              className="aspect-square w-full object-cover transition duration-500 hover:scale-105"
            />
          </div>
          <div className="overflow-hidden rounded-2xl border border-[var(--border-subtle)] shadow-md">
            <img
              src="/images/menu/pastel-de-pollo.png"
              alt="Pastel de pollo en hojaldre dorado"
              className="aspect-square w-full object-cover transition duration-500 hover:scale-105"
            />
          </div>
        </div>
      </section>

      {/* 2. Experiencia interactiva: Momentos Bagatela */}
      <section className="bg-card-editorial rounded-3xl p-6 sm:p-10">
        <div className="flex flex-col gap-4 border-b border-[var(--border-subtle)] pb-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--accent-primary)]">
              Nuestra propuesta
            </p>
            <h2 className="mt-1 text-3xl font-extrabold">Tres momentos del día</h2>
          </div>

          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Momentos del día">
            {MOMENTS.map((m, idx) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setMomentIdx(idx)}
                className={`inline-flex h-10 items-center gap-2 rounded-full px-4 text-xs font-bold transition ${
                  momentIdx === idx
                    ? 'bg-[var(--accent-primary)] text-white shadow-sm'
                    : 'border border-[var(--border-subtle)] bg-[var(--bg-surface-strong)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                <span style={{ fontFamily: 'var(--font-mono)' }}>{m.step}</span>
                {m.tab}
              </button>
            ))}
          </div>
        </div>

        {momentProduct && (
          <div className="mt-7 grid gap-8 md:grid-cols-[0.9fr_1.1fr] md:items-center">
            <div className="overflow-hidden rounded-2xl border border-[var(--border-subtle)]">
              <img
                src={momentProduct.image}
                alt={momentProduct.imageAlt}
                className="aspect-[4/3] w-full object-cover"
              />
            </div>

            <div className="space-y-4">
              <h3 className="text-2xl font-extrabold sm:text-3xl">{currentMoment.title}</h3>
              <p className="text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">{currentMoment.copy}</p>
              <p className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-strong)]/80 px-4 py-3 text-xs font-semibold text-[var(--accent-primary)]">
                {currentMoment.pairing}
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => setActiveProduct(momentProduct)}
                  className="btn-bagatela-primary inline-flex h-11 items-center gap-2 rounded-full px-5 text-xs font-bold"
                >
                  <Plus className="h-4 w-4" />
                  Personalizar {momentProduct.name}
                </button>
                <Link
                  to={`/menu?cat=${encodeURIComponent(momentProduct.category)}`}
                  className="text-xs font-bold text-[var(--text-secondary)] hover:text-[var(--accent-primary)] hover:underline"
                >
                  Ver categoría {momentProduct.category} →
                </Link>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* 3. Otros favoritos de la carta (sin repetir las fotos del Hero) */}
      <section>
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--accent-primary)]">
              Para descubrir hoy
            </p>
            <h2 className="mt-1 text-3xl font-bold">Más de nuestra carta</h2>
          </div>
          <Link to="/menu" className="text-sm font-bold text-[var(--accent-primary)] hover:underline">
            Ver toda la carta →
          </Link>
        </div>

        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {destacados.map((item) => (
            <article
              key={item.id}
              className="bg-card-editorial group flex flex-col overflow-hidden rounded-2xl transition hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[var(--bg-surface-strong)]">
                <img
                  src={item.image}
                  alt={item.imageAlt}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
                {(item.isPromo || item.tag) && (
                  <span className="absolute left-3 top-3 rounded-full bg-[var(--bg-canvas)]/90 px-3 py-1 text-[11px] font-bold text-[var(--accent-primary)] backdrop-blur-sm">
                    {item.isPromo ? 'Promoción' : item.tag}
                  </span>
                )}
              </div>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-secondary)]">
                    {item.category}
                  </span>
                  <h3 className="mt-2 text-xl font-bold leading-snug">{item.name}</h3>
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
                    onClick={() => setActiveProduct(item)}
                    className="btn-bagatela-primary inline-flex h-9 items-center gap-1 rounded-full px-3.5 text-xs font-bold"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    Pedir
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <ProductDetailModal product={activeProduct} onClose={() => setActiveProduct(null)} />
    </main>
  )
}
