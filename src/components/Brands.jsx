import { motion } from 'framer-motion'
import { FiSmile, FiTrendingUp } from 'react-icons/fi'

const brands = [
  { name: 'Coca-Cola', logo: '/Icons/Coca%20Cola.jpg' },
  { name: 'Pepsi', logo: '/Icons/Pepsi.jpg' },
  { name: 'Sprite', logo: '/Icons/Sprite.jpg' },
  { name: 'Fanta', logo: '/Icons/Fanta.jpg' },
  { name: 'Gatorade', logo: '/Icons/Gatorade.jpg' },
  { name: 'Cristal', logo: '/Icons/Agua%20Cristal.jpg', portrait: true },
  { name: 'Hit', logo: '/Icons/Hit.jpg' },
  { name: 'Alpina', logo: '/Icons/Alpin.jpg' },
  { name: 'Bimbo', logo: '/Icons/Bimbo.jpg' },
  { name: 'Juan Valdez', logo: '/Icons/Juan%20Valdez.jpg' },
  { name: 'Pony Malta', logo: '/Icons/Pony%20Malta.jpg' },
  { name: 'Nestlé', logo: '/Icons/Nestle.jpg' },
]

function BrandCard({ brand }) {
  return (
    <div className="flex shrink-0 items-center justify-center p-1">
      <img
        src={brand.logo}
        alt={`Logo de ${brand.name}`}
        title={brand.name}
        className={`h-32 w-32 rounded-full bg-white ring-1 ring-brand-primary/10 shadow-md transition-transform duration-300 hover:scale-105 sm:h-36 sm:w-36 ${
          brand.portrait ? 'object-contain p-2' : 'object-cover'
        } mix-blend-multiply`}
        width="144"
        height="144"
        loading="lazy"
        decoding="async"
      />
    </div>
  )
}

function BrandRow({ duplicate = false }) {
  return (
    <div className={`flex gap-6 pr-6 ${duplicate ? 'brands-duplicate' : ''}`} aria-hidden={duplicate ? 'true' : undefined}>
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
