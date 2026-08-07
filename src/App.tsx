import Nav from './components/Nav'
import Hero from './components/Hero'
import Problem from './components/Problem'
import DemoJourneys from './components/DemoJourneys'
import HowItWorks from './components/HowItWorks'
import TrustAndSafety from './components/TrustAndSafety'
import Architecture from './components/Architecture'
import Vision from './components/Vision'
import Team from './components/Team'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="min-h-screen">
      <Nav />
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <Problem />
        <DemoJourneys />
        <HowItWorks />
        <TrustAndSafety />
        <Architecture />
        <Vision />
        <Team />
      </main>
      <Footer />
    </div>
  )
}
