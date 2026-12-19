import { useState, type CSSProperties } from 'react'
import { ArrowUpRight, Play, X } from '@phosphor-icons/react'
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { shortDate } from '@/lib/date'
import type { JournalMedia, Memory } from '@/types/journal'

interface GalleryProps {
  memories: Memory[]
}

interface GalleryEntry {
  memory: Memory
  media: JournalMedia
}

const rotations = [-2.2, 1.5, -0.8, 2.1, -1.4]

export default function Gallery({ memories }: GalleryProps) {
  const [selected, setSelected] = useState<GalleryEntry | null>(null)
  const entries: GalleryEntry[] = memories.flatMap((memory) => {
    const list: GalleryEntry[] = []
    if (memory.image) {
      list.push({ memory, media: { kind: 'image', src: memory.image, alt: `Imagen de ${memory.title}` } })
    }
    for (const item of memory.media ?? []) {
      list.push({ memory, media: item })
    }
    return list
  })

  return (
    <section className="journal-section gallery-section" id="galeria">
      <header className="gallery-heading"><div><span className="eyebrow">03 · NUESTRA CAJA DE INSTANTES</span><h2>Míranos.<br /><em>Éramos tan felices.</em></h2></div><div className="gallery-heading-aside"><p>Una colección de esos segundos que todavía nos hacen sonreír sin motivo.</p></div></header>
      {entries.length === 0 ? (
        <div className="empty-state gallery-empty"><p>La primera página está en blanco.</p></div>
      ) : (
        <div className="gallery-grid">
          {entries.map((entry, index) => (
            <button className="gallery-item" type="button" key={`${entry.memory.id}-${entry.media.src}`} style={{ '--rotation': `${rotations[index % rotations.length]}deg` } as CSSProperties} onClick={() => setSelected(entry)} aria-label={`Abrir ${entry.media.alt}`}>
              <span className="gallery-frame">
                <span className="photo-tape" aria-hidden="true" />
                {entry.media.kind === 'video' ? (
                  <video src={entry.media.src} preload="metadata" muted playsInline aria-hidden="true" />
                ) : (
                  <img src={entry.media.src} alt={entry.media.alt} loading={index < 2 ? 'eager' : 'lazy'} />
                )}
                {entry.media.kind === 'video' && <span className="gallery-video-badge"><Play size={18} weight="fill" aria-hidden="true" /></span>}
                <span className="gallery-open"><ArrowUpRight size={21} weight="light" aria-hidden="true" /></span>
              </span>
              <span className="gallery-caption"><strong>{entry.memory.title}</strong><small>{entry.media.kind === 'video' ? `video · ${shortDate(entry.memory.date)}` : shortDate(entry.memory.date)}</small></span>
            </button>
          ))}
        </div>
      )}
      <p className="gallery-footnote">y todos los momentos que todavía no hemos vivido…</p>
      <Dialog open={Boolean(selected)} onOpenChange={(open) => !open && setSelected(null)}>
        <DialogContent className="journal-dialog lightbox" showCloseButton={false}>
          {selected && <><DialogHeader><DialogTitle>{selected.memory.title}</DialogTitle><DialogDescription>{shortDate(selected.memory.date)}</DialogDescription></DialogHeader><DialogClose className="dialog-close" aria-label="Cerrar visor"><X aria-hidden="true" /></DialogClose>{selected.media.kind === 'video' ? <video className="lightbox-video" src={selected.media.src} controls autoPlay aria-label={selected.media.alt} /> : <img className="lightbox-image" src={selected.media.src} alt={selected.media.alt} />}<p>{selected.media.caption ?? selected.memory.story}</p></>}
        </DialogContent>
      </Dialog>
    </section>
  )
}
