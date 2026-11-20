import Reveal from './Reveal'
import Playbook from './Playbook'

const facts = [
  ['Posición', 'Cornerback'],
  ['Equipo', 'Corsarios'],
  ['Juega desde', 'Hace 6 meses'],
  ['Número', '#33'],
]

const lessons = [
  {
    title: 'Ejecutar bajo presión',
    text: 'Una jugada dura segundos. Se practica mil veces para que salga bien una. Lo mismo vale para una entrega.',
  },
  {
    title: 'El equipo primero',
    text: 'Nadie gana solo. Cada posición hace que la otra funcione. En un proyecto, igual.',
  },
  {
    title: 'Repetir, mejorar, repetir',
    text: 'Se mira el video, se corrige el detalle y se vuelve a la cancha. Iterar es el entrenamiento.',
  },
]

export default function About() {
  return (
    <section id="sobre-mi" className="scroll-mt-20 bg-ink px-5 pt-20 pb-24 text-paper md:px-16">
      <p className="font-mono text-[11px] uppercase tracking-wider text-yellow">01 — Sobre mí</p>
      <Reveal>
        <h2 className="mt-10 font-display font-extrabold uppercase leading-[0.88] tracking-[-0.03em] text-[clamp(3.5rem,10vw,9.5rem)]">
          Código
          <br />
          adentro.
          <br />
          <span className="text-yellow">Casco afuera.</span>
        </h2>
      </Reveal>

      <div className="mt-14 grid gap-12 lg:grid-cols-[1fr_minmax(0,560px)] lg:justify-between">
        <Reveal>
          <p className="max-w-xl text-lg leading-relaxed text-paper/90">
            Soy desarrollador y estudiante. Hice la web de C3PO y diseñé Restoman, donde hoy trabajo
            en marketing y en conseguir clientes. Juego de cornerback en Corsarios y quiero llevar esa
            lectura del juego al análisis deportivo.
          </p>
        </Reveal>
        <Reveal delay={120}>
          <dl className="font-mono text-[11px] uppercase tracking-wider">
            {facts.map(([k, v]) => (
              <div key={k} className="flex justify-between border-t border-paper/40 py-3 last:border-b">
                <dt className="text-paper/70">{k}</dt>
                <dd className="font-bold">{v}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>

      <p className="mt-24 font-mono text-[11px] uppercase tracking-wider text-yellow">
        03 — Sobre mí / Lo que me enseñó el fútbol americano
      </p>
      <div className="mt-8 grid gap-8 lg:grid-cols-[517fr_296fr] lg:gap-[3.5%]">
        <Reveal>
          <Playbook />
        </Reveal>
        <div className="flex flex-col gap-4">
          {lessons.map((l, i) => (
            <Reveal
              key={l.title}
              delay={i * 120}
              className="flex flex-1 flex-col border border-paper/70 px-9 py-8 transition-colors hover:border-yellow"
            >
              <span className="font-mono text-xs text-yellow">0{i + 1}</span>
              <h3 className="mt-auto pt-8 font-display text-[clamp(1.6rem,2.3vw,2.1rem)] font-extrabold uppercase leading-[1.05] tracking-tight">
                {l.title}
              </h3>
              <p className="mt-auto pt-6 text-[15px] leading-relaxed text-paper/80">{l.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
