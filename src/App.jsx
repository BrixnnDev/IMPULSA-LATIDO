import { Routes, Route, useLocation } from 'react-router-dom'
import { useEffect, lazy, Suspense } from 'react'
import Navbar from './components/Navbar'
import Home from './pages/Home'

const DonatePage = lazy(() => import('./pages/DonatePage'))

function ScrollToTop() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      const id = hash.replace('#', '')
      const el = document.getElementById(id)
      if (el) {
        setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'start' }), 0)
        return
      }
    }
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname, hash])

  return null
}

function App() {
  return (
    <div className="min-h-screen bg-brand-bg text-brand-ink">
      <Navbar />
      <ScrollToTop />
      <Suspense fallback={<div className="pt-32 pb-20 text-center text-brand-primary/70 font-semibold">Cargando...</div>}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/donar" element={<DonatePage />} />
        </Routes>
      </Suspense>
    </div>
  )
}

export default App
