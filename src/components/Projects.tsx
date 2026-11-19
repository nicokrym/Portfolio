import { projects, type Project } from '../data'
import Reveal from './Reveal'
import SectionHeader from './SectionHeader'

function Placeholder({ label }: { label: string }) {
  return (
    <div className="relative min-h-80 bg-[#c9d0e2]">
      <svg className="absolute inset-0 h-full w-full" preserveAspectRatio="none" aria-hidden>
        <line x1="0" y1="0" x2="100%" y2="100%" stroke="#aab3cb" strokeWidth="1" />
        <line x1="100%" y1="0" x2="0" y2="100%" stroke="#aab3cb" strokeWidth="1" />
      </svg>
      <span className="absolute bottom-6 left-6 bg-paper px-3 py-1.5 font-mono text-[10px] font-bold uppercase tracking-wider">
        {label}
      </span>
    </div>
  )
}

function ProjectCard({ p, index }: { p: Project; index: number }) {
  const dark = p.theme === 'dark'
  const panel = (
    <div className={`flex min-w-0 flex-col p-6 sm:p-8 md:p-12 text-paper ${dark ? 'bg-ink' : 'bg-blue'}`}>
      <div className="flex items-start justify-between">
        <span className="font-grotesk text-6xl font-bold leading-none text-yellow">{p.n}</span>
        <span className="font-mono text-[10px] uppercase tracking-wider text-paper/70">
          {p.category}
        </span>
      </div>
      <h3 className="mt-6 font-grotesk text-5xl font-bold uppercase leading-none tracking-tight sm:text-7xl md:text-8xl">
        {p.name}
      </h3>
      <div className="mt-6 flex flex-wrap gap-2 font-mono text-[10px] font-bold uppercase tracking-wider">
        <span className="bg-yellow px-3 py-1.5 text-ink">En producción</span>
        {p.tags.map((t) => (
          <span key={t} className="border border-paper/70 px-3 py-1.5">
            {t}
          </span>
        ))}
      </div>
      <p className="mt-6 max-w-lg text-[15px] leading-relaxed text-paper/90">{p.description}</p>
      <dl className="mt-8 font-mono text-[11px] uppercase tracking-wider">
        {p.specs.map(([k, v]) => (
          <div key={k} className="flex justify-between gap-4 border-t border-paper/40 py-3">
            <dt className="text-paper/70">{k}</dt>
            <dd className="text-right font-bold">{v}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-8 flex items-center gap-5">
        <a
          href={p.href}
          target="_blank"
          rel="noreferrer"
          className="bg-yellow px-6 py-4 font-mono text-xs font-bold uppercase tracking-wider text-ink transition-transform hover:-translate-y-0.5"
        >
          Ver proyecto →
        </a>
        <span className="font-mono text-[11px] text-paper/70">{p.url}</span>
      </div>
    </div>
  )

  return (
    <article
      className="sticky top-24 grid shadow-[0_-12px_40px_-24px_rgba(0,0,0,0.35)] lg:grid-cols-2"
      style={{ zIndex: index + 1 }}
    >
      {dark ? (
        <>
          {panel}
          <Placeholder label={p.shot} />
        </>
      ) : (
        <>
          <Placeholder label={p.shot} />
          {panel}
        </>
      )}
    </article>
  )
}

export default function Projects() {
  return (
    <section id="proyectos" className="scroll-mt-20 px-5 pt-16 pb-24 md:px-16">
      <SectionHeader label="01 — Proyectos" title="Proyectos" count="02" caption="Selección 2025–2026" />
      <p className="mt-8 max-w-md text-[15px] leading-relaxed">
        Dos proyectos reales, en uso hoy. Uno controla un robot humanoide; el otro maneja un
        restaurante entero.
      </p>

      <ul className="mt-12 border-t-2 border-ink/50">
        {projects.map((p, i) => (
          <Reveal as="li" key={p.n} delay={i * 80} className="border-b-2 border-ink/50">
            <a
              href={p.href}
              target="_blank"
              rel="noreferrer"
              className="group grid grid-cols-[3rem_1fr_auto] items-center gap-4 py-6 transition-colors hover:bg-ink/[0.03] md:grid-cols-[4.5rem_1fr_1fr_auto]"
            >
              <span className="font-mono text-[11px] text-blue">{p.n}</span>
              <span className="min-w-0 font-display text-4xl font-extrabold uppercase tracking-tight transition-transform group-hover:translate-x-2 sm:text-5xl md:text-6xl">
                {p.name}
              </span>
              <span className="hidden max-w-sm text-sm leading-snug md:block">{p.short}</span>
              <span className="text-4xl font-bold transition-transform group-hover:-translate-y-1 group-hover:translate-x-1">
                ↗
              </span>
            </a>
          </Reveal>
        ))}
      </ul>

      <div className="mt-14 flex justify-between border-t border-ink/40 pt-3 font-mono text-[11px] uppercase tracking-wider">
        <span className="text-blue">01 / 02</span>
        <span>Deslizá para ver cada proyecto ↓</span>
      </div>

      <div className="mt-12 flex flex-col gap-16">
        {projects.map((p, i) => (
          <ProjectCard key={p.n} p={p} index={i} />
        ))}
      </div>
    </section>
  )
}
