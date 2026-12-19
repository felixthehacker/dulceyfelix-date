import { useEffect, useState } from 'react'
import { seedMemories } from '@/data/seed'
import type { Memory } from '@/types/journal'

const MEMORY_KEY = 'dulceyfelix.memories.v1'

function readStored<T>(key: string, fallback: T): T {
  try {
    const value = localStorage.getItem(key)
    return value ? (JSON.parse(value) as T) : fallback
  } catch {
    return fallback
  }
}

export function useJournal() {
  const [memories] = useState<Memory[]>(() => {
    const stored = readStored(MEMORY_KEY, seedMemories)
    const realFirstDate = seedMemories.find((item) => item.id === 'primera-salida-2026-10-31')
    const cascadaDate = seedMemories.find((item) => item.id === 'cascada-2026-11-17')
    const picnicDate = seedMemories.find((item) => item.id === 'picnic-guaricha-2026-12-04')
    const arrozDate = seedMemories.find((item) => item.id === 'arroz-chino-2026-12-04')
    const cafeDentroDate = seedMemories.find((item) => item.id === 'cafe-dentro-2026-12-15')
    const cafeBonitasDate = seedMemories.find((item) => item.id === 'cafe-bonitas-2026-12-15')
    const cafeEspejoDate = seedMemories.find((item) => item.id === 'cafe-espejo-2026-12-15')
    const cafeEllaDate = seedMemories.find((item) => item.id === 'cafe-ella-2026-12-15')
    const cafeJuegosDate = seedMemories.find((item) => item.id === 'cafe-juegos-2026-12-15')
    const cafeSaliendoDate = seedMemories.find((item) => item.id === 'cafe-saliendo-2026-12-15')
    const mapped = stored
      .filter((memory) => !memory.id.startsWith('ejemplo-'))
      .flatMap((memory) => {
        const isOutdatedFirstDate =
          memory.image.endsWith('foto-04.jpg') ||
          memory.image.endsWith('foto-13.webp') ||
          (memory.media ?? []).some((item) => item.src.includes('video-0') && !item.src.includes('?v=3'))
        if (memory.id === 'primera-salida-2026-10-31' && realFirstDate && isOutdatedFirstDate) {
          return [realFirstDate]
        }
        const example = seedMemories.find((item) => item.id === memory.id)
        const refreshedCover =
          example &&
          ['cafe-dentro-2026-12-15', 'cafe-espejo-2026-12-15', 'cafe-juegos-2026-12-15', 'cafe-saliendo-2026-12-15'].includes(memory.id) &&
          memory.image !== example.image
        return [example && (memory.image.endsWith('.svg') || refreshedCover) ? { ...memory, image: example.image } : memory]
      })
    const expanded = mapped.flatMap((memory) => {
      if (memory.id === 'picnic-2026-12-04' && picnicDate && arrozDate) {
        return [picnicDate, arrozDate]
      }
      if (memory.id === 'cafe-2026-12-15' && cafeDentroDate && cafeBonitasDate) {
        return [cafeDentroDate, cafeBonitasDate]
      }
      if (memory.id === 'picnic-guaricha-2026-12-04' && memory.image.endsWith('foto-03.webp') && picnicDate) {
        return [picnicDate]
      }
      if (
        memory.id === 'cafe-dentro-2026-12-15' &&
        cafeDentroDate &&
        /espejo|UNO/.test(memory.story)
      ) {
        return [cafeDentroDate]
      }
      return [memory]
    })
    const missing: Memory[] = []
    if (realFirstDate && !expanded.some((item) => item.id === realFirstDate.id)) missing.push(realFirstDate)
    if (cascadaDate && !expanded.some((item) => item.id === cascadaDate.id)) missing.push(cascadaDate)
    if (picnicDate && !expanded.some((item) => item.id === picnicDate.id)) missing.push(picnicDate)
    if (arrozDate && !expanded.some((item) => item.id === arrozDate.id)) missing.push(arrozDate)
    if (cafeDentroDate && !expanded.some((item) => item.id === cafeDentroDate.id)) missing.push(cafeDentroDate)
    if (cafeBonitasDate && !expanded.some((item) => item.id === cafeBonitasDate.id)) missing.push(cafeBonitasDate)
    if (cafeEspejoDate && !expanded.some((item) => item.id === cafeEspejoDate.id)) missing.push(cafeEspejoDate)
    if (cafeEllaDate && !expanded.some((item) => item.id === cafeEllaDate.id)) missing.push(cafeEllaDate)
    if (cafeJuegosDate && !expanded.some((item) => item.id === cafeJuegosDate.id)) missing.push(cafeJuegosDate)
    if (cafeSaliendoDate && !expanded.some((item) => item.id === cafeSaliendoDate.id)) missing.push(cafeSaliendoDate)
    return missing.length > 0 ? [...expanded, ...missing] : expanded
  })
  const [storageError, setStorageError] = useState('')

  useEffect(() => {
    let message = ''
    try {
      localStorage.setItem(MEMORY_KEY, JSON.stringify(memories))
    } catch {
      message = 'No queda espacio local. Exporta una copia y usa imágenes más ligeras.'
    }
    const timeout = window.setTimeout(() => setStorageError(message), 0)
    return () => window.clearTimeout(timeout)
  }, [memories])

  return {
    memories,
    storageError,
  }
}
