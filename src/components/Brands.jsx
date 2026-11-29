import { motion } from 'framer-motion'
import { FiSmile, FiTrendingUp } from 'react-icons/fi'

const brands = [
  { name: 'Coca-Cola', category: 'Gaseosa', color: '#D62828', logo: '/Icons/Coca%20Cola.jpg' },
  { name: 'Pepsi', category: 'Gaseosa', color: '#0B3E91', logo: '/Icons/Pepsi.jpg' },
  { name: 'Sprite', category: 'Refresco', color: '#2E9E4F', logo: '/Icons/Sprite.jpg' },
  { name: 'Fanta', category: 'Gaseosa', color: '#F47B20', logo: '/Icons/Fanta.jpg' },
  { name: 'Gatorade', category: 'Hidratación', color: '#F26522', logo: '/Icons/Gatorade.jpg' },
  { name: 'Cristal', category: 'Agua', color: '#1D9BD1', logo: '/Icons/Agua%20Cristal.jpg' },
  { name: 'Hit', category: 'Jugos', color: '#E8A400', logo: '/Icons/Hit.jpg' },
  { name: 'Alpina', category: 'Lácteos', color: '#1E5AA8', logo: '/Icons/Alpin.jpg' },
  { name: 'Bimbo', category: 'Panadería', color: '#2B5FA8', logo: '/Icons/Bimbo.jpg' },
  { name: 'Juan Valdez', category: 'Café', color: '#7A4B2A', logo: '/Icons/Juan%20Valdez.jpg' },
  { name: 'Pony Malta', category: 'Malta', color: '#C99A00', logo: '/Icons/Pony%20Malta.jpg' },
  { name: 'Nestlé', category: 'Alimentos', color: '#8A5A3B', logo: '/Icons/Nestle.jpg' },
]

function BrandCard({ brand }) {
  return (
    <div className="glass rounded-2xl px-5 py-4 min-w-[180px] flex flex-col items-center justify-center gap-3 shrink-0 hover:-translate-y-1 transition-transform duration-300">
      <div className="h-14 w-full flex items-center justify-center bg-white/75 rounded-xl px-3">
        <img
          src={brand.logo}
          alt={`Logo de ${brand.name}`}
          className="max-h-10 w-auto max-w-full object-contain mix-blend-multiply"
          width="120"
          height="48"
          loading="lazy"
          decoding="async"
        />
      </div>
      <p className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-brand-ink/55">
        <span className="w-1.5 h-1.5 rounded-full shrink-0" style={{ backgroundColor: brand.color }} />
        {brand.category}
      </p>
    </div>
  )
}

function BrandRow({ duplicate = false }) {
  return (
    <div className={`flex gap-4 pr-4 ${duplicate ? 'brands-duplicate' : ''}`} aria-hidden={duplicate ? 'true' : undefined}>
      {brands.map((brand) => (
        <BrandCard key={brand.name} brand={brand} />
      ))}
    </div>
  )
}

export default function Brands() {
  return (
    <section id="marcas" className="py-16 bg-brand-bg relative overflow-hidden">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-primary/15 to-transparent" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8"
        >
          <div>
            <span className="inline-block text-brand-action font-bold text-sm tracking-wider uppercase mb-2">
              Aliados y marcas
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-brand-primary">
              Marcas que nos acompañan
            </h2>
          </div>
          <p className="text-sm text-brand-ink/65 max-w-md sm:text-right">
            El apoyo de marcas aliadas hace posible que cada donación llegue más lejos.
          </p>
        </motion.div>

        <div className="brands-fade overflow-hidden rounded-2xl">
          <div className="brands-marquee flex w-max py-2">
            <BrandRow />
            <BrandRow duplicate />
          </div>
        </div>

        <div className="mt-6 flex items-center justify-center gap-2 text-xs font-semibold text-brand-ink/50">
          <FiSmile className="text-brand-accent" />
          <span>Gracias a quienes suman esperanza con nosotros</span>
          <FiTrendingUp className="text-brand-accent" />
        </div>
      </div>
    </section>
  )
}
