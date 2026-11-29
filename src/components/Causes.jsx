import { motion } from 'framer-motion'
import { FiBookOpen, FiHome, FiCoffee, FiHeart } from 'react-icons/fi'

const causes = [
  {
    icon: FiCoffee,
    title: 'Alimentación digna',
    desc: 'Llevamos mercados y comidas calientes a familias que enfrentan inseguridad alimentaria.',
    raised: 78,
    image: 'https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&w=900&q=80',
    color: 'from-brand-accent to-brand-action',
  },
  {
    icon: FiBookOpen,
    title: 'Educación para todos',
    desc: 'Becas, útiles escolares y espacios seguros para que niños y jóvenes sigan aprendiendo.',
    raised: 64,
    image: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=900&q=80',
    color: 'from-brand-primary to-[#243b66]',
  },
  {
    icon: FiHome,
    title: 'Hogares seguros',
    desc: 'Apoyamos mejoras de vivienda y refugio temporal para familias en situación vulnerable.',
    raised: 52,
    image: 'https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?auto=format&fit=crop&w=900&q=80',
    color: 'from-brand-accent to-[#d62828]',
  },
  {
    icon: FiHeart,
    title: 'Salud y bienestar',
    desc: 'Facilitamos jornadas médicas, medicamentos y acompañamiento emocional a comunidades.',
    raised: 71,
    image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=900&q=80',
    color: 'from-brand-action to-brand-accent',
  },
]

export default function Causes() {
  return (
    <section id="causas" className="py-24 relative bg-brand-primarySoft/25">
      <div className="absolute inset-0 bg-grid opacity-40" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-14"
        >
          <span className="inline-block text-brand-action font-bold text-sm tracking-wider uppercase mb-3">
            Nuestras causas
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-brand-primary">
            Elige la causa que mueve tu corazón
          </h2>
          <p className="mt-4 text-brand-ink/75 text-lg">
            Cada programa está diseñado para generar un cambio real y medible en la vida de las personas.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-6">
          {causes.map((cause, i) => {
            const Icon = cause.icon
            return (
              <motion.article
                key={cause.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -6 }}
                className="glass rounded-3xl overflow-hidden group"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={cause.image}
                    alt={cause.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    width="900"
                    height="600"
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="absolute top-4 left-4 w-11 h-11 rounded-xl bg-white/90 backdrop-blur text-brand-primary flex items-center justify-center shadow">
                    <Icon size={20} />
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-brand-primary mb-2">{cause.title}</h3>
                  <p className="text-sm text-brand-ink/75 leading-relaxed mb-5">{cause.desc}</p>
                  <div className="mb-2 flex justify-between text-xs font-semibold text-brand-ink/60">
                    <span>Progreso</span>
                    <span className="text-brand-action">{cause.raised}%</span>
                  </div>
                  <div className="h-2.5 bg-brand-primary/10 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${cause.raised}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: 0.2 + i * 0.1 }}
                      className={`h-full rounded-full bg-gradient-to-r ${cause.color}`}
                    />
                  </div>
                </div>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
