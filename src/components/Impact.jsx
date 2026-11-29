import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { FiUsers, FiPackage, FiMapPin, FiSmile } from 'react-icons/fi'

function Counter({ value, suffix = '' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.6 })
  const [display, setDisplay] = useState(0)

  useEffect(() => {
    if (!inView) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) {
      setDisplay(value)
      return
    }
    let frame
    const duration = 1600
    const start = performance.now()
    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setDisplay(Math.floor(eased * value))
      if (progress < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [inView, value])

  return (
    <span ref={ref}>
      {display.toLocaleString('es-CO')}
      {suffix}
    </span>
  )
}

const stats = [
  { icon: FiUsers, value: 12500, suffix: '+', label: 'Vidas impactadas', note: 'En comunidades vulnerables' },
  { icon: FiPackage, value: 4800, suffix: '+', label: 'Kits entregados', note: 'Alimentos, útiles y salud' },
  { icon: FiMapPin, value: 32, suffix: '', label: 'Comunidades', note: 'Acompañadas en el país' },
  { icon: FiSmile, value: 98, suffix: '%', label: 'Satisfacción', note: 'De beneficiarios y donantes' },
]

export default function Impact() {
  return (
    <section id="impacto" className="py-24 bg-brand-bg relative overflow-hidden">
      <div className="absolute -right-20 top-20 w-72 h-72 bg-brand-accent/15 rounded-full blur-3xl" />
      <div className="absolute -left-20 bottom-10 w-72 h-72 bg-brand-primary/10 rounded-full blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="glass rounded-[2rem] p-8 sm:p-12 lg:p-14">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <span className="inline-block text-brand-action font-bold text-sm tracking-wider uppercase mb-3">
                Nuestro impacto
              </span>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-brand-primary leading-tight">
                La transparencia se ve en los resultados
              </h2>
              <p className="mt-5 text-brand-ink/80 text-lg leading-relaxed max-w-xl">
                No solo contamos historias, medimos el cambio. Cada donación se convierte en acciones
                concretas que puedes seguir y sentir. Tu confianza es nuestro mayor compromiso.
              </p>
              <div className="mt-8 glass-dark rounded-2xl p-5 inline-flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-brand-action text-white flex items-center justify-center text-2xl font-bold">
                  ♥
                </div>
                <div>
                  <p className="font-bold text-brand-primary">Cada aporte cuenta</p>
                  <p className="text-sm text-brand-ink/75">Tu donación, grande o pequeña, ya está haciendo la diferencia.</p>
                </div>
              </div>
            </motion.div>

            <div className="grid grid-cols-2 gap-4 sm:gap-6">
              {stats.map((stat, i) => {
                const Icon = stat.icon
                return (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="bg-white/80 border border-white rounded-2xl p-5 sm:p-6 shadow-sm hover:shadow-md transition-shadow"
                  >
                    <div className="w-11 h-11 rounded-xl bg-brand-primarySoft text-brand-primary flex items-center justify-center mb-4">
                      <Icon size={20} />
                    </div>
                    <p className="text-2xl sm:text-3xl font-extrabold text-brand-primary">
                      <Counter value={stat.value} suffix={stat.suffix} />
                    </p>
                    <p className="font-semibold text-brand-ink mt-1 text-sm">{stat.label}</p>
                    <p className="text-xs text-brand-ink/60 mt-1">{stat.note}</p>
                  </motion.div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
