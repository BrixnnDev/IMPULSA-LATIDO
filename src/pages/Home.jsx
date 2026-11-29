import Hero from '../components/Hero'
import Brands from '../components/Brands'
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
        <Brands />
        <About />
        <Causes />
        <Impact />
        <WhyDonate />
      </main>
      <Footer />
    </>
  )
}
