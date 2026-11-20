import { useState } from 'react'

export default function Hero() {
  const [photoOk, setPhotoOk] = useState(true)

  return (
    <section id="top" className="relative px-5 pt-6 pb-10 md:px-16">
      {/* vertical side label */}
      <p className="pointer-events-none absolute left-4 top-1/2 hidden -translate-y-1/2 -rotate-90 origin-center whitespace-nowrap font-mono text-[10px] uppercase tracking-[0.2em] text-ink/60 xl:block -translate-x-1/2">
        Portfolio — 2026 — Buenos Aires — Nico Krym
      </p>

      <div className="flex flex-wrap items-center justify-between gap-3 font-mono text-[11px] uppercase tracking-wider">
        <span className="animate-fade-in">Portfolio — 2026</span>
        <span className="hidden text-ink/70 lg:block">
          Fig. 01 / Desarrollador · Estudiante / Cornerback
        </span>
        <span className="flex items-center gap-2 bg-yellow px-3 py-1.5 font-bold">
          <span className="size-1.5 rounded-full bg-ink animate-pulse" /> Disponible para proyectos
        </span>
      </div>

      <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_1fr] lg:gap-16">
        <div>
          <h1 className="font-display font-extrabold uppercase leading-[0.82] tracking-[-0.03em]">
            <span className="hero-line inline-block bg-ink px-5 pt-4 pb-2 text-paper text-[clamp(4rem,13vw,12rem)] [animation-delay:100ms]">
              Nico
            </span>
            <br />
            <span className="hero-line mt-0 inline-block bg-blue px-5 pt-4 pb-2 text-paper text-[clamp(4rem,13vw,12rem)] [animation-delay:250ms]">
              Krym
            </span>
          </h1>
          <p className="mt-10 max-w-xl text-lg leading-relaxed text-ink/85 animate-fade-in [animation-delay:500ms]">
            Programo sistemas que se usan en la vida real: un robot humanoide y un restaurante. Y los
            domingos, placajes.
          </p>
        </div>

        <div className="flex flex-col gap-8">
          <div className="relative animate-fade-in [animation-delay:350ms]">
            <div className="absolute -left-3 top-3 h-full w-full bg-yellow" aria-hidden />
            <figure className="relative aspect-[4/2.9] overflow-hidden border-[6px] border-blue bg-ink">
              {photoOk ? (
                <img
                  src="/hero.webp"
                  alt="Nico Krym con el casco y la camiseta #33 de Corsarios"
                  className="h-full w-full object-cover object-[50%_38%]"
                  onError={() => setPhotoOk(false)}
                />
              ) : (
                <div className="grid h-full w-full place-items-center bg-[repeating-linear-gradient(45deg,#2a2b30_0_12px,#1a1b1f_12px_24px)] font-mono text-xs uppercase tracking-widest text-paper/60">
                  public/hero.jpg
                </div>
              )}
              <figcaption className="absolute bottom-4 left-4 bg-paper px-3 py-1.5 font-mono text-[10px] font-bold uppercase tracking-wider">
                Nico — Corsarios #33
              </figcaption>
            </figure>
          </div>

          <div className="ml-auto flex items-center gap-6 bg-yellow px-8 py-5 animate-fade-in [animation-delay:600ms]">
            <span className="font-grotesk text-6xl font-bold leading-none">#33</span>
            <span className="font-mono text-[11px] leading-snug">
              <b className="uppercase tracking-wider">N.º de camiseta</b>
              <br />
              Corsarios · Cornerback
            </span>
          </div>
        </div>
      </div>

      <div className="mt-10 flex items-center justify-between border-t border-ink/40 pt-4 font-mono text-[11px] uppercase tracking-wider">
        <span>34.6037° S / 58.3816° W — Buenos Aires</span>
        <a href="#proyectos" className="text-blue hover:underline">
          Scroll ↓
        </a>
      </div>
    </section>
  )
}
