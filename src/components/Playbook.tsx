// Pizarra de jugada: 4 verticales vs. cover 3, dibujada en SVG.
const W = 900
const H = 600
const FIELD = { x: 40, y: 60, w: 800, h: 420 }
const yardNums = ['20', '30', '40', '50', '40', '30', '20']

function Marker({ x, y, n, label, dx = 16 }: { x: number; y: number; n: string; label: string; dx?: number }) {
  const w = label.length * 7.2 + 18
  return (
    <g>
      <circle cx={x} cy={y} r={11} fill="#ffd23f" />
      <text x={x} y={y + 4} textAnchor="middle" fontSize="10" fontWeight="700" fill="#1a1b1f" fontFamily="JetBrains Mono">
        {n}
      </text>
      <rect x={x + dx} y={y - 11} width={w} height={22} fill="#1a1b1f" />
      <text x={x + dx + 9} y={y + 4} fontSize="10" fill="#f4f3ef" fontFamily="JetBrains Mono">
        {label}
      </text>
    </g>
  )
}

function Tag({ x, y, label, dark }: { x: number; y: number; label: string; dark?: boolean }) {
  const w = label.length * 7.2 + 14
  return (
    <g>
      <rect x={x} y={y - 11} width={w} height={20} fill={dark ? '#1a1b1f' : '#ffd23f'} />
      <text x={x + 7} y={y + 3} fontSize="10" fontWeight="700" fill={dark ? '#f4f3ef' : '#1a1b1f'} fontFamily="JetBrains Mono">
        {label}
      </text>
    </g>
  )
}

const Ex = ({ x, y }: { x: number; y: number }) => (
  <g stroke="#f4f3ef" strokeWidth="2.2" strokeLinecap="round">
    <line x1={x - 6} y1={y - 6} x2={x + 6} y2={y + 6} />
    <line x1={x + 6} y1={y - 6} x2={x - 6} y2={y + 6} />
  </g>
)
const Oh = ({ x, y }: { x: number; y: number }) => (
  <circle cx={x} cy={y} r={6.5} fill="none" stroke="#f4f3ef" strokeWidth="2" />
)

