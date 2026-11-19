import { EMAIL, links } from '../links'
import Reveal from './Reveal'

const buttons = [
  { label: 'GitHub', href: links.github },
  { label: 'LinkedIn', href: links.linkedin },
  { label: 'Email', href: links.email },
]

export default function Contact() {
  return (
    <section id="contacto" className="scroll-mt-20 bg-blue px-5 pt-14 pb-16 text-paper md:px-16">
      <p className="font-mono text-[11px] uppercase tracking-wider text-paper/80">07 — Contacto</p>
      <Reveal>
        <h2 className="mt-20 font-display font-extrabold uppercase leading-none tracking-[-0.03em] text-[clamp(4rem,14vw,13rem)]">
          Hablemos.
        </h2>
      </Reveal>
      <div className="mt-12 flex flex-wrap items-center gap-4">
        <span className="flex items-center gap-2 bg-yellow px-3 py-1.5 font-mono text-[10px] font-bold uppercase tracking-wider text-ink">
          <span className="size-1.5 rounded-full bg-ink animate-pulse" /> Disponible para proyectos
        </span>
        <span className="text-sm">Respondo en menos de 24 horas.</span>
      </div>
      <div className="mt-20 flex flex-wrap items-end justify-between gap-6">
        <a
          href={links.email}
          className="font-mono text-2xl font-bold text-yellow underline-offset-8 hover:underline md:text-4xl"
        >
          {EMAIL}
        </a>
        <div className="flex flex-wrap gap-3">
          {buttons.map((b) => (
            <a
              key={b.label}
              href={b.href}
              target={b.href.startsWith('http') ? '_blank' : undefined}
              rel="noreferrer"
              className="border border-paper/80 px-5 py-3 font-mono text-[11px] font-bold uppercase tracking-wider transition-colors hover:bg-paper hover:text-blue"
            >
              {b.label} ↗
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
