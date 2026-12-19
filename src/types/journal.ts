export const MEMORY_CATEGORIES = [
  'Cita',
  'Aniversario',
  'Momento cotidiano',
] as const

export type MemoryCategory = (typeof MEMORY_CATEGORIES)[number]

export interface JournalMedia {
  kind: 'image' | 'video'
  src: string
  alt: string
  caption?: string
}

export interface Memory {
  id: string
  title: string
  date: string
  category: MemoryCategory
  location: string
  story: string
  image: string
  media?: JournalMedia[]
  createdAt: string
}

export interface EventItem {
  id: string
  title: string
  date: string
  time: string
  location: string
  notes: string
}

export interface JournalData {
  memories: Memory[]
  events: EventItem[]
}
