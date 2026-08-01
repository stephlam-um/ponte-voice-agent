import Nav from './components/Nav'
import Hero from './components/Hero'
import Team from './components/Team'
import Project from './components/Project'
import PainPoints from './components/PainPoints'
import Highlights from './components/Highlights'
import Goals from './components/Goals'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="min-h-screen">
      <Nav />
      <main>
        <Hero />
        <Team />
        <Project />
        <PainPoints />
        <Highlights />
        <Goals />
      </main>
      <Footer />
    </div>
  )
}
