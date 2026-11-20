import Reveal from './Reveal'

const MONO = 'JetBrains Mono, ui-monospace, monospace'
const BLUE = '#2f56e6'
const INK = '#1a1b1f'
const YELLOW = '#ffd23f'

/* ---------- datos (ilustrativos) ---------- */

const kpis = [
  { label: 'Pases defendidos', value: '7', delta: '▲ 2', tone: 'blue', spark: 'M0 14 C 8 6, 14 6, 20 12 S 32 18, 40 10 S 54 4, 62 12 S 76 16, 84 8' },
  { label: 'Yardas permitidas', value: '38', delta: '▼ 12 %', tone: 'yellow', spark: 'M0 12 C 8 18, 14 16, 20 10 S 32 6, 40 12 S 54 16, 62 8 S 76 6, 84 10' },
  { label: 'Tiempo de reacción', value: '0,42 s', delta: '▼ 0,05', tone: 'blue', spark: 'M0 14 C 8 8, 14 8, 20 14 S 32 16, 40 8 S 54 6, 62 12 S 76 4, 84 6' },
  { label: 'Efectividad', value: '64 %', delta: '▲ 6 %', tone: 'yellow', spark: 'M0 16 C 8 10, 14 10, 20 14 S 32 18, 40 10 S 54 6, 62 12 S 76 8, 84 4' },
] as const

const depth = [
  { label: '0–5 YD', blue: 94, yellow: 23, n: 5 },
  { label: '5–10 YD', blue: 70, yellow: 47, n: 5 },
  { label: '10–20 YD', blue: 70, yellow: 70, n: 6 },
  { label: '20+ YD', blue: 24, yellow: 24, n: 2 },
]

const momentum = [
  5, 9, 16, 12, 22, 10, 18, 10, 22, -20, -10, 0, -5, 0, -8, 10, 20, 16, 12, 24, 18, 22, 16, -5, -2, -12, -22,
  -26, -20, -14, -8, 0, 0, 14, 24, 44, 40, 30, 20, 18, 16, 10, -12,
]

const heat = [
  [8, 27, 9, 64, 78, 78],
  [14, 39, 32, 8, 53, 75],
  [69, 51, 14, 65, 8, 64],
  [47, 65, 51, 16, 66, 24],
]

const board = [
  { n: '33', pos: 'CB', pd: '7 PD', me: true },
  { n: '21', pos: 'FS', pd: '5 PD' },
  { n: '7', pos: 'LB', pd: '4 PD' },
  { n: '14', pos: 'SS', pd: '3 PD' },
]

// mapa de pases (coordenadas dentro del recuadro 267×121)
const QB = [114, 60]
const completes = [
  [139, 17], [143, 24], [149, 46], [155, 58], [146, 77], [172, 76], [208, 48], [152, 85], [156, 96], [165, 104],
]
const defended = [
  [158, 11], [183, 18], [145, 30], [165, 27], [187, 61], [194, 102], [134, 107],
]

/* ---------- piezas ---------- */

const Label = ({ children }: { children: string }) => (
  <p className="font-mono text-[11px] font-bold uppercase tracking-wider">{children}</p>
)

function Hex({ n, fill = 'none', stroke = INK, color = INK, size = 'h-14 w-[52px]' }: { n: string; fill?: string; stroke?: string; color?: string; size?: string }) {
  return (
    <svg viewBox="0 0 52 58" className={`${size} shrink-0`} aria-hidden>
      <path d="M26 2 L49 15 V43 L26 56 L3 43 V15 Z" fill={fill} stroke={stroke} strokeWidth="2.6" strokeLinejoin="round" />
      <text x="26" y="36.5" textAnchor="middle" fontSize="22" fontWeight="700" fontFamily="Space Grotesk" fill={color}>
        {n}
      </text>
    </svg>
  )
}

