// Pizarra de jugada: 4 verticales vs. cover 3, dibujada en SVG.
// Coordenadas en el sistema del diseño (viewBox desplazado para usarlas tal cual).

const PAPER = '#f4f3ef'
const INK = '#1a1b1f'
const YELLOW = '#ffd23f'
const MONO = 'JetBrains Mono, ui-monospace, monospace'

const F = { x1: 58, x2: 501, y1: 76, y2: 452 } // campo
const LOS = 190 // línea de scrimmage
const FIRST_DOWN = 262
const yardX = [66, 137, 208, 279, 350, 421, 492]
const yardNums = ['20', '30', '40', '50', '40', '30', '20']

function DarkLabel({ x, y, text }: { x: number; y: number; text: string }) {
  const w = text.length * 4.25 + 10
  return (
    <g>
      <rect x={x} y={y - 6.5} width={w} height={13} fill={INK} stroke={PAPER} strokeOpacity="0.35" strokeWidth="0.5" />
      <text x={x + 5} y={y + 2.3} fontSize="6.2" fill={PAPER} fontFamily={MONO} letterSpacing="0.2">
        {text}
      </text>
    </g>
  )
}

function YellowTag({ x, y, text }: { x: number; y: number; text: string }) {
  const w = text.length * 4.3 + 10
  return (
    <g>
      <rect x={x} y={y - 6} width={w} height={12} fill={YELLOW} />
      <text x={x + 5} y={y + 2.2} fontSize="6.2" fontWeight="700" fill={INK} fontFamily={MONO}>
        {text}
      </text>
    </g>
  )
}

function Num({ x, y, n }: { x: number; y: number; n: string }) {
  return (
    <g>
      <circle cx={x} cy={y} r={7} fill={YELLOW} />
      <text x={x} y={y + 2.2} textAnchor="middle" fontSize="6.2" fontWeight="700" fill={INK} fontFamily={MONO}>
        {n}
      </text>
    </g>
  )
}

const X = ({ x, y, label }: { x: number; y: number; label?: string }) => (
  <g>
    <g stroke={PAPER} strokeWidth="1.6" strokeLinecap="round">
      <line x1={x - 4} y1={y - 4} x2={x + 4} y2={y + 4} />
      <line x1={x + 4} y1={y - 4} x2={x - 4} y2={y + 4} />
    </g>
    {label && (
      <text x={x + 6} y={y + 2} fontSize="5" fill={PAPER} opacity="0.8" fontFamily={MONO}>
        {label}
      </text>
    )}
  </g>
)

const O = ({ x, y, label }: { x: number; y: number; label?: string }) => (
  <g>
    <circle cx={x} cy={y} r={3.6} fill="none" stroke={PAPER} strokeWidth="1.3" />
    {label && (
      <text x={x - 6} y={y + 2} textAnchor="end" fontSize="5" fill={PAPER} opacity="0.8" fontFamily={MONO}>
        {label}
      </text>
    )}
  </g>
)

