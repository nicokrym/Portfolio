import Reveal from './Reveal'

const kpis = [
  { label: 'Pases defendidos', value: '7', delta: '▲ 2', up: true, spark: [3, 5, 4, 6, 4, 7, 5, 6] },
  { label: 'Yardas permitidas', value: '38', delta: '▼ 12 %', up: false, spark: [6, 5, 6, 4, 5, 3, 4, 3] },
  { label: 'Tiempo de reacción', value: '0,42 s', delta: '▼ 0,05', up: true, spark: [5, 6, 4, 5, 3, 4, 3, 4] },
  { label: 'Efectividad', value: '64 %', delta: '▲ 4 %', up: false, spark: [3, 4, 3, 5, 4, 6, 5, 6] },
]

const depth = [
  ['0–5 YD', 6, 2],
  ['6–15 YD', 5, 3],
  ['16–25 YD', 4, 4],
  ['26+ YD', 2, 1],
] as const

const momentum = [3, 5, 8, 6, 4, -2, -4, -3, -1, 0, 6, 9, 7, 3, -1, -5, -7, -6, -3, -1, 2, 8, 11, 9, 5, 7, 4, -2]

const heat = [
  [8, 27, 9, 64, 73, 79],
  [14, 39, 12, 5, 53, 71],
  [49, 53, 24, 45, 8, 61],
  [47, 65, 56, 36, 84, 24],
]

const board = [
  { n: '33', pos: 'CB', pd: '7 PD', me: true },
  { n: '21', pos: 'FS', pd: '5 PD' },
  { n: '7', pos: 'LB', pd: '4 PD' },
  { n: '14', pos: 'SS', pd: '3 PD' },
]

function Sparkline({ data }: { data: number[] }) {
  const pts = data.map((v, i) => `${(i * 100) / (data.length - 1)},${24 - v * 3}`).join(' ')
  return (
    <svg viewBox="0 0 100 24" className="h-6 w-28" preserveAspectRatio="none" aria-hidden>
      <polyline points={pts} fill="none" stroke="#2f56e6" strokeWidth="1.6" vectorEffect="non-scaling-stroke" />
    </svg>
  )
}

function Hex({ n, filled }: { n: string; filled?: boolean }) {
  return (
    <svg viewBox="0 0 40 44" className="h-11 w-10 shrink-0" aria-hidden>
      <path
        d="M20 2 L37 12 V32 L20 42 L3 32 V12 Z"
        fill={filled ? '#ffd23f' : 'none'}
        stroke="#1a1b1f"
        strokeWidth="2"
      />
      <text x="20" y="27" textAnchor="middle" fontSize="15" fontWeight="700" fontFamily="Space Grotesk" fill="#1a1b1f">
        {n}
      </text>
    </svg>
  )
}

const Label = ({ children }: { children: string }) => (
  <p className="font-mono text-[9px] uppercase tracking-wider text-ink/70">{children}</p>
)

