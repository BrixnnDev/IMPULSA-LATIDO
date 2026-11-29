import Hero from '../components/Hero'
import About from '../components/About'
import Causes from '../components/Causes'
import Impact from '../components/Impact'
import WhyDonate from '../components/WhyDonate'
import Footer from '../components/Footer'

export default function Home() {
  return (
    <>
      <main>
        <Hero />
        <About />
        <Causes />
        <Impact />
        <WhyDonate />
      </main>
      <Footer />
    </>
  )
}
