import { ArrowRight, Coffee, Croissant, Heart, MessageCircle, Plus, UtensilsCrossed } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { BUSINESS_INFO } from '@/modules/core/config/businessInfo'
import { ProductDetailModal } from '@/modules/menu/components/ProductDetailModal'
import { useStore } from '@/modules/menu/context/StoreContext'
import type { MenuItem } from '@/modules/menu/data/menuItems'

const PILLARS = [
  { icon: Croissant, title: 'Panadería', subtitle: 'artesanal' },
  { icon: Heart, title: 'Ingredientes', subtitle: 'frescos' },
  { icon: Coffee, title: 'Ambiente', subtitle: 'acogedor' },
] as const

export default function LandingPage() {
  const { products } = useStore()
  const [activeProduct, setActiveProduct] = useState<MenuItem | null>(null)

  const featuredItems = products.filter((i) => i.featured && i.available)
  const destacados = (featuredItems.length >= 3 ? featuredItems : products.filter((i) => i.available)).slice(0, 3)

  return (
    <main className="mx-auto max-w-6xl space-y-12 px-4 py-8 sm:px-6 sm:py-10">
      {/* 1. Hero estilo pastel editorial con foto integrada a la derecha y 3 pilares abajo */}
      <section className="bg-card-editorial relative overflow-hidden rounded-[2rem] shadow-xl">
        <div className="grid lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          {/* Columna izquierda */}
          <div className="relative z-10 p-7 sm:p-11 lg:pr-4">
            <span className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface-strong)]/90 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-[var(--accent-primary)] shadow-sm">
              <UtensilsCrossed className="h-3.5 w-3.5" />
              {BUSINESS_INFO.name}
            </span>

            <h1 className="mt-5 max-w-xl text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl lg:text-[3.4rem]">
              Pequeños placeres, <span className="italic text-[var(--accent-primary)]">mesa abierta.</span>
            </h1>

            <p className="mt-4 max-w-md text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              Panadería de masa madre horneada cada mañana, waffles artesanales y desayunos hechos al momento.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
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
                className="inline-flex h-12 items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface-strong)]/90 px-5 text-sm font-bold text-[var(--text-primary)] transition hover:border-[#25D366] hover:text-[#168A41] dark:hover:text-[#57E88B]"
              >
                <MessageCircle className="h-4 w-4 text-[#25D366]" />
                Pedir por WhatsApp
              </a>
            </div>

            {/* 3 pilares inferiores */}
            <div className="mt-8 grid grid-cols-3 gap-2.5 sm:gap-3">
              {PILLARS.map((pilar) => {
                const Icon = pilar.icon
                return (
                  <div
                    key={pilar.title}
                    className="flex items-center gap-2.5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface-strong)]/85 px-3 py-3 shadow-sm"
                  >
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-primary)]/12 text-[var(--accent-primary)]">
                      <Icon className="h-4 w-4" />
                    </span>
                    <div className="min-w-0 leading-tight">
                      <p className="truncate text-xs font-bold">{pilar.title}</p>
                      <p className="truncate text-[11px] text-[var(--text-secondary)]">{pilar.subtitle}</p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Foto protagonista integrada con desvanecido suave */}
          <div className="relative h-72 overflow-hidden sm:h-96 lg:h-full lg:min-h-[450px]">
            <img
              src="/images/menu/waffle-almojabana-griego.png"
              alt="Waffle artesanal de La Bagatela Café con frutos rojos"
              className="h-full w-full object-cover"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[var(--bg-surface)] via-transparent to-transparent lg:bg-gradient-to-r"
            />
          </div>
        </div>
      </section>

      {/* 2. Favoritos de hoy con acceso rápido */}
      <section>
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--accent-primary)]">
              Recién salido del horno
            </p>
            <h2 className="mt-1 text-3xl font-extrabold">Favoritos de hoy</h2>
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

              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-secondary)]">
                    {item.category}
                  </span>
                  <h3 className="mt-1.5 text-lg font-bold leading-snug">{item.name}</h3>
                </div>

                <div className="mt-4 flex items-center justify-between gap-3">
                  <div className="flex items-baseline gap-2" style={{ fontFamily: 'var(--font-mono)' }}>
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
                    onClick={() => setActiveProduct(item)}
                    aria-label={`Agregar ${item.name}`}
                    className="btn-bagatela-primary inline-flex h-10 w-10 items-center justify-center rounded-full"
                  >
                    <Plus className="h-4 w-4" />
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
