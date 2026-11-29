import { motion } from 'framer-motion'
import { FiTarget, FiEye, FiHeart } from 'react-icons/fi'

const values = [
  {
    icon: FiTarget,
    title: 'Misión',
    text: 'Impulsar ayuda real y oportuna a comunidades vulnerables, conectando donantes con causas transparentes que generan impacto duradero.',
  },
  {
    icon: FiEye,
    title: 'Visión',
    text: 'Ser la fundación de referencia en Colombia por nuestra transparencia, cercanía y capacidad de transformar vidas a través de la solidaridad.',
  },
  {
    icon: FiHeart,
    title: 'Valores',
    text: 'Actuamos con empatía, honestidad y compromiso. Cada aporte es tratado con respeto y cada beneficiario con dignidad.',
  },
]

export default function About() {
  return (
    <section id="nosotros" className="py-24 bg-brand-bg relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-brand-primary/20 to-transparent" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-14 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="absolute -inset-4 bg-gradient-to-br from-brand-primary/10 to-brand-accent/10 rounded-[2rem] blur-sm" />
            <div className="relative grid grid-cols-2 gap-4">
              <img
                src="https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&w=800&q=80"
                alt="Voluntarios organizando donaciones"
                className="rounded-3xl h-64 sm:h-80 w-full object-cover shadow-lg"
                width="800"
                height="1000"
                loading="lazy"
                decoding="async"
              />
              <img
                src="https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?auto=format&fit=crop&w=800&q=80"
                alt="Manos unidas en señal de ayuda"
                className="rounded-3xl h-64 sm:h-80 w-full object-cover shadow-lg mt-8"
                width="800"
                height="1000"
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 glass rounded-2xl px-6 py-4 text-center shadow-xl">
              <p className="text-3xl font-extrabold text-brand-action">8+</p>
              <p className="text-sm text-brand-ink/70 font-medium">Años transformando vidas</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7 }}
          >
            <span className="inline-block text-brand-action font-bold text-sm tracking-wider uppercase mb-3">
              Quiénes somos
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-brand-primary leading-tight">
              Una fundación con el corazón puesto en las personas
            </h2>
            <p className="mt-5 text-brand-ink/80 leading-relaxed text-lg">
              Nacimos del deseo de hacer que la solidaridad sea simple, transparente y cercana.
              En Impulsa a Sanar trabajamos de la mano con comunidades, voluntarios y donantes para
              que cada aporte llegue donde más se necesita.
            </p>

            <div className="mt-8 space-y-4">
              {values.map((item, i) => {
                const Icon = item.icon
                return (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="glass-dark rounded-2xl p-5 flex gap-4"
                  >
                    <div className="w-12 h-12 rounded-xl bg-brand-primary text-white flex items-center justify-center shrink-0">
                      <Icon size={22} />
                    </div>
                    <div>
                      <h3 className="font-bold text-brand-primary mb-1">{item.title}</h3>
                      <p className="text-sm text-brand-ink/75 leading-relaxed">{item.text}</p>
                    </div>
                  </motion.div>
                )
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
