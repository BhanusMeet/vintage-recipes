import { useData } from '../../services/dataService'
import { resolveImg } from '../../lib/art'
import { Reveal, SectionHead } from '../ui'
import { ParallaxImg } from '../Scroll'

export default function Categories({ active, onPick }) {
  const cats = useData('categories')
  const products = useData('products')
  return (
    <section id="categories" className="relative scroll-mt-20">
      <div className="mx-auto max-w-7xl px-5 py-28 md:px-10">
        <SectionHead eyebrow="The collection" title="Three kitchens, one shelf" intro="Pickles cured in the sun, chutneys made to order and chips fried in small batches. Choose one to filter the shelf below." />
        <div className={`no-scrollbar -mx-5 flex gap-6 overflow-x-auto px-5 pb-4 md:mx-0 md:grid md:grid-cols-2 md:overflow-visible md:px-0 ${cats.length === 3 ? 'lg:grid-cols-3' : 'lg:grid-cols-4'}`}>
          {cats.map((c, i) => {
            const count = products.filter((p) => p.category === c.id).length
            const on = active === c.id
            return (
              <Reveal key={c.id} delay={i * 0.1} className="min-w-[72%] sm:min-w-[45%] md:min-w-0">
                <a href="#shop" onClick={() => onPick(on ? 'all' : c.id)} aria-pressed={on} className={`group relative block aspect-[4/5] overflow-hidden bg-charcoal ${on ? 'outline outline-2 outline-offset-4 outline-charcoal' : ''}`}>
                  <ParallaxImg src={resolveImg(c.image)} amount={24} wrapperClass="transition-transform duration-[1200ms] ease-out group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/10 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-6 text-cream">
                    <div>
                      <h3 className="text-[1.9rem] font-medium leading-tight">{c.name}</h3>
                      <p className="mt-1 text-sm text-cream/70">{c.tagline}</p>
                    </div>
                    <span className="font-label text-xs tracking-[0.18em] text-cream/70">{String(count).padStart(2, '0')}</span>
                  </div>
                </a>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