export default function Playbook() {
  const los = 330 // line of scrimmage (x)
  const cols = Array.from({ length: 21 }, (_, i) => FIELD.x + (i * FIELD.w) / 20)
  return (
    <figure className="bg-blue">
      <svg viewBox={`0 0 ${W} ${H}`} className="block h-auto w-full" role="img" aria-label="Pizarra de jugada: 4 verticales contra cover 3">
        <defs>
          <marker id="arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M0 0 L10 5 L0 10 z" fill="#f4f3ef" />
          </marker>
          <pattern id="hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <line x1="0" y1="0" x2="0" y2="8" stroke="#ffffff" strokeOpacity="0.08" strokeWidth="4" />
          </pattern>
        </defs>

        <text x={FIELD.x} y={36} fontSize="10" fill="#f4f3ef" opacity="0.8" fontFamily="JetBrains Mono">
          PLANO 01 — PIZARRA DE JUGADA
        </text>
        <text x={FIELD.x + FIELD.w} y={36} textAnchor="end" fontSize="10" fill="#f4f3ef" opacity="0.8" fontFamily="JetBrains Mono">
          SENTIDO DEL ATAQUE →
        </text>

        {/* field */}
        <rect x={FIELD.x} y={FIELD.y} width={FIELD.w} height={FIELD.h} fill="none" stroke="#f4f3ef" strokeOpacity="0.7" />
        <rect x={420} y={FIELD.y} width={300} height={FIELD.h} fill="url(#hatch)" />
        {cols.map((x, i) => (
          <line key={i} x1={x} x2={x} y1={FIELD.y} y2={FIELD.y + FIELD.h} stroke="#f4f3ef" strokeOpacity={i % 2 ? 0.18 : 0.4} />
        ))}
        {/* hash marks */}
        {Array.from({ length: 80 }, (_, i) => FIELD.x + (i * FIELD.w) / 80).map((x) => (
          <g key={x} stroke="#f4f3ef" strokeOpacity="0.4">
            <line x1={x} x2={x} y1={FIELD.y + 140} y2={FIELD.y + 146} />
            <line x1={x} x2={x} y1={FIELD.y + 274} y2={FIELD.y + 280} />
          </g>
        ))}
        {yardNums.map((n, i) => (
          <g key={i} fontFamily="Space Grotesk" fontSize="18" fontWeight="600" fill="#f4f3ef" opacity="0.75" textAnchor="middle">
            <text x={FIELD.x + 40 + (i * 720) / 6} y={FIELD.y + 40}>{n}</text>
            <text x={FIELD.x + 40 + (i * 720) / 6} y={FIELD.y + FIELD.h - 26}>{n}</text>
          </g>
        ))}
        {['1/3', '1/3', '1/3'].map((t, i) => (
          <text key={i} x={760} y={FIELD.y + 80 + i * 130} fontSize="22" fill="#f4f3ef" opacity="0.3" fontFamily="Space Grotesk">
            {t}
          </text>
        ))}

        {/* line of scrimmage */}
        <line x1={los} x2={los} y1={FIELD.y} y2={FIELD.y + FIELD.h} stroke="#ffd23f" strokeDasharray="4 4" strokeWidth="1.5" />

        {/* offense */}
        {[170, 200, 225, 250, 275, 300].map((y) => (
          <Oh key={y} x={los - 18} y={y + FIELD.y} />
        ))}
        <Oh x={los - 55} y={FIELD.y + 237} />
        <Oh x={los - 18} y={FIELD.y + 80} />
        <Oh x={los - 18} y={FIELD.y + 390} />

        {/* routes */}
        <g fill="none" stroke="#f4f3ef" strokeWidth="1.6" markerEnd="url(#arrow)">
          <path d={`M${los - 12} ${FIELD.y + 80} H 760`} />
          <path d={`M${los - 12} ${FIELD.y + 170} L 430 ${FIELD.y + 160} L 530 ${FIELD.y + 210}`} />
          <path d={`M${los - 12} ${FIELD.y + 300} L 395 ${FIELD.y + 330}`} />
          <path d={`M${los - 12} ${FIELD.y + 390} L 360 ${FIELD.y + 390} L 395 ${FIELD.y + 330}`} />
        </g>
        <path d={`M${los - 55} ${FIELD.y + 237} L ${los - 30} ${FIELD.y + 237} L ${los - 30} ${FIELD.y + 300}`} fill="none" stroke="#f4f3ef" strokeOpacity="0.6" strokeWidth="1.4" />
        <path d={`M${los + 12} ${FIELD.y + 50} H 540`} fill="none" stroke="#ffd23f" strokeDasharray="5 4" strokeWidth="1.6" markerEnd="url(#arrow)" />

        {/* defense */}
        <circle cx={los + 4} cy={FIELD.y + 50} r={10} fill="none" stroke="#f4f3ef" strokeWidth="2" />
        <Ex x={los + 4} y={FIELD.y + 50} />
        <Ex x={los + 22} y={FIELD.y + 160} />
        <Ex x={los + 22} y={FIELD.y + 215} />
        <Ex x={los + 22} y={FIELD.y + 262} />
        <Ex x={los + 60} y={FIELD.y + 300} />
        <Ex x={450} y={FIELD.y + 220} />
        <Ex x={430} y={FIELD.y + 120} />
        <Ex x={350} y={FIELD.y + 395} />

        <Tag x={los - 40} y={FIELD.y + 30} label="LOS" />
        <Tag x={los - 2} y={FIELD.y + 76} label="CB #33" />
        <Tag x={410} y={FIELD.y + 395} label="3.º DOWN" dark />
        <Marker x={400} y={FIELD.y + 102} n="01" label="LEO AL RECEPTOR · 7 YD" dx={14} />
        <Marker x={210} y={FIELD.y + 155} n="02" label="EL JUGADOR, UNA JUGADA" dx={14} />
        <Marker x={600} y={FIELD.y + 283} n="03" label="REPETIR, CORREGIR, REPETIR" dx={-232} />

        {/* scale */}
        <g fontSize="9" fill="#f4f3ef" opacity="0.7" fontFamily="JetBrains Mono">
          <line x1={los - 80} x2={460} y1={FIELD.y + FIELD.h + 14} y2={FIELD.y + FIELD.h + 14} stroke="#f4f3ef" />
          <text x={330} y={FIELD.y + FIELD.h + 30}>12,5 YD — ZONA CORTA</text>
          <text x={600} y={FIELD.y + FIELD.h + 30}>21 YD — ZONA PROFUNDA</text>
        </g>

        {/* footer table */}
        <g fontFamily="JetBrains Mono" fill="#f4f3ef">
          <rect x={FIELD.x} y={530} width={FIELD.w} height={50} fill="none" stroke="#f4f3ef" strokeOpacity="0.7" />
          {[
            [0, 'JUGADA', '4 VERTICALES VS. COVER 3'],
            [400, 'ESCALA', '1 : 200'],
            [540, 'EQUIPO', 'CORSARIOS'],
            [700, 'PLANO', '01 / 02'],
          ].map(([dx, k, v]) => (
            <g key={k as string}>
              {dx !== 0 && <line x1={FIELD.x + (dx as number)} x2={FIELD.x + (dx as number)} y1={530} y2={580} stroke="#f4f3ef" strokeOpacity="0.7" />}
              <text x={FIELD.x + (dx as number) + 12} y={548} fontSize="8" opacity="0.7">{k}</text>
              <text x={FIELD.x + (dx as number) + 12} y={568} fontSize="12">{v}</text>
            </g>
          ))}
        </g>
      </svg>
    </figure>
  )
}
