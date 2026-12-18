import { useState } from 'react'
import { useData } from '../../services/dataService'
import { resolveImg } from '../../lib/art'
import { Reveal, Em } from '../ui'
import { CountUp } from '../Scroll'
import { Mandala, Seal, Stamp, Watermarks } from '../Ornaments'

export default function Story() {
  const s = useData('settings')
  const products = useData('products')
  const [pos, setPos] = useState(50)
  const first = products[0]
  const after = resolveImg(first?.frontImage || 'art:pack|pickle|#0f5742|Mango Pickle|400g|front')
  const before = resolveImg(`art:pack|pickle|#000|${first?.name || 'Chhunda'}|${first?.weight || '200g'}|old`)
  return (
    <section id="story" className="relative scroll-mt-20 overflow-clip bg-charcoal py-24 text-cream jaali-gold">
      <Watermarks tone="text-gold-soft/15" items={[{ k: 'sil', cls: 'left-[45%] bottom-6 h-24 w-40 hidden lg:block' }, { k: 'anise', cls: 'right-[6%] top-10 h-20 w-20 rotate-12' }]} />
      <Mandala className="pointer-events-none absolute -left-48 -top-32 h-[560px] w-[560px] text-gold-soft/20" spin={200} />
      <Mandala className="pointer-events-none absolute -bottom-52 -right-40 h-[620px] w-[620px] text-gold-soft/20" spin={240} />
      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 md:px-8 lg:grid-cols-2">
        <Reveal x={-50} y={0}>
          <p className="font-deva mb-1 text-3xl text-gold-soft">हमारी विरासत</p>
          <p className="eyebrow !text-gold-soft mb-4">Packaging evolution</p>
          <h2 className="text-5xl font-semibold leading-[1.02] md:text-6xl [&_em]:!text-gold-soft"><Em text={s.storyHeading} /></h2>
          <p className="font-hand mt-4 -rotate-1 text-3xl text-gold-soft">Nani’s Secret Note: “A good pickle is patience, salt and sunshine.”</p>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-cream/80">{s.storyBody}</p>
          <dl className="mt-10 grid grid-cols-3 gap-6 border-t border-cream/15 pt-8">
            {[[<CountUp key="a" from={1900} to={1962} />, 'Recipes first written'], [<CountUp key="b" to={100} suffix="%" />, 'Small-batch made'], [<CountUp key="c" to={0} />, 'Artificial preservatives']].map(([a, b], k) => (
              <div key={k}><dt className="font-display text-4xl text-gold-soft">{a}</dt><dd className="mt-1 font-label text-[10px] uppercase tracking-[0.18em] text-cream/60">{b}</dd></div>
            ))}
          </dl>
        </Reveal>
        <Reveal x={50} y={0} delay={0.15} className="relative">
          <div className="frame frame-dark relative mx-auto aspect-[4/5] max-w-md overflow-hidden p-2 shadow-2xl select-none"><div className="relative h-full w-full overflow-hidden">
            <img src={after} alt="New Vintage Recipes packaging" className="absolute inset-0 h-full w-full object-cover" draggable="false" />
            <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
              <img src={before} alt="Previous packaging" className="h-full w-full object-cover" draggable="false" />
            </div>
            <div className="pointer-events-none absolute inset-y-0 w-0.5 bg-gold-soft" style={{ left: `${pos}%` }}>
              <span className="absolute top-1/2 -ml-4 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-full bg-gold-soft text-xs text-charcoal shadow">↔</span>
            </div>
            <span className="absolute left-3 top-3 bg-black/60 px-3 py-1 font-label text-[10px] tracking-[0.25em]">THEN</span>
            <span className="absolute right-3 top-3 bg-maroon px-3 py-1 font-label text-[10px] tracking-[0.25em]">NOW</span>
            <input type="range" min="0" max="100" value={pos} onChange={(e) => setPos(+e.target.value)} aria-label="Compare old and new packaging" className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0" />
          </div></div>
          <p className="mt-4 text-center text-xs uppercase tracking-[0.25em] text-cream/50">Drag to compare</p>
          <Seal className="absolute -bottom-6 -left-4 hidden h-28 w-28 sm:grid" />
        </Reveal>
      </div>
    </section>
  )
}
