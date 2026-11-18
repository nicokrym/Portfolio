import Nav from './components/Nav'
import Hero from './components/Hero'
import Marquee from './components/Marquee'
import Numbers from './components/Numbers'
import Projects from './components/Projects'
import Services from './components/Services'
import About from './components/About'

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
      </main>
    </>
  )
}
