import Nav from './components/Nav'
import Hero from './components/Hero'
import Marquee from './components/Marquee'
import Numbers from './components/Numbers'
import Projects from './components/Projects'
import Services from './components/Services'
import About from './components/About'
import Analytics from './components/Analytics'
import Process from './components/Process'
import Stack from './components/Stack'

export default function App() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <Numbers />
        <Projects />
        <Services />
        <About />
        <Analytics />
        <Process />
        <Stack />
      </main>
    </>
  )
}
