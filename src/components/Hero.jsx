import { motion } from 'framer-motion'
import { FiArrowRight, FiShield, FiHeart, FiUsers } from 'react-icons/fi'
import { Link } from 'react-router-dom'
import { useCurrency } from '../context/CurrencyContext'

const stats = [
  { icon: FiUsers, value: '12K+', label: 'Personas ayudadas' },
  { icon: FiHeart, value: '850+', label: 'Donantes activos' },
  { icon: FiShield, value: '100%', label: 'Transparencia' },
]

export default function Hero() {
  const { format, cfg } = useCurrency()

  return (
    <section
      id="inicio"
      className="relative min-h-screen pt-32 pb-20 overflow-hidden bg-gradient-to-b from-brand-primarySoft/50 via-brand-bg to-brand-bg"
    >
      <div className="absolute inset-0 bg-grid opacity-60" />
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-brand-accent/15 rounded-full blur-3xl" />
      <div className="absolute top-1/2 -left-24 w-80 h-80 bg-brand-primary/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-72 h-72 bg-brand-action/10 rounded-full blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-14 items-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full text-sm font-semibold text-brand-primary mb-6">
            <span className="w-2 h-2 rounded-full bg-brand-accent animate-pulse" />
            Juntos impulsamos esperanza
          </span>

          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold leading-[1.05] text-brand-primary">
            Cada donación impulsa una nueva{' '}
            <span className="shimmer-text">esperanza</span>
          </h1>

          <p className="mt-6 text-lg text-brand-ink/80 max-w-xl leading-relaxed">
            En Impulsa a Sanar conectamos corazones generosos con causas reales.
            Cada aporte, desde <span className="font-bold text-brand-action">{format(cfg.min)}</span>,
            alimenta, educa y devuelve la esperanza a quienes más lo necesitan.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row gap-4">
            <Link
              to="/donar"
              className="inline-flex items-center justify-center gap-2 bg-brand-action hover:bg-[#b91f1f] text-white px-7 py-4 rounded-2xl font-bold shadow-xl shadow-brand-action/25 transition-all hover:-translate-y-1"
            >
              Hacer una donación
              <FiArrowRight />
            </Link>
            <a
              href="#causas"
              className="inline-flex items-center justify-center gap-2 glass text-brand-primary px-7 py-4 rounded-2xl font-bold hover:bg-white transition-all"
            >
              Conocer nuestras causas
            </a>
          </div>

          <div className="mt-10 grid grid-cols-3 gap-4 max-w-xl">
            {stats.map((stat, i) => {
              const Icon = stat.icon
              return (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + i * 0.12 }}
                  className="text-center sm:text-left"
                >
                  <div className="inline-flex w-10 h-10 rounded-xl bg-brand-primarySoft text-brand-primary items-center justify-center mb-2">
                    <Icon />
                  </div>
                  <p className="text-xl sm:text-2xl font-extrabold text-brand-primary">{stat.value}</p>
                  <p className="text-xs sm:text-sm text-brand-ink/65">{stat.label}</p>
                </motion.div>
              )
            })}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.15 }}
          className="relative"
        >
          <div className="relative glass rounded-[2rem] p-3 sm:p-4 animate-float">
            <img
              src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=1200&q=80"
              alt="Niños sonriendo, beneficiarios de la fundación"
              className="w-full h-[420px] sm:h-[520px] object-cover rounded-[1.5rem]"
              width="1200"
              height="800"
              decoding="async"
              fetchPriority="high"
            />
            <div className="absolute inset-0 rounded-[1.5rem] bg-gradient-to-t from-brand-primary/30 via-transparent to-transparent pointer-events-none m-3 sm:m-4" />
          </div>

          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6 }}
            className="absolute -left-2 sm:-left-6 bottom-10 glass rounded-2xl p-4 sm:p-5 max-w-[220px]"
          >
            <p className="text-sm text-brand-ink/65 mb-1">Donación mínima</p>
            <p className="text-2xl font-extrabold text-brand-action">{format(cfg.min)}</p>
            <p className="text-xs text-brand-ink/65 mt-1">Pequeños aportes, grandes cambios</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.75 }}
            className="absolute -right-2 sm:-right-4 top-10 glass rounded-2xl p-4 animate-float-delayed"
          >
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-full bg-brand-action text-white flex items-center justify-center">
                <FiHeart />
              </div>
              <div>
                <p className="font-bold text-brand-primary">+320 donaciones</p>
                <p className="text-xs text-brand-ink/65">este mes</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
