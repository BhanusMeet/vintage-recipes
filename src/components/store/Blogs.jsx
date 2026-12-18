import { useData } from '../../services/dataService'
import { resolveImg } from '../../lib/art'
import { md } from '../../lib/markdown'
import { Reveal, SectionHead, Modal, Em } from '../ui'
import { ParallaxImg } from '../Scroll'

const fmt = (d) => { try { return new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' }) } catch { return d } }

export function BlogReader({ blog, onClose }) {
  return (
    <Modal open={!!blog} onClose={onClose} wide label="Recipe">
      {blog && (
        <article>
          <div className="relative h-56 md:h-96"><img src={resolveImg(blog.cover)} alt="" className="h-full w-full object-cover" /></div>
          <div className="mx-auto max-w-2xl px-6 pb-14 pt-10 md:px-0">
            <p className="eyebrow">{fmt(blog.date)} — Prep {blog.prepTime}</p>
            <h2 className="mt-4 text-4xl font-medium leading-tight md:text-6xl"><Em text={blog.title} /></h2>
            <div className="prose-vr mt-10 text-charcoal/85" dangerouslySetInnerHTML={{ __html: md(blog.content) }} />
          </div>
        </article>
      )}
    </Modal>
  )
}

export default function Blogs({ onOpen }) {
  const blogs = useData('blogs')
  const sorted = [...blogs].sort((x, y) => (y.date || '').localeCompare(x.date || ''))
  return (
    <section id="recipes" className="relative scroll-mt-20">
      <div className="mx-auto max-w-7xl px-5 py-28 md:px-10">
        <SectionHead eyebrow="From the kitchen" title="Cooked with *Vintage Recipes*" intro="Everyday dishes that make the most of a good pickle, a crisp chip or a spoon of chutney." />
        <div className="grid gap-x-8 gap-y-14 md:grid-cols-3">
          {sorted.map((b, i) => (
            <Reveal key={b.id} delay={i * 0.1}>
              <button onClick={() => onOpen(b)} className="group block w-full text-left">
                <div className="relative aspect-[4/5] overflow-hidden bg-sand"><ParallaxImg src={resolveImg(b.cover)} amount={20} wrapperClass="transition-transform duration-[1200ms] group-hover:scale-105" /></div>
                <p className="mt-6 font-label text-[11px] uppercase tracking-[0.2em] text-charcoal/55">{fmt(b.date)} — {b.prepTime}</p>
                <h3 className="mt-3 text-[2rem] font-medium leading-[1.05] transition-colors group-hover:text-maroon"><Em text={b.title} /></h3>
                <p className="mt-3 line-clamp-2 text-[15px] leading-relaxed text-charcoal/65">{b.excerpt}</p>
                <span className="mt-5 inline-block border-b border-charcoal pb-1 font-label text-[11px] font-medium uppercase tracking-[0.2em]">Read the recipe</span>
              </button>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
