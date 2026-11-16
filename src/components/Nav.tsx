import { useEffect, useState } from 'react'

const links = [
  { id: 'proyectos', label: '01 Proyectos' },
  { id: 'sobre-mi', label: '02 Sobre mí' },
  { id: 'contacto', label: '03 Contacto' },
]

export default function Nav() {
  const [active, setActive] = useState('proyectos')
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24)
      let current = 'proyectos'
      for (const l of links) {
        const el = document.getElementById(l.id)
        if (el && el.getBoundingClientRect().top < window.innerHeight * 0.4) current = l.id
      }
      setActive(current)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`sticky top-0 z-50 transition-colors duration-300 ${
        scrolled ? 'bg-paper/90 backdrop-blur border-b border-ink/10' : 'bg-paper'
      }`}
    >
      <nav className="mx-auto flex h-20 items-center justify-between px-5 md:px-16">
        <a href="#top" className="font-display text-lg font-extrabold tracking-tight uppercase">
          Nico Krym
        </a>
        <div className="flex items-center gap-4 md:gap-10">
          <ul className="hidden items-center gap-10 md:flex">
            {links.map((l) => (
              <li key={l.id}>
                <a
                  href={`#${l.id}`}
                  className={`font-mono text-xs uppercase tracking-wider pb-1 border-b-2 transition-colors ${
                    active === l.id
                      ? 'text-blue border-blue'
                      : 'border-transparent hover:text-blue'
                  }`}
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#contacto"
            className="bg-yellow px-5 py-3 font-mono text-xs font-bold uppercase tracking-wider transition-transform hover:-translate-y-0.5"
          >
            Escribime →
          </a>
        </div>
      </nav>
    </header>
  )
}
