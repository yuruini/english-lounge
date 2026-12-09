import { ArrowDownRight, ChevronDown } from 'lucide-react'
import { useState } from 'react'
import { EventCard } from '../components/EventCard'
import { PageHero } from '../components/PageHero'
import { eventCategories, eventTimeZone, findNextMajorEvent, groupEventsByMonth, type CalendarEvent, type EventCategory } from '../data/events'
import { photos } from '../data/photos'
import { useEventCalendar } from '../hooks/useEventCalendar'

const monthFormat = new Intl.DateTimeFormat('en', { month: 'long', year: 'numeric', timeZone: eventTimeZone })
const spotlightDate = new Intl.DateTimeFormat('en', { month: 'long', day: 'numeric', timeZone: eventTimeZone })
const filters: { value: EventCategory | 'all'; label: string }[] = [
  { value: 'all', label: 'All events' },
  ...Object.entries(eventCategories).map(([value, label]) => ({ value: value as EventCategory, label })),
]

function EventMonths({ events, archived = false }: { events: CalendarEvent[]; archived?: boolean }) {
  return groupEventsByMonth(events).map(group => (
    <section className="calendar-month" key={group[0].date.slice(0, 7)}>
      <h3>{monthFormat.format(group[0].startsAt)}</h3>
      {group.map(event => <EventCard key={event.id} event={event} archived={archived} heading="h4" />)}
    </section>
  ))
}

export function EventsPage() {
  const [category, setCategory] = useState<EventCategory | 'all'>('all')
  const { upcoming, past } = useEventCalendar()
  const filtered = category === 'all' ? upcoming : upcoming.filter(event => event.category === category)
  const featured = findNextMajorEvent(filtered)

  return (
    <>
      <PageHero
        label="Events"
        title={<>What’s <em>on.</em></>}
        intro="Drop in for English conversation, come along for a themed night, or join us for a party."
        photo={photos.sharedTable}
        action={{ text: 'See upcoming events', to: '#events' }}
      />
      <section id="events" className="calendar-shell el-wrap" aria-labelledby="upcoming-events" tabIndex={-1}>
        <div className="calendar-header">
          <h2 id="upcoming-events">Upcoming events</h2>
          <p>All times in Dalian <span>(UTC+8)</span></p>
        </div>
        <div className="calendar-filters" role="group" aria-label="Filter upcoming events by category">
          {filters.map(filter => (
            <button key={filter.value} type="button" aria-pressed={category === filter.value} onClick={() => setCategory(filter.value)}>
              {filter.label}
            </button>
          ))}
        </div>
        <p className="calendar-sr-only" role="status">
          {filtered.length} upcoming {filtered.length === 1 ? 'event' : 'events'}
          {category !== 'all' && ` in ${eventCategories[category]}`}
        </p>

        {featured && (
          <a className="calendar-spotlight" href={`#event-${featured.id}`}>
            <div>
              <span>Next major event</span>
              <strong>{featured.title}</strong>
            </div>
            <time dateTime={featured.date}>{spotlightDate.format(featured.startsAt)}</time>
            <ArrowDownRight aria-hidden="true" />
          </a>
        )}

        {filtered.length > 0 ? <EventMonths events={filtered} /> : (
          <div className="calendar-empty">
            <h3>{upcoming.length === 0 ? 'No upcoming events yet.' : 'Nothing in this category yet.'}</h3>
            {upcoming.length === 0
              ? <p>Check back for the next English Lounge dates.</p>
              : <button type="button" className="text-link" onClick={() => setCategory('all')}>Show all events</button>}
          </div>
        )}

        <details className="calendar-archive">
          <summary>Past events <ChevronDown size={20} aria-hidden="true" /></summary>
          {past.length > 0 ? <EventMonths events={past} archived /> : <p>No past events to show yet.</p>}
        </details>
      </section>
    </>
  )
}
