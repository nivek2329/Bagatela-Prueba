export default function NosotrosPage() {
  const pilares = [
    {
      title: 'Masa madre real',
      desc: 'Fermentación natural de 36 horas para tostadas y waffles ligeros de corteza crocante.',
      image: '/images/menu/clasico-masa-madre.png',
      alt: 'Tostada clásica de masa madre',
    },
    {
      title: 'Waffles de raíz local',
      desc: 'Almojábana, pan de yuca y plátano maduro reinterpretados al calor de la wafflera.',
      image: '/images/menu/waffle-pan-de-yuca.png',
      alt: 'Waffle de pan de yuca artesanal',
    },
    {
      title: 'Hojaldre horneado al día',
      desc: 'Pasteles, deditos y corazones recién salidos del horno para acompañar tu café.',
      image: '/images/menu/pastel-de-pollo.png',
      alt: 'Pastel de pollo en hojaldre dorado',
    },
  ]

  return (
    <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--accent-primary)]">Identidad &amp; Cocina</p>
      <h1 className="mt-2 text-4xl font-extrabold">Sobre La Bagatela Café</h1>
      <p className="mt-4 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)]">
        Nacimos con una idea sencilla: que sentarse a comer bien no tenga que ser un lujo lejano ni un trámite frío.
        En Bagatela combinamos panadería de masa madre, sabores colombianos y hospitalidad cercana en el corazón de Zipaquirá.
      </p>

      <div className="mt-8 grid gap-6 sm:grid-cols-3">
        {pilares.map((pilar) => (
          <article key={pilar.title} className="bg-card-editorial overflow-hidden rounded-2xl">
            <img src={pilar.image} alt={pilar.alt} loading="lazy" className="aspect-[4/3] w-full object-cover" />
            <div className="p-6">
              <h2 className="text-lg font-bold">{pilar.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">{pilar.desc}</p>
            </div>
          </article>
        ))}
      </div>
    </main>
  )
}
