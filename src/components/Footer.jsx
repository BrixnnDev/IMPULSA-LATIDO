import { FiHeart, FiMail, FiPhone, FiMapPin, FiInstagram, FiFacebook, FiTwitter } from 'react-icons/fi'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import Logo from './Logo'

const links = [
  { label: 'Inicio', href: '/#inicio' },
  { label: 'Nosotros', href: '/#nosotros' },
  { label: 'Causas', href: '/#causas' },
  { label: 'Impacto', href: '/#impacto' },
  { label: 'Por qué donar', href: '/#por-que-donar' },
]

export default function Footer() {
  const location = useLocation()
  const navigate = useNavigate()

  const handleNav = (e, href) => {
    if (!href.startsWith('/#')) return
    e.preventDefault()
    const hash = href.replace('/', '')
    if (location.pathname !== '/') {
      navigate('/' + hash)
    } else {
      const el = document.getElementById(hash.replace('#', ''))
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <footer className="relative bg-brand-primary text-white/85 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(251,139,36,0.18),transparent_55%)]" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4 pb-12 border-b border-white/10">
          <div className="lg:col-span-1">
            <a href="/#inicio" onClick={(e) => handleNav(e, '/#inicio')} className="flex items-center gap-3 mb-4">
              <span className="w-11 h-11 rounded-xl bg-white/10 border border-white/10 flex items-center justify-center">
                <Logo className="w-9 h-9" />
              </span>
              <div className="leading-tight">
                <p className="font-display text-xl font-bold text-white">Impulsa a Sanar</p>
                <p className="text-[11px] tracking-[0.2em] uppercase text-brand-accent font-semibold">Fundación</p>
              </div>
            </a>
            <p className="text-sm leading-relaxed text-white/75 max-w-sm">
              Conectamos corazones generosos con causas reales. Juntos llevamos alimento, educación, salud y esperanza.
            </p>
            <div className="flex gap-3 mt-5">
              {[FiInstagram, FiFacebook, FiTwitter].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  aria-label="Red social"
                  className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-brand-action hover:border-brand-action hover:text-white transition-colors"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4">Navegación</h4>
            <ul className="space-y-2.5">
              {links.map((link) => (
                <li key={link.href}>
                  <a href={link.href} onClick={(e) => handleNav(e, link.href)} className="text-sm text-white/75 hover:text-brand-accent transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4">Contacto</h4>
            <ul className="space-y-3 text-sm text-white/75">
              <li className="flex items-start gap-3">
                <FiMapPin className="text-brand-accent mt-0.5 shrink-0" />
                <span>Bogotá, Colombia</span>
              </li>
              <li className="flex items-center gap-3">
                <FiMail className="text-brand-accent shrink-0" />
                <a href="mailto:hola@impulsaasanar.org" className="hover:text-brand-accent transition-colors">
                  hola@impulsaasanar.org
                </a>
              </li>
              <li className="flex items-center gap-3">
                <FiPhone className="text-brand-accent shrink-0" />
                <a href="tel:+573001234567" className="hover:text-brand-accent transition-colors">
                  +57 300 123 4567
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4">Súmate al cambio</h4>
            <p className="text-sm text-white/75 mb-4 leading-relaxed">
              Tu donación, por pequeña que parezca, tiene el poder de transformar una vida.
            </p>
            <Link
              to="/donar"
              className="inline-flex items-center gap-2 bg-brand-action hover:bg-[#b91f1f] text-white px-5 py-3 rounded-xl font-semibold text-sm transition-colors"
            >
              <FiHeart />
              Donar ahora
            </Link>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-white/60">
          <p>© {new Date().getFullYear()} Impulsa a Sanar Fundación. Todos los derechos reservados.</p>
          <p>Hecho con <span className="text-brand-accent">♥</span> por una causa solidaria.</p>
        </div>
      </div>
    </footer>
  )
}
