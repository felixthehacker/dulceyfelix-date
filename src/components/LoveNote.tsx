import { useRef, useState, type KeyboardEvent, type PointerEvent, type RefObject } from 'react'
import { Heart } from '@phosphor-icons/react'

interface LoveNoteProps {
  containerRef: RefObject<HTMLDivElement | null>
}

export default function LoveNote({ containerRef }: LoveNoteProps) {
  const noteRef = useRef<HTMLDivElement>(null)
  const drag = useRef({ pointerId: 0, startX: 0, startY: 0, x: 0, y: 0 })
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const [dragging, setDragging] = useState(false)

  const constrain = (x: number, y: number) => {
    const container = containerRef.current?.getBoundingClientRect()
    const note = noteRef.current?.getBoundingClientRect()
    if (!container || !note) return { x, y }
    const baseLeft = note.left - position.x
    const baseTop = note.top - position.y
    return {
      x: Math.max(container.left + 8 - baseLeft, Math.min(x, container.right - note.width - 8 - baseLeft)),
      y: Math.max(container.top + 8 - baseTop, Math.min(y, container.bottom - note.height - 8 - baseTop)),
    }
  }

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.button !== 0) return
    event.currentTarget.setPointerCapture(event.pointerId)
    drag.current = { pointerId: event.pointerId, startX: event.clientX, startY: event.clientY, x: position.x, y: position.y }
    setDragging(true)
  }

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!dragging || drag.current.pointerId !== event.pointerId) return
    setPosition(constrain(drag.current.x + event.clientX - drag.current.startX, drag.current.y + event.clientY - drag.current.startY))
  }

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const moves: Record<string, [number, number]> = { ArrowLeft: [-8, 0], ArrowRight: [8, 0], ArrowUp: [0, -8], ArrowDown: [0, 8] }
    const move = moves[event.key]
    if (!move) return
    event.preventDefault()
    setPosition(constrain(position.x + move[0], position.y + move[1]))
  }

  return (
    <div
      ref={noteRef}
      className={`love-note${dragging ? ' is-dragging' : ''}`}
      style={{ transform: `translate3d(${position.x}px, ${position.y}px, 0) rotate(3deg)` }}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={() => setDragging(false)}
      onPointerCancel={() => setDragging(false)}
      onKeyDown={onKeyDown}
      role="button"
      tabIndex={0}
      aria-label="Nota de amor movible. Arrástrala o usa las flechas del teclado."
    >
      <span className="note-tape" aria-hidden="true" />
      <Heart size={22} weight="light" aria-hidden="true" />
      <p>Que la vida nos encuentre siempre guardando pequeñas excusas para volver a elegirnos.</p>
      <span className="note-signature">siempre, D + F</span>
      <span className="note-hint">puedes mover esta nota</span>
    </div>
  )
}
