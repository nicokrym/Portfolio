import Nav from './components/Nav'
import Hero from './components/Hero'
import Marquee from './components/Marquee'
import Numbers from './components/Numbers'

export default function App() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <Numbers />
      </main>
    </>
  )
}
