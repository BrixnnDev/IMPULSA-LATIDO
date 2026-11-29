import { motion } from 'framer-motion'
import { FiShield, FiCheckCircle, FiEye, FiLock, FiHeart, FiCalendar, FiArrowRight } from 'react-icons/fi'
import { Link } from 'react-router-dom'
import { useCurrency } from '../context/CurrencyContext'

const reasons = [
  {
    icon: FiHeart,
    title: 'Impacto real',
    text: 'El 100% de tu donación va dirigida a programas que transforman vidas en comunidades vulnerables.',
  },
  {
    icon: FiEye,
    title: 'Transparencia total',
    text: 'Recibes reportes claros sobre cómo se usa tu aporte y el impacto generado en cada causa.',
  },
  {
    icon: FiLock,
    title: 'Pago seguro',
    text: 'Trabajamos con métodos confiables como Nequi, PayPal, Mercado Pago y tarjeta para proteger tu donación.',
  },
  {
    icon: FiShield,
    title: 'Confianza y respaldo',
    text: 'Somos una fundación comprometida con la honestidad, el cuidado de cada aporte y el respeto por quienes ayudamos.',
  },
]

export default function WhyDonate() {
  const { format, cfg } = useCurrency()

  return (
    <section id="por-que-donar" className="py-24 relative bg-gradient-to-b from-brand-primarySoft/20 to-brand-bg overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-30" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-brand-accent/10 rounded-full blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-14"
        >
          <span className="inline-block text-brand-action font-bold text-sm tracking-wider uppercase mb-3">
            Confianza y transparencia
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-brand-primary">
            ¿Por qué donar con Impulsa a Sanar?
          </h2>
          <p className="mt-4 text-brand-ink/75 text-lg">
            Tu generosidad merece seguridad, claridad y resultados. Aquí te contamos por qué donar con nosotros marca la diferencia.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10 items-center mb-14">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="grid sm:grid-cols-2 gap-4"
          >
            {reasons.map((item) => {
              const Icon = item.icon
              return (
                <div key={item.title} className="glass rounded-2xl p-5">
                  <div className="w-11 h-11 rounded-xl bg-brand-primarySoft text-brand-primary flex items-center justify-center mb-4">
                    <Icon size={20} />
                  </div>
                  <h3 className="font-bold text-brand-primary mb-2">{item.title}</h3>
                  <p className="text-sm text-brand-ink/75 leading-relaxed">{item.text}</p>
                </div>
              )
            })}
            <div className="sm:col-span-2 glass-dark rounded-2xl p-5 flex flex-col sm:flex-row gap-4 items-start sm:items-center">
              <div className="w-12 h-12 rounded-xl bg-brand-action text-white flex items-center justify-center shrink-0">
                <FiCheckCircle size={22} />
              </div>
              <div>
                <p className="font-bold text-brand-primary">Desde {format(cfg.min)} puedes ayudar</p>
                <p className="text-sm text-brand-ink/75">Donar es fácil, seguro y cada aporte suma a una causa real.</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="glass rounded-[2rem] p-3">
              <img
                src="https://images.unsplash.com/photo-1599059813005-11265ba4b4ce?auto=format&fit=crop&w=1200&q=80"
                alt="Comunidad beneficiada por donaciones"
                className="w-full h-[340px] sm:h-[420px] object-cover rounded-[1.5rem]"
                width="1200"
                height="800"
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="absolute -bottom-4 -left-2 sm:-left-4 glass rounded-2xl p-4 max-w-[240px]">
              <p className="text-sm font-bold text-brand-primary mb-1">Tu donación está protegida</p>
              <p className="text-xs text-brand-ink/70 leading-relaxed">Usamos canales de pago confiables y te mantenemos informado del impacto.</p>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass rounded-[2rem] p-8 sm:p-10 grid lg:grid-cols-2 gap-8 items-center"
        >
          <div>
            <span className="inline-flex items-center gap-2 text-brand-action font-bold text-sm uppercase tracking-wider mb-3">
              <FiCalendar /> Aporte mensual
            </span>
            <h3 className="font-display text-2xl sm:text-3xl font-bold text-brand-primary mb-4">
              Conviértete en aliado constante
            </h3>
            <p className="text-brand-ink/75 leading-relaxed mb-5">
              Con una suscripción mensual ayudas a que nuestros programas tengan continuidad. Empieza desde {format(cfg.monthlyMin ?? 5000)} al mes y cambia o cancela cuando lo necesites.
            </p>
            <ul className="space-y-3 text-sm text-brand-ink/75 mb-6">
              {[
                'Aporte automático cada mes, sin complicaciones.',
                'Mayor impacto sostenido en nuestras causas.',
                'Transparencia y reportes periódicos de resultados.',
              ].map((item) => (
                <li key={item} className="flex gap-3">
                  <FiCheckCircle className="text-brand-accent mt-0.5 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <Link
              to="/donar?modo=mensual"
              className="inline-flex items-center justify-center gap-2 bg-brand-action hover:bg-[#b91f1f] text-white px-6 py-3.5 rounded-xl font-bold shadow-lg shadow-brand-action/25 transition-all hover:-translate-y-0.5"
            >
              <FiHeart /> Suscribirme mensualmente
              <FiArrowRight />
            </Link>
          </div>
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1593113630400-ea4288922497?auto=format&fit=crop&w=1200&q=80"
              alt="Voluntarios apoyando una causa social"
              className="w-full h-72 object-cover rounded-3xl shadow-lg"
              width="1200"
              height="800"
              loading="lazy"
              decoding="async"
            />
            <div className="absolute bottom-4 left-4 right-4 glass rounded-xl p-4">
              <p className="font-bold text-brand-primary">Tu apoyo mensual crea estabilidad</p>
              <p className="text-sm text-brand-ink/70">Incluso un aporte pequeño, hecho cada mes, genera cambios grandes.</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