function Dashboard() {
  return (
    <div className="bg-paper p-6 text-ink md:p-8">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-ink/30 pb-5">
        <div className="flex items-center gap-4">
          <Hex n="K" filled={false} />
          <div>
            <p className="font-display text-2xl font-extrabold uppercase leading-none">Informe de cobertura</p>
            <p className="mt-1 font-mono text-[10px] uppercase tracking-wider text-ink/70">
              Corsarios · Temporada 2026 · Semana 05 · CB #33
            </p>
          </div>
        </div>
        <span className="bg-yellow px-4 py-1.5 font-mono text-[10px] font-bold uppercase tracking-wider">
          Datos ilustrativos
        </span>
      </div>

      <div className="mt-6 grid gap-8 lg:grid-cols-[1fr_1.15fr_1fr_0.75fr]">
        {/* KPIs */}
        <div className="flex flex-col">
          {kpis.map((k) => (
            <div key={k.label} className="border-t-2 border-ink/50 py-3">
              <div className="flex items-center justify-between">
                <Label>{k.label}</Label>
                <span
                  className={`px-1.5 py-0.5 font-mono text-[9px] font-bold ${
                    k.up ? 'bg-blue text-paper' : 'bg-yellow text-ink'
                  }`}
                >
                  {k.delta}
                </span>
              </div>
              <div className="mt-1 flex items-end justify-between">
                <span className="font-grotesk text-4xl font-semibold">{k.value}</span>
                <Sparkline data={k.spark} />
              </div>
            </div>
          ))}
        </div>

        {/* pass map + depth */}
        <div>
          <Label>Mapa de pases · objetivos</Label>
          <svg viewBox="0 0 300 150" className="mt-2 w-full border border-ink/40" aria-hidden>
            <rect width="300" height="150" fill="#f4f3ef" />
            <rect x="0" width="30" height="150" fill="#c9d0e2" />
            <rect x="200" y="0" width="70" height="150" fill="#ffd23f" opacity="0.35" />
            {Array.from({ length: 10 }, (_, i) => (
              <line key={i} x1={30 + i * 27} x2={30 + i * 27} y1="0" y2="150" stroke="#1a1b1f" strokeOpacity="0.2" />
            ))}
            {[
              [235, 25],
              [225, 45],
              [250, 60],
              [240, 90],
              [215, 110],
              [190, 75],
              [260, 120],
            ].map(([x, y], i) => (
              <g key={i}>
                <line x1="120" y1="75" x2={x} y2={y} stroke="#2f56e6" strokeOpacity="0.45" />
                <circle cx={x} cy={y} r="3.5" fill="#2f56e6" />
              </g>
            ))}
            {[
              [210, 35],
              [245, 100],
            ].map(([x, y], i) => (
              <g key={i} stroke="#1a1b1f" strokeWidth="2">
                <line x1={x - 4} y1={y - 4} x2={x + 4} y2={y + 4} />
                <line x1={x + 4} y1={y - 4} x2={x - 4} y2={y + 4} />
              </g>
            ))}
            <circle cx="120" cy="75" r="4" fill="#1a1b1f" />
            <rect x="203" y="6" width="50" height="12" fill="#1a1b1f" />
            <text x="208" y="15" fontSize="7" fill="#f4f3ef" fontFamily="JetBrains Mono">ZONA #33</text>
          </svg>
          <div className="mt-2 flex gap-4 font-mono text-[9px] uppercase text-ink/70">
            <span><span className="text-blue">●</span> Completo</span>
            <span>✕ Defendido</span>
            <span><span className="inline-block size-2 bg-yellow/60" /> Zona de CB</span>
          </div>
          <div className="mt-5">
            <Label>Pases por profundidad</Label>
            <div className="mt-2 flex flex-col gap-2">
              {depth.map(([l, a, b]) => (
                <div key={l} className="grid grid-cols-[3.5rem_1fr_1rem] items-center gap-2 font-mono text-[9px]">
                  <span className="text-ink/70">{l}</span>
                  <div className="flex h-3">
                    <div className="bg-blue" style={{ width: `${a * 12}%` }} />
                    <div className="bg-yellow" style={{ width: `${b * 8}%` }} />
                  </div>
                  <span>{a}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* momentum + heatmap */}
        <div>
          <Label>Momentum</Label>
          <svg viewBox="0 0 280 90" className="mt-2 w-full" aria-hidden>
            <line x1="0" x2="280" y1="45" y2="45" stroke="#1a1b1f" strokeOpacity="0.4" />
            {momentum.map((v, i) => (
              <rect
                key={i}
                x={i * 10}
                width="6"
                y={v > 0 ? 45 - v * 3.6 : 45}
                height={Math.abs(v) * 3.6}
                fill={v > 0 ? '#2f56e6' : '#ffd23f'}
              />
            ))}
            {['Q1', 'Q2', 'Q3', 'Q4'].map((q, i) => (
              <text key={q} x={20 + i * 70} y="88" fontSize="7" fill="#1a1b1f" opacity="0.6" fontFamily="JetBrains Mono">
                {q}
              </text>
            ))}
          </svg>
          <div className="mt-4">
            <Label>Zonas de dominio</Label>
            <div className="mt-2 grid grid-cols-6 gap-0.5">
              {heat.flat().map((v, i) => (
                <div
                  key={i}
                  className="grid aspect-[1.4] place-items-center font-mono text-[9px]"
                  style={{
                    background: `color-mix(in srgb, #2f56e6 ${Math.round(v * 0.9)}%, #e7e9f2)`,
                    color: v > 50 ? '#f4f3ef' : '#1a1b1f',
                  }}
                >
                  {v}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* leaderboard */}
        <div className="flex flex-col">
          {board.map((b) => (
            <div key={b.n} className="flex items-center gap-4 border-b border-ink/30 py-3">
              <Hex n={b.n} filled={b.me} />
              <div className="leading-tight">
                <p className="font-mono text-[9px] text-ink/70">{b.pos}</p>
                <p className="font-grotesk text-xl font-semibold">{b.pd}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default function Analytics() {
  return (
    <section className="bg-blue px-5 pt-20 pb-20 text-paper md:px-16">
      <p className="font-mono text-[11px] uppercase tracking-wider text-paper/80">
        03 — Sobre mí / Análisis deportivo
      </p>
      <div className="mt-8 grid items-end gap-10 lg:grid-cols-[1.4fr_1fr]">
        <Reveal>
          <h2 className="font-display font-extrabold uppercase leading-[0.88] tracking-[-0.03em] text-[clamp(2.75rem,7vw,6.5rem)] lg:whitespace-nowrap">
            De la cancha
            <br />
            <span className="text-yellow">a los datos.</span>
          </h2>
        </Reveal>
        <Reveal delay={120}>
          <p className="max-w-md text-[15px] leading-relaxed">
            Como cornerback leo al receptor antes de que reaccione. Quiero que esa lectura se pueda
            medir: estadísticas por jugada, video y visualización de datos. Es lo que me gustaría
            estudiar.
          </p>
          <div className="mt-6 flex flex-wrap gap-2 font-mono text-[10px] font-bold uppercase tracking-wider">
            {['Estadísticas', 'Video', 'Visualización'].map((t) => (
              <span key={t} className="border border-paper/70 px-3 py-1.5">
                {t}
              </span>
            ))}
          </div>
        </Reveal>
      </div>
      <Reveal className="mt-14">
        <Dashboard />
      </Reveal>
    </section>
  )
}
