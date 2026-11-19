import Reveal from './Reveal'

const stats = [
  { value: '14 días', label: 'Prueba gratis, sin tarjeta' },
  { value: '0 %', label: 'Comisión por pedido' },
  { value: '1', label: 'Sistema para todo el local' },
]

export default function Testimonial() {
  return (
    <section className="px-5 pt-8 pb-24 md:px-16">
      <p className="font-mono text-[11px] uppercase tracking-wider text-blue">Lo que dicen — 06</p>
      <Reveal className="mt-6 bg-blue p-8 text-paper md:p-14">
        <span className="font-grotesk text-6xl font-bold leading-none text-yellow">“</span>
        <blockquote className="mt-4 max-w-5xl font-grotesk text-[clamp(1.6rem,3.2vw,2.9rem)] font-semibold leading-[1.15] tracking-tight">
          Desde que usamos el sistema, la carta se actualiza sola y la cocina dejó de recibir pedidos
          sin cobrar.
        </blockquote>
        <div className="mt-8 flex items-center gap-4">
          <span className="size-12 rounded-full bg-paper/80" aria-hidden />
          <div className="font-mono text-[10px] uppercase tracking-wider">
            <p className="font-bold">Bibi’s — [nombre a confirmar]</p>
            <p className="mt-1 normal-case text-paper/70">Restaurante de hamburguesas, Palermo</p>
          </div>
        </div>
      </Reveal>
      <div className="mt-6 grid gap-6 sm:grid-cols-3">
        {stats.map((s, i) => (
          <Reveal key={s.label} delay={i * 100} className="border-t-2 border-ink/50 pt-4">
            <p className="font-grotesk text-7xl font-bold uppercase leading-none tracking-tight">{s.value}</p>
            <p className="mt-3 font-mono text-[10px] font-bold uppercase tracking-wider text-blue">{s.label}</p>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
