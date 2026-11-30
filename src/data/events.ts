import schedule from './events.json'

export const eventCategories = {
  regular: 'Regular Sessions',
  themed: 'Themed Sessions',
  monthly: 'Monthly Parties',
  special: 'Special Events',
}

export const eventStatuses = {
  'sold-out': 'Sold Out',
  cancelled: 'Cancelled',
  'coming-soon': 'Coming Soon',
}

export type EventCategory = keyof typeof eventCategories

type EventDetails = {
  title: string
  startTime: string
  endTime: string
  location: string
  description: string
  detailsUrl: string
  registrationUrl?: string
  price?: string
  status?: keyof typeof eventStatuses
  image?: { src: string; alt: string }
}

type EventEntry = EventDetails & {
  id: string
  category: EventCategory
  date: string
  major?: boolean
}

type RegularSeries = EventDetails & {
  id: string
  firstDate: string
  lastDate: string
  overrides?: Record<string, Partial<EventDetails & { date: string }> | null>
}

type EventSchedule = {
  events: EventEntry[]
  regularSeries: RegularSeries[]
}

export type CalendarEvent = EventEntry & { startsAt: number; endsAt: number }

export const eventTimeZone = 'Asia/Shanghai'
const dalianOffset = '+08:00'
const dayInMs = 24 * 60 * 60 * 1000

function addDays(date: string, days: number) {
  return new Date(Date.parse(date) + days * dayInMs).toISOString().slice(0, 10)
}

function expandSeries(series: RegularSeries): EventEntry[] {
  const { id, firstDate, lastDate, overrides, ...defaults } = series
  const events: EventEntry[] = []

  for (let date = firstDate; date <= lastDate; date = addDays(date, 7)) {
    const override = overrides?.[date]
    if (override === null) continue
    events.push({ ...defaults, date, ...override, id: `${id}--${date}`, category: 'regular' })
  }

  return events
}

export function buildCalendar({ events, regularSeries }: EventSchedule): CalendarEvent[] {
  return [...events, ...regularSeries.flatMap(expandSeries)]
    .map(event => {
      const endDate = event.endTime < event.startTime ? addDays(event.date, 1) : event.date

      return {
        ...event,
        startsAt: Date.parse(`${event.date}T${event.startTime}${dalianOffset}`),
        endsAt: Date.parse(`${endDate}T${event.endTime}${dalianOffset}`),
      }
    })
    .sort((a, b) => a.startsAt - b.startsAt)
}

export const calendar = buildCalendar(schedule as EventSchedule)

export function groupEventsByMonth(events: CalendarEvent[]) {
  const months = new Map<string, CalendarEvent[]>()

  for (const event of events) {
    const month = event.date.slice(0, 7)
    const group = months.get(month)
    if (group) group.push(event)
    else months.set(month, [event])
  }

  return [...months.values()]
}

export function isMajorEvent(event: CalendarEvent) {
  return event.status !== 'cancelled' && event.category !== 'regular' &&
    (event.major ?? (event.category === 'monthly' || event.category === 'special'))
}

export function findNextMajorEvent(events: CalendarEvent[]) {
  return events.find(isMajorEvent)
}
