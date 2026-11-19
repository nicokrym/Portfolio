import Reveal from './Reveal'
import SectionHeader from './SectionHeader'

const steps = [
  {
    when: 'Semana 01',
    title: 'Entender',
    text: 'Hablo con quien va a usarlo antes de abrir el editor. Primero el problema.',
    out: 'Problema claro',
  },
  {
    when: 'Semana 02–03',
    title: 'Diseñar',
    text: 'Bocetos, flujos y pantallas. Se prueba en papel antes que en código.',
    out: 'Flujos + pantallas',
  },
  {
    when: 'Semana 04–05',
    title: 'Construir',
    text: 'Código simple y probado, en versiones pequeñas que se pueden usar enseguida.',
    out: 'Versión usable',
  },
  {
    when: 'Continuo',
    title: 'Mejorar',
    text: 'Se mira cómo lo usan de verdad y se ajusta. El producto nunca está “terminado”.',
    out: 'Ajustes medidos',
  },
]

export default function Process() {
  return (
    <section className="px-5 pt-24 pb-24 md:px-16">
      <SectionHeader label="04 — Cómo trabajo" title="Proceso" count="04" caption="Paso a paso" />

      <div className="relative mt-16">
        {/* timeline ruler */}
        <div className="absolute inset-x-0 top-[7px] hidden h-px bg-ink/60 lg:block" />
        <div
          className="absolute inset-x-0 top-[3px] hidden h-2 lg:block"
          style={{
            backgroundImage: 'repeating-linear-gradient(90deg, rgba(26,27,31,.45) 0 1px, transparent 1px 14px)',
          }}
        />
        <div className="grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <Reveal key={s.title} delay={i * 120} className="relative">
              <div className="flex items-center gap-3">
                <span
                  className={`relative z-10 size-4 rounded-full border-2 border-ink ${
                    i === steps.length - 1 ? 'bg-yellow' : 'bg-blue'
                  }`}
                />
                <span className="-mt-6 font-mono text-[9px] uppercase tracking-wider">{s.when}</span>
              </div>
              <div className="ml-[7px] h-24 border-l border-dashed border-blue/60" />
              <div className="border-t-2 border-ink/50 pt-4">
                <p className="font-grotesk text-[clamp(5rem,9vw,9rem)] font-bold leading-[0.9] tracking-tight text-blue">
                  0{i + 1}
                </p>
                <h3 className="mt-6 font-display text-2xl font-extrabold uppercase tracking-tight">
                  {s.title}
                </h3>
                <p className="mt-3 text-sm leading-snug text-ink/80">{s.text}</p>
                <p className="mt-4 border-t border-ink/30 pt-3 font-mono text-[10px] font-bold uppercase tracking-wider text-blue">
                  Salida: {s.out}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
