import Reveal from './Reveal'

const stats = [
  { value: '02', label: 'Proyectos reales' },
  { value: '01', label: 'Robot humanoide' },
  { value: '01', label: 'Restaurante en producción' },
  { value: '#33', label: 'Cornerback en Corsarios' },
]

export default function Numbers() {
  return (
    <section className="px-5 pt-16 pb-24 md:px-16">
      <p className="font-mono text-[11px] uppercase tracking-wider text-blue">— En números</p>
      <Reveal>
        <h2 className="mt-20 font-display font-extrabold uppercase leading-[0.9] tracking-[-0.03em] text-[clamp(3rem,9vw,8.5rem)]">
          Hago cosas
          <br />
          <span className="text-blue">que funcionan.</span>
        </h2>
      </Reveal>
      <div className="mt-16 grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4">
        {stats.map((s, i) => (
          <Reveal key={s.label} delay={i * 100} className="border-t-2 border-ink/50 pt-5">
            <p className="font-grotesk text-7xl font-bold leading-none tracking-tight lg:text-8xl">
              {s.value}
            </p>
            <p className="mt-4 font-mono text-[10px] font-bold uppercase tracking-wider text-blue">
              {s.label}
            </p>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
