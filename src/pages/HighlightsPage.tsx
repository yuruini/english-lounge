import { CalendarDays, Camera, Film, MapPin } from 'lucide-react'
import { Link } from 'react-router-dom'
import { eventCategories, eventStatuses, eventTimeZone, type CalendarEvent } from '../data/events'
import { highlights, selectHighlights, type HighlightImage } from '../data/highlights'
import { contactEmail } from '../data/navigation'
import { useEventCalendar } from '../hooks/useEventCalendar'
import './highlights.css'

const dateFormat = new Intl.DateTimeFormat('en', {
  dateStyle: 'long',
  timeZone: eventTimeZone,
})
const timeFormat = new Intl.DateTimeFormat('en', {
  hour: 'numeric',
  minute: '2-digit',
  timeZone: eventTimeZone,
})
const attendanceFormat = new Intl.NumberFormat('en')

function mediaUrl(path: string) {
  return /^https?:\/\//i.test(path) ? path : `${import.meta.env.BASE_URL}${path}`
}

function HighlightPhoto({ image, priority = false }: { image?: HighlightImage; priority?: boolean }) {
  return image ? (
    <img className="highlights-image" src={mediaUrl(image.src)} alt={image.alt}
      loading={priority ? 'eager' : 'lazy'} fetchPriority={priority ? 'high' : undefined} decoding="async" />
  ) : (
    <div className="highlights-media-placeholder">
      <Camera size={25} strokeWidth={1.5} aria-hidden="true" />
      <span>Event photo pending</span>
    </div>
  )
}

function ComingUp({ event }: { event?: CalendarEvent }) {
  const feature = event && highlights.features[event.id]

  return (
    <section className="highlights-spotlight" aria-labelledby="highlights-coming-up">
      <div className="highlights-spotlight-copy">
        <h2 className="el-kicker" id="highlights-coming-up">Coming Up</h2>
        <h3>{event?.title ?? 'See you at the next one.'}</h3>
        <p>{feature?.intro ?? event?.description ?? 'The next major English Lounge event is still to be announced. Check the calendar for upcoming sessions and gatherings.'}</p>
        {event && (
          <ul className="highlights-event-facts">
            <li>
              <CalendarDays size={16} aria-hidden="true" />
              <time dateTime={new Date(event.startsAt).toISOString()}>
                {dateFormat.format(event.startsAt)} · {timeFormat.format(event.startsAt)} Dalian time
              </time>
            </li>
            <li><MapPin size={16} aria-hidden="true" />{event.location}</li>
            {event.status && <li>{eventStatuses[event.status]}</li>}
          </ul>
        )}
        {event
          ? <a className="el-button el-button--cream" href={event.detailsUrl}>Event details</a>
          : <Link className="el-button el-button--cream" to="/events#events">Explore the calendar</Link>}
      </div>
      <figure className="highlights-spotlight-media">
        {event ? <HighlightPhoto image={feature?.upcomingImage ?? event.image} priority /> : (
          <>
            <img className="highlights-image highlights-artwork" src={mediaUrl('assets/images/el-editorial-1280.webp')}
              srcSet={`${mediaUrl('assets/images/el-editorial-640.webp')} 640w, ${mediaUrl('assets/images/el-editorial-1280.webp')} 1280w`}
              sizes="(max-width: 760px) 94vw, (max-width: 1440px) 56vw, 780px"
              width={1280} height={720} alt="English Lounge / 易言, Dalian, China"
              fetchPriority="high" decoding="async" />
            <figcaption>English Lounge community artwork</figcaption>
          </>
        )}
      </figure>
    </section>
  )
}

function EventRecap({ event }: { event: CalendarEvent }) {
  const feature = highlights.features[event.id]
  const video = feature?.video
  const attendance = feature?.attendance

  return (
    <article className="highlights-recap">
      <div className="highlights-recap-photo"><HighlightPhoto image={feature?.photo} /></div>
      <div className="highlights-recap-copy">
        <p className="highlights-recap-meta">
          <span>{eventCategories[event.category]}</span>
          <time dateTime={event.date}>{dateFormat.format(event.startsAt)}</time>
        </p>
        <h3>{event.title}</h3>
        <p>{feature?.recap ?? 'Event recap pending.'}</p>
        {typeof attendance === 'number' && Number.isInteger(attendance) && attendance >= 0 && (
          <p className="highlights-attendance"><strong>{attendanceFormat.format(attendance)}</strong> attendees</p>
        )}
        {video ? (
          <video className="highlights-video" controls playsInline preload="none" src={mediaUrl(video.src)}
            poster={video.poster ? mediaUrl(video.poster) : undefined} aria-label={`Video recap of ${event.title}`}>
            {video.captions && <track kind="captions" src={mediaUrl(video.captions)} srcLang="en" label="English" />}
            <a href={mediaUrl(video.src)}>Open the recap video</a>
          </video>
        ) : <p className="highlights-video-placeholder"><Film size={17} aria-hidden="true" />Video recap pending</p>}
      </div>
    </article>
  )
}

export function HighlightsPage() {
  const { upcoming, past } = useEventCalendar()
  const { comingUp, recent } = selectHighlights(upcoming, past)

  return (
    <div className="highlights-page">
      <div className="el-wrap">
        <header className="highlights-heading">
          <h1>Highlights<span>.</span></h1>
          <p className="el-lead">A closer look at the gatherings that bring Dalian’s English-speaking community together.</p>
        </header>
        <ComingUp event={comingUp} />
        <section className="highlights-recent" aria-labelledby="highlights-recent">
          <h2 id="highlights-recent" className="el-title">Recent <em>Highlights</em></h2>
          {recent.length ? (
            <div className="highlights-recap-grid">
              {recent.map(event => <EventRecap key={event.id} event={event} />)}
            </div>
          ) : (
            <div className="highlights-recent-empty">
              <Camera size={30} strokeWidth={1.5} aria-hidden="true" />
              <div>
                <h3>Recaps pending</h3>
                <p>Check back for event stories, photos, and short films from English Lounge.</p>
              </div>
            </div>
          )}
        </section>
        <section className="highlights-partnership" aria-labelledby="highlights-partnership">
          <div>
            <h2 id="highlights-partnership">Work With Us</h2>
            <p>Have an idea for a collaboration or want to sponsor a gathering in Dalian? We’d love to hear from you.</p>
          </div>
          <a className="el-inline-link" href={`mailto:${contactEmail}`}>Get in touch</a>
        </section>
      </div>
    </div>
  )
}
