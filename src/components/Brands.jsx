import { motion } from 'framer-motion'
import { FiDroplet, FiGlobe, FiSun, FiZap, FiCoffee, FiPackage, FiStar, FiHeart, FiAward, FiSmile, FiWind, FiTrendingUp } from 'react-icons/fi'

const brands = [
  { name: 'Coca-Cola', category: 'Gaseosa', color: '#D62828', icon: FiDroplet, mark: 'italic' },
  { name: 'Pepsi', category: 'Gaseosa', color: '#0B3E91', icon: FiGlobe },
  { name: 'Sprite', category: 'Refresco', color: '#2E9E4F', icon: FiWind },
  { name: 'Fanta', category: 'Gaseosa', color: '#F47B20', icon: FiSun },
  { name: 'Gatorade', category: 'Hidratación', color: '#F26522', icon: FiZap },
  { name: 'Cristal', category: 'Agua', color: '#1D9BD1', icon: FiDroplet },
  { name: 'Hit', category: 'Jugos', color: '#E8A400', icon: FiSun },
  { name: 'Alpina', category: 'Lácteos', color: '#1E5AA8', icon: FiHeart },
  { name: 'Bimbo', category: 'Panadería', color: '#2B5FA8', icon: FiPackage },
  { name: 'Juan Valdez', category: 'Café', color: '#7A4B2A', icon: FiCoffee },
  { name: 'Pony Malta', category: 'Malta', color: '#C99A00', icon: FiStar },
  { name: 'Nestlé', category: 'Alimentos', color: '#8A5A3B', icon: FiAward },
]

function BrandCard({ brand }) {
  const Icon = brand.icon
  return (
    <div className="glass rounded-2xl px-5 py-4 min-w-[180px] flex items-center gap-3 shrink-0 hover:-translate-y-1 transition-transform duration-300">
      <span
        className="w-11 h-11 rounded-xl text-white flex items-center justify-center shrink-0 shadow-sm"
        style={{ backgroundColor: brand.color }}
      >
        <Icon size={20} />
      </span>
      <div className="min-w-0">
        <p
          className={`font-extrabold text-lg leading-none truncate ${brand.mark ?? ''}`}
          style={{ color: brand.color }}
        >
          {brand.name}
        </p>
        <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-brand-ink/50 mt-1.5">
          {brand.category}
        </p>
      </div>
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