function PassMap() {
  return (
    <svg viewBox="0 0 267 121" className="block h-auto w-full" aria-hidden>
      <rect width="267" height="121" fill="#f4f3ef" />
      <rect width="22" height="121" fill="#d3d8ea" />
      <rect x="248" width="19" height="121" fill={YELLOW} opacity="0.45" />
      {Array.from({ length: 22 }, (_, i) => 22 + i * 10.3).map((x) => (
        <line key={x} x1={x} x2={x} y1="0" y2="121" stroke={INK} strokeOpacity="0.18" strokeWidth="0.5" />
      ))}
      {[40, 80].map((y) => (
        <line key={y} x1="22" x2="248" y1={y} y2={y} stroke={INK} strokeOpacity="0.25" strokeWidth="0.5" strokeDasharray="2 2" />
      ))}
      <rect x="127" y="0.5" width="110" height="38" fill={YELLOW} fillOpacity="0.32" stroke={INK} strokeOpacity="0.45" strokeWidth="0.5" strokeDasharray="2 1.5" />
      <text x="129" y="7" fontSize="5" fontWeight="700" fill={INK} fontFamily={MONO}>
        ZONA CB #33
      </text>
      <line x1="124" x2="124" y1="0" y2="121" stroke={BLUE} strokeWidth="1" />
      {defended.map(([x, y]) => (
        <line key={`d${x}${y}`} x1={QB[0]} y1={QB[1]} x2={x} y2={y} stroke={INK} strokeOpacity="0.55" strokeWidth="0.5" strokeDasharray="1.6 1.4" />
      ))}
      {completes.map(([x, y]) => (
        <line key={`c${x}${y}`} x1={QB[0]} y1={QB[1]} x2={x} y2={y} stroke={BLUE} strokeOpacity="0.8" strokeWidth="0.55" />
      ))}
      {completes.map(([x, y]) => (
        <circle key={`cp${x}${y}`} cx={x} cy={y} r="1.9" fill={BLUE} />
      ))}
      {defended.map(([x, y]) => (
        <g key={`dx${x}${y}`} stroke={INK} strokeWidth="1" strokeLinecap="round">
          <line x1={x - 2.4} y1={y - 2.4} x2={x + 2.4} y2={y + 2.4} />
          <line x1={x + 2.4} y1={y - 2.4} x2={x - 2.4} y2={y + 2.4} />
        </g>
      ))}
      <circle cx={QB[0]} cy={QB[1]} r="2.6" fill={INK} />
      <rect x="0.5" y="0.5" width="266" height="120" fill="none" stroke={INK} strokeWidth="1" />
    </svg>
  )
}

function Momentum() {
  const base = 45
  return (
    <svg viewBox="0 0 194 96" className="block h-auto w-full" aria-hidden>
      {[47, 96, 145].map((x) => (
        <line key={x} x1={x} x2={x} y1="0" y2="80" stroke={INK} strokeOpacity="0.2" strokeWidth="0.5" strokeDasharray="1 1.5" />
      ))}
      <line x1="0" x2="194" y1={base} y2={base} stroke={INK} strokeOpacity="0.35" strokeWidth="0.5" />
      {momentum.map((v, i) =>
        v === 0 ? null : (
          <rect
            key={i}
            x={2 + i * 4.47}
            width="3.1"
            y={v > 0 ? base - v : base}
            height={Math.abs(v)}
            fill={v > 0 ? BLUE : YELLOW}
          />
        ),
      )}
      {['1T', '2T', '3T', '4T'].map((q, i) => (
        <text key={q} x={24 + i * 49} y="92" textAnchor="middle" fontSize="5.2" fill={INK} opacity="0.6" fontFamily={MONO}>
          {q}
        </text>
      ))}
    </svg>
  )
}

function Heatmap() {
  return (
    <div className="relative grid grid-cols-6 gap-[3px]">
      {heat.flat().map((v, i) => (
        <div
          key={i}
          className="grid h-9 place-items-center font-mono text-[11px] font-bold"
          style={{
            background: `color-mix(in srgb, ${BLUE} ${Math.round(v * 0.82)}%, #eceef5)`,
            color: v >= 50 ? '#f4f3ef' : INK,
          }}
        >
          {v}
        </div>
      ))}
      {/* zona de Nico: últimas 3 celdas de la primera fila */}
      <div className="pointer-events-none absolute right-0 top-0 h-9 w-[calc(50%+1.5px)] outline-[2.5px] outline-yellow outline -outline-offset-1" />
    </div>
  )
}

