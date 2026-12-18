import { useRef, useState } from 'react'
import { useData } from '../../services/dataService'
import { resolveImg } from '../../lib/art'
import { Reveal, SectionHead, Modal } from '../ui'
import { PlayIcon, InstagramIcon } from '../Icons'

function Reel({ r, onOpen }) {
  const v = useRef()
  const [playing, setPlaying] = useState(false)
  const play = () => { if (r.videoUrl && v.current) { v.current.play().then(() => setPlaying(true)).catch(() => {}) } }
  const stop = () => { if (v.current) { v.current.pause(); v.current.currentTime = 0 } setPlaying(false) }
  return (
    <button onMouseEnter={play} onMouseLeave={stop} onFocus={play} onBlur={stop} onClick={() => onOpen(r)} aria-label={`Play reel: ${r.title}`}
      className="group relative block aspect-[9/16] w-full overflow-hidden bg-charcoal text-left">
      <img src={resolveImg(r.thumbnail)} alt="" loading="lazy" className={`sepia-warm absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105 ${playing ? 'opacity-0' : ''}`} />
      {r.videoUrl && <video ref={v} src={r.videoUrl} muted loop playsInline preload="none" poster={r.thumbnail?.startsWith('art:') ? undefined : r.thumbnail} className="absolute inset-0 h-full w-full object-cover" />}
      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/20" />
      <span className={`absolute left-1/2 top-1/2 grid h-14 w-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-cream/90 text-maroon transition ${playing ? 'scale-0' : 'group-hover:scale-110'}`}><PlayIcon size={22} /></span>
      <span className="absolute left-3 top-3 flex items-center gap-1.5 bg-charcoal/60 px-2.5 py-1 font-label text-[10px] uppercase tracking-[0.2em] text-cream backdrop-blur"><InstagramIcon size={12} /> Reel</span>
      <p className="absolute inset-x-0 bottom-0 p-5 font-serif text-2xl leading-tight text-cream">{r.title}</p>
    </button>
  )
}

export default function Reels() {
  const reels = useData('reels')
  const settings = useData('settings')
  const [open, setOpen] = useState(null)
  return (
    <section id="reels" className="relative scroll-mt-20 overflow-clip bg-sand/60 py-28">
      <div className="relative mx-auto max-w-7xl px-5 md:px-10">
        <SectionHead eyebrow="On Instagram" title="From our kitchen" intro="Behind-the-scenes, quick recipes and unboxings from our Instagram." />
        <div className="no-scrollbar -mx-5 flex gap-4 overflow-x-auto px-5 md:mx-0 md:grid md:grid-cols-4 md:overflow-visible md:px-0">
          {reels.map((r, i) => <Reveal key={r.id} delay={i * 0.07} className="w-[62%] shrink-0 sm:w-[40%] md:w-auto"><Reel r={r} onOpen={setOpen} /></Reveal>)}
        </div>
        <div className="mt-10 text-center"><a href={settings.instagram} target="_blank" rel="noopener noreferrer" className="btn btn-ghost"><InstagramIcon size={16} /> Follow us on Instagram</a></div>
      </div>
      <Modal open={!!open} onClose={() => setOpen(null)} dark label="Reel">
        {open && (
          <div className="mx-auto max-w-sm p-4 pt-12">
            <div className="aspect-[9/16] overflow-hidden rounded-xl bg-black">
              {open.videoUrl ? <video src={open.videoUrl} controls autoPlay loop playsInline className="h-full w-full object-contain" /> : <img src={resolveImg(open.thumbnail)} alt="" className="h-full w-full object-cover" />}
            </div>
            <p className="mt-4 font-serif text-2xl">{open.title}</p>
            {open.instagramUrl && <a href={open.instagramUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary mt-4 w-full"><InstagramIcon size={16} /> Watch on Instagram</a>}
          </div>
        )}
      </Modal>
    </section>
  )
}
