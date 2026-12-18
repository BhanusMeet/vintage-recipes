import { useData } from '../../services/dataService'
import { resolveImg } from '../../lib/art'
import { md } from '../../lib/markdown'
import { Reveal, SectionHead, Modal, Em } from '../ui'
import { Watermarks, Stamp } from '../Ornaments'
import { ParallaxImg } from '../Scroll'
import { ClockIcon } from '../Icons'

const fmt = (d) => { try { return new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) } catch { return d } }

export function BlogReader({ blog, onClose }) {
  return (
    <Modal open={!!blog} onClose={onClose} wide label="Recipe">
      {blog && (
        <article>
          <div className="relative h-56 md:h-80"><img src={resolveImg(blog.cover)} alt="" className="sepia-warm h-full w-full object-cover" /><div className="absolute inset-0 bg-gradient-to-t from-cream via-transparent" /></div>
          <div className="mx-auto max-w-2xl px-6 pb-12 md:px-0">
            <p className="eyebrow relative -mt-6">{fmt(blog.date)}</p>
            <p className="font-hand relative mt-1 -rotate-1 text-2xl text-maroon">prep time: {blog.prepTime} — don’t rush it!</p>
            <h2 className="mt-3 text-4xl font-semibold leading-tight md:text-5xl"><Em text={blog.title} /></h2>
            <div className="prose-vr mt-8 text-charcoal/85" dangerouslySetInnerHTML={{ __html: md(blog.content) }} />
          </div>
        </article>
      )}
    </Modal>
  )
}

export default function Blogs({ onOpen }) {
  const blogs = useData('blogs')
  const sorted = [...blogs].sort((x, y) => (y.date || '').localeCompare(x.date || ''))
  const tilt = ['-rotate-[1.2deg]', 'rotate-[0.8deg]', '-rotate-[0.6deg]']
  return (
    <section id="recipes" className="relative scroll-mt-20 overflow-clip">
      <Watermarks items={[{ k: 'curry', cls: 'left-[1%] top-24 h-32 w-24 -rotate-12 hidden lg:block' }, { k: 'anise', cls: 'right-[2%] bottom-10 h-24 w-24 rotate-12' }]} />
      <div className="relative mx-auto max-w-7xl px-5 py-24 md:px-8">
        <SectionHead eyebrow="From the family recipe book" deva="रसोई की कहानियाँ" title="Cooked with Vintage *Recipes*" intro="Home-kitchen favourites, copied out in Nani’s handwriting — made easy with our pickles, masalas and gravies." />
        <div className="grid gap-9 md:grid-cols-3">
          {sorted.map((b, i) => (
            <Reveal key={b.id} delay={i * 0.08}>
              <button onClick={() => onOpen(b)} className={`group relative block w-full text-left transition duration-300 hover:rotate-0 hover:-translate-y-1 ${tilt[i % 3]}`}>
                <span className="absolute -top-3 left-1/2 z-10 h-6 w-20 -translate-x-1/2 -rotate-2 bg-gold-soft/45 backdrop-blur-[1px]" aria-hidden="true" />
                <div className="paper-card torn ruled relative border-x border-t border-gold-soft/50 px-5 pb-10 pt-6 shadow-[0_14px_24px_-14px_rgba(17,39,31,.6)]">
                  <span className="absolute inset-y-0 left-9 w-px bg-maroon/35" aria-hidden="true" />
                  <div className="relative ml-7">
                    <div className="mb-3 flex items-center justify-between font-label text-[9px] uppercase tracking-[0.22em] text-maroon"><span>Recipe Card · No. {String(i + 1).padStart(2, '0')}</span><span>{fmt(b.date)}</span></div>
                    <div className="border border-gold-soft/70 bg-cream p-1"><div className="relative aspect-[4/3] overflow-hidden"><ParallaxImg src={resolveImg(b.cover)} amount={18} wrapperClass="sepia-warm transition-transform duration-700 group-hover:scale-105" /></div></div>
                    <h3 className="mt-4 text-[1.9rem] font-semibold leading-[1.08] group-hover:text-maroon"><Em text={b.title} /></h3>
                    <p className="mt-2 line-clamp-2 text-[15px] leading-[28px] text-charcoal/80">{b.excerpt}</p>
                    <p className="font-hand mt-2 flex items-center gap-1.5 text-2xl leading-none text-maroon"><ClockIcon size={16} /> prep: {b.prepTime} <span className="text-gold">✓</span></p>
                  </div>
                  <Stamp tone="red" flip className="absolute -right-1 top-14 !text-[0.55rem]">Tried &amp; Tested</Stamp>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
