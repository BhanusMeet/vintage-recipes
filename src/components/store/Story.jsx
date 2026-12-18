import { useData } from '../../services/dataService'
import { resolveImg } from '../../lib/art'
import { Reveal, Em } from '../ui'
import { CountUp } from '../Scroll'

export default function Story() {
  const s = useData('settings')
  const products = useData('products')
  const duo = [products.find((p) => p.category === 'c-pickles') || products[0], products.find((p) => p.category === 'c-chips') || products[1]].filter(Boolean)
  return (
    <section id="story" className="relative scroll-mt-20 overflow-clip bg-charcoal py-28 text-cream">
      <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-5 md:px-10 lg:grid-cols-2">
        <Reveal x={-40} y={0}>
          <p className="eyebrow !text-gold-soft mb-6">Our story</p>
          <h2 className="max-w-lg text-5xl font-medium leading-[1.02] md:text-7xl"><Em text={s.storyHeading} /></h2>
          <p className="mt-8 max-w-md text-[1.05rem] leading-[1.85] text-cream/75">{s.storyBody}</p>
          <dl className="mt-14 grid max-w-md grid-cols-3 gap-6 border-t border-cream/15 pt-8">
            {[[<CountUp key="a" from={1900} to={1962} />, 'Recipes first written'], [<CountUp key="b" to={100} suffix="%" />, 'Made in small batches'], [<CountUp key="c" to={0} />, 'Artificial preservatives']].map(([a, b], k) => (
              <div key={k}><dt className="font-serif text-5xl font-medium text-gold-soft">{a}</dt><dd className="mt-2 text-xs leading-snug text-cream/60">{b}</dd></div>
            ))}
          </dl>
        </Reveal>
        <Reveal x={40} y={0} delay={0.12}>
          <div className="relative mx-auto aspect-[4/5] max-w-md overflow-hidden border border-cream/15 bg-[radial-gradient(ellipse_at_50%_30%,#f7f3e8,#ddd5bf)]">
            <div className="absolute inset-x-0 bottom-[14%] flex items-end justify-center gap-[-4%] px-6">
              {duo.map((p, k) => (
                <img key={p.id} src={resolveImg(p.frontImage)} alt={p.name} loading="lazy" className={`object-contain drop-shadow-[0_22px_18px_rgba(22,32,27,.38)] ${k === 0 ? 'z-10 -mr-6 h-[62%] w-[58%]' : 'h-[54%] w-[52%]'}`} />
              ))}
            </div>
            <div className="absolute inset-x-0 bottom-0 h-[14%] border-t border-charcoal/10 bg-cream/70" />
            <p className="absolute inset-x-0 bottom-[4.5%] text-center font-label text-[11px] uppercase tracking-[0.22em] text-charcoal/70">Glass jars &amp; resealable pouches</p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
