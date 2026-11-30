import { ArrowUpRight } from 'lucide-react'
import { eventCategories, eventStatuses, eventTimeZone, type CalendarEvent } from '../data/events'

const dayFormat = new Intl.DateTimeFormat('en', { day: '2-digit', timeZone: eventTimeZone })
const monthFormat = new Intl.DateTimeFormat('en', { month: 'short', timeZone: eventTimeZone })
const weekdayFormat = new Intl.DateTimeFormat('en', { weekday: 'short', timeZone: eventTimeZone })
const dateFormat = new Intl.DateTimeFormat('en', { dateStyle: 'full', timeZone: eventTimeZone })
const timeFormat = new Intl.DateTimeFormat('en', { hour: 'numeric', minute: '2-digit', timeZone: eventTimeZone })

export function EventCard({ event, archived = false, heading: Heading = 'h3' }: {
  event: CalendarEvent
  archived?: boolean
  heading?: 'h3' | 'h4'
}) {
  const status = event.status && eventStatuses[event.status]
  const registrationUrl = !archived && !status ? event.registrationUrl : undefined
  const action = registrationUrl ? 'Register' : 'Event details'
  const image = event.image
  const nextDay = event.endTime < event.startTime

  return (
    <article className="calendar-card" tabIndex={-1} id={`event-${event.id}`}>
      <time className="calendar-date" dateTime={event.date} aria-label={dateFormat.format(event.startsAt)}>
        <strong>{dayFormat.format(event.startsAt)}</strong>
        <span>{weekdayFormat.format(event.startsAt)} / {monthFormat.format(event.startsAt)}</span>
      </time>
      <div className="calendar-card-copy">
        <div className="calendar-card-kicker">
          <span>{eventCategories[event.category]}</span>
          {status && <span className="calendar-status">{status}</span>}
        </div>
        <Heading>{event.title}</Heading>
        <p>{event.description}</p>
        <ul className="calendar-facts">
          <li>
            <time dateTime={new Date(event.startsAt).toISOString()}>{timeFormat.format(event.startsAt)}</time>
            {' – '}
            <time dateTime={new Date(event.endsAt).toISOString()}>{timeFormat.format(event.endsAt)}</time>
            {nextDay && ' (next day)'}
          </li>
          <li>{event.location}</li>
          {event.price && <li>{event.price}</li>}
        </ul>
      </div>
      {image && <img className="calendar-cover" src={/^https?:\/\//i.test(image.src) ? image.src : `${import.meta.env.BASE_URL}${image.src}`} alt={image.alt} loading="lazy" />}
      <a href={registrationUrl || event.detailsUrl} className="el-button calendar-action" aria-label={`${action}: ${event.title}`}>
        {action} <ArrowUpRight size={16} aria-hidden="true" />
      </a>
    </article>
  )
}
