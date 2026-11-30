import { isMajorEvent, type CalendarEvent } from './events'
import source from './highlights.json'

export type HighlightImage = NonNullable<CalendarEvent['image']>

type HighlightFeature = {
  intro?: string
  upcomingImage?: HighlightImage
  recap?: string
  photo?: HighlightImage
  attendance?: number
  video?: {
    src: string
    poster?: string
    captions?: string
  }
}

type HighlightsSource = {
  comingUpId?: string | null
  recentIds?: string[]
  features: Record<string, HighlightFeature>
}

export const highlights: HighlightsSource = source

export function selectHighlights(upcoming: CalendarEvent[], past: CalendarEvent[], config = highlights) {
  const upcomingMajor = upcoming.filter(isMajorEvent)
  const comingUp = upcomingMajor.find(event => event.id === config.comingUpId) ?? upcomingMajor[0]

  const pastMajor = past.filter(isMajorEvent)
  const pastById = new Map(pastMajor.map(event => [event.id, event]))
  const recentIds = new Set([...(config.recentIds ?? []), ...pastById.keys()])
  const recent = Array.from(recentIds, id => pastById.get(id))
    .filter(event => event !== undefined)
    .slice(0, 2)

  return { comingUp, recent }
}
