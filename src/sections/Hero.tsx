import { useEffect, useRef, useState } from 'react'
import { ArrowDown } from '@phosphor-icons/react'
import LoveNote from '@/components/LoveNote'

const HERO_PHOTOS = [
  { src: './media/primera-cita/foto-13.webp?v=2', alt: 'Dulce y Félix juntos en el bus, el día de su primera salida' },
  { src: './media/cascada/foto-06.webp', alt: 'Dulce y Félix en su cita del centro comercial La Cascada' },
  { src: './media/picnic/foto-09.webp', alt: 'Dulce y Félix en el picnic del Parque de La Guaricha' },
  { src: './media/arroz-chino/foto-20.webp', alt: 'Dulce y Félix en la cita del arroz chino' },
  { src: './media/cafe/foto-40.webp', alt: 'Dulce y Félix dentro de la cafetería' },
  { src: './media/cafe-juegos/foto-06.webp', alt: 'Dulce pensando su jugada de ajedrez en el café' },
  { src: './media/cafe-saliendo/foto-04.webp', alt: 'Dulce y Félix saliendo del café' },
]

const ROTATION_MS = 2000

export default function Hero() {
  const artRef = useRef<HTMLDivElement>(null)
  const heroRef = useRef<HTMLElement>(null)
  const photoRef = useRef<HTMLDivElement>(null)
  const [activePhoto, setActivePhoto] = useState(0)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const interval = window.setInterval(
      () => setActivePhoto((current) => (current + 1) % HERO_PHOTOS.length),
      ROTATION_MS,
    )
    return () => window.clearInterval(interval)
  }, [])

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let frame = 0
    const movePhoto = () => {
      window.cancelAnimationFrame(frame)
      frame = window.requestAnimationFrame(() => {
        if (photoRef.current) photoRef.current.style.transform = `scale(1.07) translate3d(0, ${Math.min(window.scrollY * 0.09, 72)}px, 0)`
      })
    }
    window.addEventListener('scroll', movePhoto, { passive: true })
    return () => {
      window.removeEventListener('scroll', movePhoto)
      window.cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <>
      <section className="hero" id="inicio" ref={heroRef}>
        <div ref={photoRef} className="hero-photo-stack">
          {HERO_PHOTOS.map((photo, index) => (
            <img
              key={photo.src}
              className={`hero-photo${index === activePhoto ? ' is-active' : ''}`}
              src={photo.src}
              alt={index === 0 ? photo.alt : ''}
              aria-hidden={index !== activePhoto}
              fetchPriority={index === 0 ? 'high' : 'auto'}
            />
          ))}
        </div>
        <div className="hero-wash" aria-hidden="true" />
        <span className="hero-side-note">DOS HISTORIAS · UN MISMO LUGAR</span>
        <div className="hero-title">
          <p className="hero-overline">NUESTRO PEQUEÑO ARCHIVO DE MOMENTOS EXTRAORDINARIOS</p>
          <h1>
            <span className="hero-name-dulce">Dulce</span>
            <span className="hero-ampersand">y</span>
            <span className="hero-name-felix">Félix</span>
          </h1>
          <svg className="hero-flourish" viewBox="0 0 430 70" aria-hidden="true"><path d="M6 43C92 13 170 63 263 32c61-20 109-18 160 4M331 17c28 0 54 9 75 24" /></svg>
        </div>
        <div className="hero-bottom">
          <p>La vida pasa.<br /><em>Esto queda.</em></p>
          <a className="hero-scroll" href="#nuestra-historia" aria-label="Descubrir nuestra historia">
            <span>nuestra historia</span><ArrowDown size={22} weight="light" aria-hidden="true" />
          </a>
        </div>
      </section>

      <section className="prologue" id="nuestra-historia" aria-labelledby="prologue-title">
        <div className="prologue-art" ref={artRef}>
          <figure className="prologue-photo">
            <span className="photo-tape" aria-hidden="true" />
            <img src="./media/picnic/foto-09.webp" alt="Dulce y Félix disfrutando su picnic en el Parque de La Guaricha" loading="lazy" />
            <figcaption>uno de esos días que querríamos repetir</figcaption>
          </figure>
          <LoveNote containerRef={artRef} />
          <svg className="prologue-doodle" viewBox="0 0 150 150" aria-hidden="true"><path d="M19 126c38-21 17-62 50-79 28-15 53 13 31 29-17 12-47-7-41-29M43 114c31-7 55 2 71 24M74 119l-3 22m3-22 20 12" /></svg>
        </div>
        <div className="prologue-copy">
          <span className="eyebrow">SOBRE NOSOTROS · VOL. 01</span>
          <h2 id="prologue-title">Hay días que<br />no caben en<br /><em>una fotografía.</em></h2>
          <p>Por eso este lugar existe. Para guardar lo que sentimos, lo que dijimos y todo aquello que una imagen, por bonita que sea, no alcanza a contar.</p>
          <span className="handwritten-note">nuestra forma de decir: “estuvimos aquí”</span>
        </div>
      </section>
    </>
  )
}
