import { ArrowRight, Star } from 'lucide-react'
import { Link } from 'react-router-dom'

const ESPECIALIDADES = [
  {
    title: 'Masa madre 36h',
    subtitle: 'Fermentación natural',
    rating: '4.9',
    reviews: 'Horno diario',
    image: '/images/menu/clasico-masa-madre.png',
    alt: 'Clásico de masa madre',
    cat: 'Americano',
  },
  {
    title: 'Waffles de la casa',
    subtitle: 'Almojábana y pan de yuca',
    rating: '4.9',
    reviews: 'Más pedidos',
    image: '/images/menu/waffle-pan-de-yuca.png',
    alt: 'Waffle de pan de yuca',
    cat: 'Waffles más pedidos',
  },
  {
    title: 'Hojaldre artesanal',
    subtitle: 'Crujiente y dorado',
    rating: '4.8',
    reviews: 'Recién horneado',
    image: '/images/menu/pastel-de-pollo.png',
    alt: 'Pastel de pollo artesanal',
    cat: 'Panadería Artesanal',
  },
] as const

export default function NosotrosPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
      <section className="bg-card-editorial grid gap-8 rounded-[2rem] p-7 shadow-xl sm:p-11 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
        {/* Columna izquierda */}
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--accent-primary)]">Nuestra cocina</p>
          <h1 className="mt-3 text-4xl font-extrabold leading-[1.08] sm:text-5xl">
            Conoce el oficio detrás de cada sabor
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
            Horneamos en lotes pequeños cada mañana en Zipaquirá, combinando masa madre real, recetas colombianas y café de especialidad.
          </p>

          <Link
            to="/menu"
            className="btn-bagatela-primary mt-7 inline-flex h-12 items-center gap-2 rounded-full px-6 text-sm font-bold"
          >
            Explorar especialidades
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

          {/* Columna derecha: 3 tarjetas verticales de especialidad */}
          <div className="grid gap-4 sm:grid-cols-3">
            {ESPECIALIDADES.map((esp) => (
              <article
                key={esp.title}
                className="flex flex-col overflow-hidden rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface-strong)]/90 p-3 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="aspect-[4/4.2] w-full overflow-hidden rounded-2xl">
                  <img src={esp.image} alt={esp.alt} loading="lazy" className="h-full w-full object-cover" />
                </div>
                <div className="flex flex-1 flex-col justify-between px-1 pb-2 pt-3.5">
                  <div>
                    <h2 className="text-base font-extrabold">{esp.title}</h2>
                    <p className="mt-1 inline-flex items-center justify-center gap-1 text-[11px] font-semibold text-[var(--text-secondary)]">
                      <Star className="h-3.5 w-3.5 fill-[var(--accent-warm)] text-[var(--accent-warm)]" />
                      {esp.rating} · {esp.reviews}
                    </p>
                  </div>
                  <Link
                    to={`/menu?cat=${encodeURIComponent(esp.cat)}`}
                    className="mt-3 inline-flex h-9 items-center justify-center gap-1 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 text-xs font-bold text-[var(--accent-primary)] transition hover:bg-[var(--accent-primary)] hover:text-white"
                  >
                    Ver categoría
                    <ArrowRight className="h-3 w-3" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
      </section>
    </main>
  )
}
