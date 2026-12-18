import { useData } from '../../services/dataService'
import { resolveImg } from '../../lib/art'
import { Reveal, SectionHead } from '../ui'
import { Watermarks } from '../Ornaments'
import { ParallaxImg } from '../Scroll'

export default function Categories({ active, onPick }) {
  const cats = useData('categories')
  const products = useData('products')
  return (
    <section id="categories" className="relative scroll-mt-20 overflow-clip"><Watermarks items={[{ k: 'curry', cls: 'right-[2%] top-10 h-32 w-24 rotate-12' }, { k: 'anise', cls: 'left-[2%] bottom-6 h-20 w-20 -rotate-12' }]} /><div className="relative mx-auto max-w-7xl px-5 py-24 md:px-8">
      <SectionHead eyebrow="Shop by category" deva="हमारी रसोई" title="From the *pickle jar* to the spice rack" intro="Chapters of the Vintage Recipes kitchen. Pick one to filter the shelf below." />
      <div className={`no-scrollbar -mx-5 flex gap-5 overflow-x-auto px-5 pb-4 md:mx-0 md:grid md:grid-cols-2 md:overflow-visible md:px-0 ${cats.length === 3 ? 'lg:mx-auto lg:max-w-5xl lg:grid-cols-3' : 'lg:grid-cols-4'}`}>
        {cats.map((c, i) => {
          const count = products.filter((p) => p.category === c.id).length
          const on = active === c.id
          return (
            <Reveal key={c.id} delay={i * 0.08} className="min-w-[70%] sm:min-w-[45%] md:min-w-0">
              <a href="#shop" onClick={() => onPick(on ? 'all' : c.id)} aria-pressed={on}
                className={`group relative block aspect-[4/5] overflow-hidden arch-top border border-gold-soft p-1.5 bg-sand shadow-[0_10px_24px_-12px_rgba(17,39,31,.5)] ${on ? 'ring-2 ring-maroon' : ''}`}>
                <div className="relative h-full w-full overflow-hidden arch-top"><ParallaxImg src={resolveImg(c.image)} amount={26} wrapperClass="sepia-warm transition-transform duration-[900ms] ease-out group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/85 via-charcoal/10 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5 text-center text-cream">
                  <p className="font-label text-[10px] uppercase tracking-[0.25em] text-gold-soft">{count} {count === 1 ? 'item' : 'items'}</p>
                  <h3 className="mt-1 text-2xl font-semibold leading-tight">{c.name}</h3>
                  <p className="font-hand mt-1 text-xl text-cream/85 transition-all group-hover:translate-x-1">{c.tagline} →</p>
                </div></div>
              </a>
            </Reveal>
          )
        })}
      </div>
    </div></section>
  )
}
