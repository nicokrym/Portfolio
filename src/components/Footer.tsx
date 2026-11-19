import { links } from '../links'

const cols: { title: string; items: { label: string; href: string }[] }[] = [
  {
    title: 'Índice',
    items: [
      { label: '01 Proyectos', href: '#proyectos' },
      { label: '02 Sobre mí', href: '#sobre-mi' },
      { label: '03 Contacto', href: '#contacto' },
    ],
  },
  {
    title: 'Proyectos',
    items: [
      { label: 'C3PO', href: 'https://c3po-web.vercel.app' },
      { label: 'RESTOMAN', href: 'https://restoman.com.ar' },
    ],
  },
  {
    title: 'Enlaces',
    items: [
      { label: 'GitHub ↗', href: links.github },
      { label: 'LinkedIn ↗', href: links.linkedin },
      { label: 'Email ↗', href: links.email },
    ],
  },
  {
    title: 'Datos',
    items: [
      { label: 'Buenos Aires, AR', href: '' },
      { label: 'ORT — 5.º año', href: '' },
      { label: 'Portfolio 2026', href: '' },
    ],
  },
]

export default function Footer() {
  return (
    <footer className="overflow-hidden bg-ink px-5 pt-16 pb-6 text-paper md:px-16">
      <div className="flex flex-wrap items-center justify-between gap-6">
        <p className="font-display text-[clamp(2rem,4vw,3.6rem)] font-extrabold uppercase leading-[0.95] tracking-tight">
          Tengo un proyecto.
          <br />
          ¿Lo hacemos?
        </p>
        <a
          href="#contacto"
          className="bg-yellow px-6 py-4 font-mono text-xs font-bold uppercase tracking-wider text-ink transition-transform hover:-translate-y-0.5"
        >
          Escribime →
        </a>
      </div>

      <div className="mt-14 grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4">
        {cols.map((c) => (
          <div key={c.title} className="border-t border-paper/40 pt-4">
            <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-yellow">{c.title}</p>
            <ul className="mt-4 flex flex-col gap-2.5 text-sm">
              {c.items.map((it) =>
                it.href ? (
                  <li key={it.label}>
                    <a href={it.href} className="hover:text-yellow">
                      {it.label}
                    </a>
                  </li>
                ) : (
                  <li key={it.label}>{it.label}</li>
                ),
              )}
            </ul>
          </div>
        ))}
      </div>

      <p className="mt-16 whitespace-nowrap font-display font-extrabold uppercase leading-[0.8] tracking-[-0.04em] text-[clamp(4rem,17vw,16.5rem)]">
        Nico <span className="text-yellow">Krym</span>
      </p>

      <div className="mt-8 flex flex-col gap-[3px]" aria-hidden>
        <span className="h-1 bg-blue" />
        <span className="h-1 bg-yellow" />
        <span className="h-1 bg-blue" />
      </div>

      <div className="mt-4 flex flex-wrap justify-between gap-3 font-mono text-[10px] uppercase tracking-wider">
        <span>© 2026 Nico Krym</span>
        <span className="text-paper/70">Diseño y código · ORT 5.º año</span>
        <a href="#top" className="text-yellow hover:underline">
          Volver arriba ↑
        </a>
      </div>
    </footer>
  )
}
