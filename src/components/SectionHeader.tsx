import Reveal from './Reveal'

type Props = {
  label: string
  title: string
  count?: string
  caption?: string
  dark?: boolean
}

export default function SectionHeader({ label, title, count, caption, dark }: Props) {
  return (
    <div>
      <div className="flex items-center gap-4">
        <span
          className={`shrink-0 font-mono text-[11px] uppercase tracking-wider ${
            dark ? 'text-yellow' : 'text-blue'
          }`}
        >
          {label}
        </span>
        <span className={`h-px flex-1 ${dark ? 'bg-paper/30' : 'bg-ink/40'}`} />
      </div>
      <Reveal className="mt-6 flex flex-wrap items-end justify-between gap-6">
        <h2 className="font-display font-extrabold uppercase leading-[0.85] tracking-[-0.03em] text-[clamp(3.5rem,11vw,10.5rem)]">
          {title}
        </h2>
        {count && (
          <div className="pb-4 text-right">
            <p className="font-grotesk text-6xl font-medium leading-none text-blue lg:text-7xl">
              ({count})
            </p>
            {caption && (
              <p className="mt-3 font-mono text-[10px] uppercase tracking-wider">{caption}</p>
            )}
          </div>
        )}
      </Reveal>
    </div>
  )
}