function Dashboard() {
  return (
    <div className="bg-paper px-6 pt-5 pb-6 text-ink">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b-2 border-ink pb-4">
        <div className="flex items-center gap-4">
          <Hex n="K" fill={BLUE} stroke={BLUE} color="#f4f3ef" size="h-11 w-10" />
          <div>
            <p className="font-display text-[26px] font-extrabold uppercase leading-none tracking-tight">
              Informe de cobertura
            </p>
            <p className="mt-1.5 font-mono text-[10px] uppercase tracking-wider text-ink/60">
              Corsarios · Temporada 2026 · Semana 05 · CB #33
            </p>
          </div>
        </div>
        <span className="bg-yellow px-6 py-2.5 font-mono text-[10px] font-bold uppercase tracking-wider">
          Datos ilustrativos
        </span>
      </div>

      <div className="mt-4 grid gap-x-7 gap-y-10 md:grid-cols-2 xl:grid-cols-[188fr_267fr_194fr_117fr]">
        {/* KPIs */}
        <div className="xl:pt-6">
          {kpis.map((k) => (
            <div key={k.label} className="border-t-2 border-ink pt-2.5 pb-1.5">
              <div className="flex items-start justify-between">
                <p className="mt-3 font-mono text-[10px] uppercase tracking-wider">{k.label}</p>
                <span
                  className={`mt-2 px-2 py-1 font-mono text-[10px] font-bold ${
                    k.tone === 'blue' ? 'bg-blue text-paper' : 'bg-yellow text-ink'
                  }`}
                >
                  {k.delta}
                </span>
              </div>
              <div className="mt-1 flex items-end justify-between gap-2">
                <span className="font-grotesk text-[42px] font-medium leading-none tracking-tight">{k.value}</span>
                <svg viewBox="0 0 84 20" className="mb-1 h-8 w-[55%]" aria-hidden>
                  <path d={k.spark} fill="none" stroke={BLUE} strokeWidth="1.6" strokeLinecap="round" />
                </svg>
              </div>
            </div>
          ))}
        </div>

        {/* mapa + profundidad */}
        <div>
          <Label>Mapa de pases — objetivos</Label>
          <div className="mt-3">
            <PassMap />
          </div>
          <div className="mt-3 flex flex-wrap gap-x-7 gap-y-1 font-mono text-[9px] uppercase">
            <span className="flex items-center gap-1.5">
              <span className="size-1.5 rounded-full bg-blue" /> Completo
            </span>
            <span className="flex items-center gap-1.5">
              <span className="text-[11px] leading-none">✕</span> Defendido
            </span>
            <span className="flex items-center gap-1.5">
              <span className="h-2 w-3 bg-yellow/60" /> Zona de Nico
            </span>
          </div>
          <div className="mt-7">
            <Label>Pases por profundidad</Label>
            <div className="mt-3 flex flex-col gap-2.5">
              {depth.map((d) => (
                <div key={d.label} className="grid grid-cols-[4.6rem_1fr] items-center font-mono text-[9px]">
                  <span>{d.label}</span>
                  <div className="flex items-center gap-2">
                    <div className="flex h-[17px]" style={{ width: `${((d.blue + d.yellow) / 182) * 100}%` }}>
                      <div className="bg-blue" style={{ flex: d.blue }} />
                      <div className="bg-yellow" style={{ flex: d.yellow }} />
                    </div>
                    <span className="text-[11px] font-bold">{d.n}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* momentum + zonas */}
        <div>
          <Label>Momentum</Label>
          <div className="mt-3">
            <Momentum />
          </div>
          <div className="mt-3">
            <Label>Zonas de dominio</Label>
            <div className="mt-3">
              <Heatmap />
            </div>
          </div>
        </div>

        {/* ranking */}
        <div className="flex flex-col xl:pt-7">
          {board.map((b) => (
            <div key={b.n} className="flex items-center gap-3 border-b border-ink/70 py-3.5">
              <Hex n={b.n} fill={b.me ? YELLOW : 'none'} />
              <div className="leading-tight">
                <p className="font-mono text-[10px] font-bold">{b.pos}</p>
                <p className="font-grotesk text-[22px] font-bold">{b.pd}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function Corner({ className }: { className: string }) {
  return <span aria-hidden className={`pointer-events-none absolute size-3.5 border-paper/80 ${className}`} />
}

export default function Analytics() {
  return (
    <section className="relative bg-blue px-5 pt-10 pb-9 text-paper md:px-10">
      <p className="font-mono text-[13px] uppercase tracking-wider text-yellow">03 — Sobre mí / Análisis deportivo</p>
      <div className="mt-5 grid items-start gap-10 lg:grid-cols-[1fr_minmax(0,500px)] lg:gap-16">
        <Reveal>
          <h2 className="font-display font-extrabold uppercase leading-[0.9] tracking-[-0.02em] text-[clamp(3rem,7.1vw,6.7rem)] lg:whitespace-nowrap">
            De la cancha
            <br />
            <span className="text-yellow">a los datos.</span>
          </h2>
        </Reveal>
        <Reveal delay={120} className="lg:pt-1">
          <p className="text-[19px] leading-[1.45]">
            Como cornerback leo al receptor antes de que reaccione. Quiero que esa lectura se pueda
            medir: estadísticas por jugada, video y visualización de datos. Es lo que me gustaría
            estudiar.
          </p>
          <div className="mt-8 flex flex-wrap gap-2.5 font-mono text-[12px] font-bold uppercase tracking-wider">
            {['Estadísticas', 'Video', 'Visualización'].map((t) => (
              <span key={t} className="border-2 border-paper/90 px-3 py-1.5">
                {t}
              </span>
            ))}
          </div>
        </Reveal>
      </div>

      <div className="relative mt-8 md:mx-[-4px]">
        <Corner className="-left-6 -top-4 border-b-2 border-l-2 hidden md:block" />
        <Corner className="-right-6 -top-4 border-b-2 border-r-2 hidden md:block" />
        <Corner className="-left-6 -bottom-5 border-t-2 border-l-2 hidden md:block" />
        <Corner className="-right-6 -bottom-5 border-t-2 border-r-2 hidden md:block" />
        <Reveal>
          <Dashboard />
        </Reveal>
      </div>
    </section>
  )
}
