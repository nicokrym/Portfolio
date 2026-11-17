const items = ['Fútbol americano', 'Análisis deportivo', 'C3PO', 'Restoman', 'Desarrollador']

export default function Marquee() {
  const row = [...items, ...items, ...items]
  return (
    <div className="my-8 overflow-hidden bg-blue py-4" aria-hidden>
      <div className="bg-yellow py-3">
        <div className="flex w-max animate-marquee">
          {[0, 1].map((k) => (
            <ul key={k} className="flex shrink-0">
              {row.map((t, i) => (
                <li
                  key={i}
                  className="flex items-center gap-6 pr-6 font-mono text-sm font-bold uppercase tracking-wider"
                >
                  {t} <span className="text-base">✦</span>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </div>
  )
}
