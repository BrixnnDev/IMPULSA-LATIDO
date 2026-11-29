import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiHeart, FiMenu, FiX, FiGlobe } from 'react-icons/fi'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import Logo from './Logo'
import { useCurrency } from '../context/CurrencyContext'

const links = [
  { label: 'Inicio', href: '/#inicio' },
  { label: 'Nosotros', href: '/#nosotros' },
  { label: 'Causas', href: '/#causas' },
  { label: 'Impacto', href: '/#impacto' },
  { label: 'Por qué donar', href: '/#por-que-donar' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()
  const { currency, setCurrency, currencies } = useCurrency()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleNav = (href) => {
    setOpen(false)
    if (href.startsWith('/#')) {
      const hash = href.replace('/', '')
      if (location.pathname !== '/') {
        navigate('/' + hash)
      } else {
        const el = document.getElementById(hash.replace('#', ''))
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }
    }
  }

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: 'easeOut' }}
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled ? 'py-3' : 'py-5'
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <nav
          className={`glass rounded-2xl px-5 sm:px-6 flex items-center justify-between transition-all duration-300 ${
            scrolled ? 'py-3 shadow-lg' : 'py-4'
          }`}
        >
          <Link to="/" className="flex items-center gap-3 group" onClick={() => handleNav('/#inicio')}>
            <span className="flex items-center justify-center group-hover:scale-105 transition-transform">
              <Logo className="w-14 h-14 sm:w-16 sm:h-16" />
            </span>
            <div className="leading-tight">
              <p className="text-lg sm:text-xl font-bold text-brand-primary tracking-wide">
                Impulsa a Sanar
              </p>
              <p className="font-display text-[11px] tracking-[0.2em] uppercase text-brand-action font-semibold">
                Fundación
              </p>
            </div>
          </Link>

          <div className="hidden md:flex items-center gap-1">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => { e.preventDefault(); handleNav(link.href) }}
                className="px-4 py-2 text-sm font-semibold text-brand-ink/75 hover:text-brand-primary hover:bg-brand-primarySoft rounded-lg transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-3">
            <div className="relative">
              <FiGlobe className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-primary/70 pointer-events-none" />
              <select
                value={currency}
                onChange={(e) => setCurrency(e.target.value)}
                className="appearance-none pl-9 pr-8 py-2.5 rounded-xl bg-white/70 border border-white text-sm font-semibold text-brand-primary outline-none hover:border-brand-accent/40 cursor-pointer"
                aria-label="Seleccionar moneda"
              >
                {Object.values(currencies).map((c) => (
                  <option key={c.code} value={c.code}>
                    {c.flag} {c.code}
                  </option>
                ))}
              </select>
            </div>
            <Link
              to="/donar"
              className="inline-flex items-center gap-2 bg-brand-action hover:bg-[#b91f1f] text-white px-5 py-2.5 rounded-xl font-semibold text-sm shadow-lg shadow-brand-action/25 transition-all hover:-translate-y-0.5"
            >
              <FiHeart />
              Donar ahora
            </Link>
          </div>

          <button
            type="button"
            className="md:hidden w-10 h-10 rounded-xl bg-white/70 border border-white text-brand-primary flex items-center justify-center"
            onClick={() => setOpen((v) => !v)}
            aria-label="Abrir menú"
          >
            {open ? <FiX size={22} /> : <FiMenu size={22} />}
          </button>
        </nav>

        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, y: -10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              className="md:hidden mt-3 glass rounded-2xl p-4"
            >
              <div className="flex flex-col gap-1">
                {links.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={(e) => { e.preventDefault(); handleNav(link.href) }}
                    className="px-4 py-3 text-sm font-semibold text-brand-ink hover:text-brand-primary hover:bg-brand-primarySoft rounded-xl transition-colors"
                  >
                    {link.label}
                  </a>
                ))}
                <div className="px-1 pt-2">
                  <label className="text-xs font-bold text-brand-primary/70 mb-1 block">Moneda</label>
                  <div className="relative">
                    <FiGlobe className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-primary/70 pointer-events-none" />
                    <select
                      value={currency}
                      onChange={(e) => setCurrency(e.target.value)}
                      className="w-full appearance-none pl-9 pr-8 py-3 rounded-xl bg-white/70 border border-white text-sm font-semibold text-brand-primary outline-none"
                    >
                      {Object.values(currencies).map((c) => (
                        <option key={c.code} value={c.code}>
                          {c.flag} {c.code} - {c.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
                <Link
                  to="/donar"
                  onClick={() => setOpen(false)}
                  className="mt-2 inline-flex items-center justify-center gap-2 bg-brand-action text-white px-5 py-3 rounded-xl font-semibold text-sm"
                >
                  <FiHeart />
                  Donar ahora
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  )
}
