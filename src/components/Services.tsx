import Reveal from './Reveal'
import SectionHeader from './SectionHeader'

const services = [
  {
    title: 'Sistemas web',
    text: 'Aplicaciones completas para negocios reales: base de datos, panel y pagos, listas para usar desde el celular.',
  },
  {
    title: 'Robótica',
    text: 'Interfaces para controlar robots y dispositivos. Voz, cámara en vivo, telemetría y botón de emergencia.',
  },
  {
    title: 'Diseño UX/UI',
    text: 'Pensar al usuario primero: flujos simples, textos claros y pantallas que se entienden sin manual.',
  },
]

export default function Services() {
  return (
    <section className="px-5 pt-8 pb-24 md:px-16">
      <SectionHeader label="02 — Qué hago" title="Qué hago" count="03" caption="De la idea a la pantalla" />
      <ul className="mt-16 border-t-2 border-ink/50">
        {services.map((s, i) => (
          <Reveal as="li" key={s.title} delay={i * 80} className="border-b-2 border-ink/50">
            <div className="group grid grid-cols-[3rem_1fr_auto] items-center gap-4 py-6 md:grid-cols-[4.5rem_1fr_1fr_auto]">
              <span className="font-mono text-[11px] text-blue">0{i + 1}</span>
              <h3 className="min-w-0 font-display text-3xl font-extrabold sm:text-4xl uppercase tracking-tight transition-transform group-hover:translate-x-2 md:text-6xl">
                {s.title}
              </h3>
              <p className="hidden max-w-sm text-sm leading-snug md:block">{s.text}</p>
              <span className="text-4xl font-bold transition-transform group-hover:-translate-y-1 group-hover:translate-x-1">
                ↗
              </span>
            </div>
          </Reveal>
        ))}
      </ul>
    </section>
  )
}