export default function Playbook() {
  const minor = Array.from({ length: 13 }, (_, i) => 66 + i * 35.5)
  const hashes = Array.from({ length: 89 }, (_, i) => F.x1 + i * 5)

  return (
    <figure className="h-full bg-blue">
      <svg
        viewBox="21 47 517 473"
        className="block h-full w-full"
        preserveAspectRatio="xMidYMid meet"
        role="img"
        aria-label="Pizarra de jugada: 4 verticales contra cover 3"
      >
        <defs>
          <marker id="pb-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
            <path d="M0 0 L10 5 L0 10 z" fill={PAPER} />
          </marker>
          <marker id="pb-arrow-y" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
            <path d="M0 0 L10 5 L0 10 z" fill={YELLOW} />
          </marker>
        </defs>

        {/* header */}
        <text x={58} y={63} fontSize="6.2" fontWeight="700" fill={YELLOW} fontFamily={MONO} letterSpacing="0.3">
          PLANO 01 — PIZARRA DE JUGADAS
        </text>
        <text x={497} y={63} textAnchor="end" fontSize="6" fill={PAPER} opacity="0.85" fontFamily={MONO} letterSpacing="0.3">
          SENTIDO DEL ATAQUE →
        </text>

        {/* bandas alternas + zona profunda más clara */}
        {minor.slice(0, -1).map((x, i) =>
          i % 2 === 0 ? <rect key={x} x={x} y={F.y1} width={35.5} height={F.y2 - F.y1} fill={PAPER} opacity="0.045" /> : null,
        )}
        <rect x={279} y={F.y1} width={F.x2 - 279} height={F.y2 - F.y1} fill={PAPER} opacity="0.09" />

        {/* líneas de yarda */}
        {minor.map((x, i) => (
          <line key={x} x1={x} x2={x} y1={F.y1} y2={F.y2} stroke={PAPER} strokeOpacity={i % 2 === 0 ? 0.55 : 0.25} strokeWidth="0.8" />
        ))}
        <line x1={F.x1} x2={F.x1} y1={F.y1} y2={F.y2} stroke={PAPER} strokeOpacity="0.6" strokeWidth="0.8" />
        <line x1={F.x2} x2={F.x2} y1={F.y1} y2={F.y2} stroke={PAPER} strokeOpacity="0.6" strokeWidth="0.8" />

        {/* bordes superior/inferior con marcas */}
        {[F.y1, F.y2].map((y) => (
          <g key={y}>
            <line x1={F.x1} x2={F.x2} y1={y} y2={y} stroke={PAPER} strokeOpacity="0.6" strokeWidth="0.8" />
            {hashes.map((x) => (
              <line key={x} x1={x} x2={x} y1={y === F.y1 ? y : y - 3} y2={y === F.y1 ? y + 3 : y} stroke={PAPER} strokeOpacity="0.45" strokeWidth="0.5" />
            ))}
          </g>
        ))}

        {/* hash marks punteados */}
        {[203, 327].map((y) => (
          <line key={y} x1={F.x1} x2={F.x2} y1={y} y2={y} stroke={PAPER} strokeOpacity="0.55" strokeWidth="0.8" strokeDasharray="1.5 3.5" />
        ))}

        {/* números de yarda */}
        {yardX.map((x, i) => i === 5 ? null : (
          <g key={i} fontSize="9" fill={PAPER} fontFamily={MONO} textAnchor="middle" opacity="0.85">
            <text x={x} y={137}>{yardNums[i]}</text>
            <text x={x} y={401}>{yardNums[i]}</text>
          </g>
        ))}

        {/* tercios cover 3 */}
        {[139, 266, 392].map((y) => (
          <text key={y} x={441} y={y + 6} textAnchor="middle" fontSize="16" fill={YELLOW} opacity="0.55" fontFamily={MONO}>
            1/3
          </text>
        ))}

        {/* zonas (rectángulos redondeados) */}
        {[
          [92, 168],
          [212, 288],
          [300, 372],
          [382, 450],
        ].map(([y1, y2]) => (
          <rect key={y1} x={213} y={y1} width={62} height={y2 - y1} rx={8} fill={PAPER} fillOpacity="0.07" stroke={PAPER} strokeOpacity="0.3" strokeWidth="0.6" strokeDasharray="2 2" />
        ))}

        {/* LOS y primer down */}
        <line x1={LOS} x2={LOS} y1={F.y1} y2={F.y2} stroke={YELLOW} strokeWidth="1.2" />
        <line x1={FIRST_DOWN} x2={FIRST_DOWN} y1={F.y1} y2={F.y2} stroke={PAPER} strokeOpacity="0.8" strokeWidth="0.9" strokeDasharray="3 3" />

        {/* cobertura (arco punteado) */}
        <path d="M188 236 Q 262 186 345 262" fill="none" stroke={PAPER} strokeOpacity="0.6" strokeWidth="0.8" strokeDasharray="2.5 2.5" />

        {/* rutas */}
        <g fill="none" stroke={PAPER} strokeWidth="1.2" markerEnd="url(#pb-arrow)">
          <path d="M188 110 L 390 93" />
          <path d="M183 188 L 245 188 L 343 262" />
          <path d="M213 300 L 236 228" />
          <path d="M188 241 Q 150 290 156 342 L 246 372" />
          <path d="M261 392 L 276 422" />
        </g>
        <path d="M343 262 L 385 318" fill="none" stroke={PAPER} strokeWidth="1.2" />
        <circle cx={343} cy={262} r={1.6} fill={PAPER} />
        <path d="M188 345 L 210 380 L 246 386" fill="none" stroke={PAPER} strokeWidth="1.2" markerEnd="url(#pb-arrow)" />
        <path d="M249 98 L 312 93" fill="none" stroke={YELLOW} strokeWidth="1.2" strokeDasharray="3 2.5" markerEnd="url(#pb-arrow-y)" />

        {/* ataque */}
        <O x={184} y={110} />
        <O x={179} y={188} />
        {[236, 251, 266, 281, 297, 313].map((y) => (
          <O key={y} x={184} y={y} />
        ))}
        <O x={155} y={266} label="QB" />
        <O x={155} y={290} label="RB" />

        {/* defensa */}
        <circle cx={240} cy={99} r={7} fill="none" stroke={YELLOW} strokeWidth="1.4" />
        <g stroke={YELLOW} strokeWidth="1.4" strokeLinecap="round">
          <line x1={235.5} y1={94.5} x2={244.5} y2={103.5} />
          <line x1={244.5} y1={94.5} x2={235.5} y2={103.5} />
        </g>
        <X x={223} y={216} />
        <X x={199} y={231} />
        <X x={222} y={267} />
        <X x={199} y={262} />
        <X x={199} y={283} />
        <X x={199} y={302} />
        <X x={223} y={317} />
        <X x={250} y={345} label="SS" />
        <X x={290} y={266} label="FS" />
        <X x={240} y={434} />

        {/* etiquetas */}
        <YellowTag x={195} y={90} text="LOS" />
        <YellowTag x={222} y={118} text="CB #33" />
        <Num x={269} y={154} n="01" />
        <DarkLabel x={281} y={154} text="LEO AL RECEPTOR · 7 YD" />
        <Num x={127} y={202} n="02" />
        <DarkLabel x={139} y={202} text="11 JUGADORES, UNA JUGADA" />
        <Num x={385} y={323} n="03" />
        <DarkLabel x={293} y={340} text="REPETIR, CORREGIR, REPETIR" />
        <DarkLabel x={267} y={442} text="1.º DOWN" />

        {/* medida lateral */}
        <g stroke={PAPER} strokeOpacity="0.7" strokeWidth="0.6">
          <line x1={511} x2={511} y1={F.y1} y2={F.y2} />
          <line x1={508} x2={514} y1={F.y1} y2={F.y1} />
          <line x1={508} x2={514} y1={F.y2} y2={F.y2} />
        </g>
        <rect x={515} y={232} width={9} height={66} fill="#2f56e6" />
        <text x={0} y={0} fontSize="5.4" fill={PAPER} opacity="0.85" fontFamily={MONO} transform="translate(521 265) rotate(-90)" textAnchor="middle">
          53,3 YD · ANCHO
        </text>

        {/* escala inferior */}
        <g stroke={PAPER} strokeOpacity="0.7" strokeWidth="0.6">
          <line x1={LOS} x2={F.x2} y1={466} y2={466} />
          {[LOS, 279, F.x2].map((x) => (
            <line key={x} x1={x} x2={x} y1={463} y2={469} />
          ))}
        </g>
        <text x={235} y={479} textAnchor="middle" fontSize="5.4" fill={PAPER} opacity="0.85" fontFamily={MONO}>
          12,5 YD · ZONA CORTA
        </text>
        <text x={377} y={479} textAnchor="middle" fontSize="5.4" fill={PAPER} opacity="0.85" fontFamily={MONO}>
          31 YD · ZONA PROFUNDA
        </text>

        {/* tabla inferior */}
        <g fontFamily={MONO} fill={PAPER}>
          <rect x={F.x1} y={486} width={F.x2 - F.x1} height={30} fill="none" stroke={PAPER} strokeOpacity="0.8" strokeWidth="0.8" />
          {(
            [
              [58, 'JUGADA', '4 VERTICALES VS. COVER 3'],
              [250, 'ESCALA', '1 : 200'],
              [328, 'EQUIPO', 'CORSARIOS'],
              [438, 'PLANO', '01 / 02'],
            ] as const
          ).map(([x, k, v]) => (
            <g key={k}>
              {x !== 58 && <line x1={x} x2={x} y1={486} y2={516} stroke={PAPER} strokeOpacity="0.8" strokeWidth="0.8" />}
              <text x={x + 5} y={495} fontSize="5" opacity="0.75">
                {k}
              </text>
              <text x={x + 5} y={508} fontSize="7.6" fontWeight="500">
                {v}
              </text>
            </g>
          ))}
        </g>
      </svg>
    </figure>
  )
}
