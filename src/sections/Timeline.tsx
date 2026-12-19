import { useMemo, useState } from 'react'
import { ArrowUpRight, Heart, MapPin, Play, X } from '@phosphor-icons/react'
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { fromDateInput, shortDate } from '@/lib/date'
import { MEMORY_CATEGORIES, type JournalMedia, type Memory } from '@/types/journal'
import { format } from 'date-fns'
import { es } from 'date-fns/locale'

interface TimelineProps {
  memories: Memory[]
}

interface MediaSelection {
  memory: Memory
  media: JournalMedia
}

export default function Timeline({ memories }: TimelineProps) {
  const [filter, setFilter] = useState('Todos')
  const [selectedMedia, setSelectedMedia] = useState<MediaSelection | null>(null)

  const visible = useMemo(() => [...memories]
    .filter((memory) => filter === 'Todos' || memory.category === filter)
    .sort((a, b) => b.date.localeCompare(a.date)), [memories, filter])

  return (
    <section className="journal-section timeline-section" id="recuerdos">
      <header className="section-intro">
        <div className="section-intro-top"><span className="eyebrow">01 · EL ARCHIVO DE NOSOTROS</span><span className="section-count">{memories.length} {memories.length === 1 ? 'PÁGINA' : 'PÁGINAS'}</span></div>
        <div className="section-title-wrap">
          <h2>Pequeñas historias.<br /><em>Un gran amor.</em></h2>
          <div className="section-intro-aside"><p>No solo los grandes días. También esos martes cualquiera que, sin saber cómo, terminaron siendo inolvidables.</p></div>
        </div>
      </header>
      <div className="filters" aria-label="Filtrar recuerdos">
        <span>VER POR:</span>
        {['Todos', ...MEMORY_CATEGORIES].map((item, index) => (
          <button key={item} type="button" className={filter === item ? 'is-active' : ''} aria-pressed={filter === item} onClick={() => setFilter(item)}>
            <sup>0{index + 1}</sup>{item}
          </button>
        ))}
      </div>
      <div className="timeline-list">
        {visible.length === 0 ? (
          <div className="empty-state"><Heart size={40} weight="light" aria-hidden="true" /><h3>Esta página todavía está en blanco.</h3><p>No hay recuerdos en esta categoría todavía.</p><button type="button" className="text-button" onClick={() => setFilter('Todos')}>Volver a todos los recuerdos <ArrowUpRight size={17} aria-hidden="true" /></button></div>
        ) : visible.map((memory, index) => {
          const date = fromDateInput(memory.date)
          return (
            <article className="memory-entry" key={memory.id}>
              <figure className="memory-photo">
                <div className="memory-frame">
                  <span className="photo-tape" aria-hidden="true" />
                  {memory.image ? <img src={memory.image} alt={`Imagen de ${memory.title}`} loading="lazy" /> : <div className="memory-no-photo"><Heart size={52} weight="light" aria-hidden="true" /><span>Una fotografía por añadir</span></div>}
                </div>
                <figcaption><span>cap. {String(index + 1).padStart(2, '0')}</span>{memory.category.toLowerCase()} · {format(date, 'yyyy')}</figcaption>
                {memory.media && memory.media.length > 0 && (
                  <div className="memory-media" aria-label={`Fotografías y videos de ${memory.title}`}>
                    {memory.media.map((item) => (
                      <button key={item.src} type="button" className="memory-media-item" onClick={() => setSelectedMedia({ memory, media: item })} aria-label={`Ampliar: ${item.alt}`}>
                        {item.kind === 'video' ? (
                          <>
                            <video src={item.src} preload="metadata" muted playsInline aria-hidden="true" />
                            <span className="gallery-video-badge"><Play size={16} weight="fill" aria-hidden="true" /></span>
                          </>
                        ) : (
                          <img src={item.src} alt={item.alt} loading="lazy" />
                        )}
                      </button>
                    ))}
                  </div>
                )}
              </figure>
              <div className="memory-copy">
                <div className="memory-date"><strong>{format(date, 'dd')}</strong><span>{format(date, 'MMMM', { locale: es })}<br />{format(date, 'yyyy')}</span></div>
                <span className="memory-category">{memory.category}</span>
                <h3>{memory.title}</h3>
                {memory.location && <p className="memory-location"><MapPin size={16} weight="light" aria-hidden="true" />{memory.location}</p>}
                <p className="memory-story">{memory.story}</p>
              </div>
              <span className="memory-running-number" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
            </article>
          )
        })}
      </div>
      <Dialog open={Boolean(selectedMedia)} onOpenChange={(open) => !open && setSelectedMedia(null)}>
        <DialogContent className="journal-dialog lightbox" showCloseButton={false}>
          {selectedMedia && (
            <>
              <DialogHeader>
                <DialogTitle>{selectedMedia.memory.title}</DialogTitle>
                <DialogDescription>{shortDate(selectedMedia.memory.date)}</DialogDescription>
              </DialogHeader>
              <DialogClose className="dialog-close" aria-label="Cerrar visor"><X aria-hidden="true" /></DialogClose>
              {selectedMedia.media.kind === 'video' ? (
                <video className="lightbox-video" src={selectedMedia.media.src} controls autoPlay aria-label={selectedMedia.media.alt} />
              ) : (
                <img className="lightbox-image" src={selectedMedia.media.src} alt={selectedMedia.media.alt} />
              )}
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  )
}
