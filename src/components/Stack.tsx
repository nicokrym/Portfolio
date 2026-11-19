import Reveal from './Reveal'
import SectionHeader from './SectionHeader'

const tools = [
  { name: 'TypeScript', text: 'Tipos estrictos en todo el código.' },
  { name: 'React', text: 'Interfaces por componentes, reutilizables.' },
  { name: 'Next.js', text: 'Rutas, servidor y despliegue en Vercel.' },
  { name: 'Node.js', text: 'APIs y lógica de negocio.' },
  { name: 'Figma', text: 'Diseño, componentes y prototipos.' },
  { name: 'Git', text: 'Historial claro de cada cambio.' },
]

export default function Stack() {
  return (
    <section className="px-5 pt-8 pb-24 md:px-16">
      <SectionHeader label="05 — Herramientas" title="Stack" count="06" caption="Lo que uso todos los días" />
      <div className="mt-16 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
        {tools.map((t, i) => (
          <Reveal key={t.name} delay={(i % 3) * 100} className="group border-t-2 border-ink/50 pt-4">
            <span className="font-mono text-[10px] text-blue">0{i + 1}</span>
            <h3 className="mt-4 font-display text-5xl font-extrabold uppercase tracking-tight transition-colors group-hover:text-blue">
              {t.name}
            </h3>
            <p className="mt-3 text-sm text-ink/80">{t.text}</p>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
