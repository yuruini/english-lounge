import { Link } from 'react-router-dom'
import { members } from '../data/members'
import { contact } from '../data/contact'
import { joinDestination } from '../data/navigation'
import { proofPlaceholders } from '../data/partners'
import { photos } from '../data/photos'
import { ClosingSection } from './ClosingSection'
import { EditorialImage, heroPhotoSizes } from './EditorialImage'

const worlds = [
  { title: 'Community', description: 'Conversations become friendships. New faces become familiar.' },
  { title: 'Culture', description: 'Music, art, food, fashion, cities. The things that give a place its pulse.' },
  { title: 'International connection', description: 'Dalian meets everywhere else. Naturally, openly, face to face.' },
]

export function People() {
  return <section id="people" className="el-panel el-panel--taupe" aria-labelledby="people-title">
    <div className="el-wrap">
      <div className="el-split">
        <h2 className="el-title" id="people-title">The people <em>make the place.</em></h2>
        <blockquote className="el-testimonial">
          <p>“{members[2].quote}”</p>
          <footer>{members[2].name} · {members[2].city}</footer>
        </blockquote>
      </div>
      <ul className="el-columns el-columns--three el-panel-list">
        {members.map(({ name, city, interest }) => <li key={name}>
          <p className="el-subtitle">{name}</p>
          <p>{city}<br />{interest}</p>
        </li>)}
      </ul>
    </div>
  </section>
}

export function Worlds() {
  return <section className="el-wrap el-panel" aria-labelledby="worlds-title">
    <h2 className="el-title" id="worlds-title">Three worlds, <em>one room.</em></h2>
    <div className="el-rows el-panel-list">
      {worlds.map(({ title, description }) => <article className="el-row" key={title}>
        <h3 className="el-subtitle">{title}</h3>
        <p>{description}</p>
        <Link className="el-inline-link" to={joinDestination} aria-label={`Join EL for ${title.toLowerCase()}`}>Join EL</Link>
      </article>)}
    </div>
  </section>
}

export function InMotion() {
  return <section className="el-panel el-panel--taupe" aria-labelledby="motion-title">
    <div className="el-wrap el-split el-split--visual">
      <div>
        <p className="el-kicker">EL in motion</p>
        <h2 className="el-title" id="motion-title">This is <em>EL.</em></h2>
        <p className="el-lead">Loud, quiet, awkward, unplanned, and real.</p>
      </div>
      <EditorialImage photo={photos.partyGroup} sizes={heroPhotoSizes} />
    </div>
  </section>
}

export function Impact() {
  return <section className="el-panel el-panel--taupe" aria-labelledby="impact-title">
    <div className="el-wrap el-split">
      <div>
        <p className="el-kicker">Beyond ourselves</p>
        <h2 className="el-title" id="impact-title">A community <em>should matter.</em></h2>
      </div>
      <div className="el-body">
        <p>EL brings people together. We also want that energy to reach local projects, volunteer work, and the city we call home.</p>
        <p className="el-note">Influence is more interesting when you share it.</p>
      </div>
    </div>
  </section>
}

export function Collaborate() {
  return <section id="collaborate" className="el-panel el-panel--taupe" aria-labelledby="collaborate-title" tabIndex={-1}>
    <div className="el-wrap el-split">
      <div>
        <p className="el-kicker">Open call</p>
        <h2 className="el-title" id="collaborate-title">Let’s make <em>something happen.</em></h2>
      </div>
      <div className="el-body">
        <p>We collaborate with people who have an idea, a point of view, or a place worth bringing to life.</p>
        <a className="el-button" href={`mailto:${contact.email}`}>Collaborate with us</a>
      </div>
    </div>
  </section>
}

export function About() {
  return <section id="about" className="el-about el-mission-values" aria-labelledby="about-title" tabIndex={-1}>
    <div className="el-wrap el-about-inner">
      <div>
        <p className="el-kicker">Our Mission</p>
        <h2 className="el-title" id="about-title">English Lounge brings people in Dalian together across cultures and social circles.</h2>
        <p className="el-about-copy">We use English as a shared language and create opportunities for people who might never otherwise meet to get to know each other, build friendships, and feel more at home in the city they share.</p>
      </div>
      <div>
        <h2 className="el-kicker">Our Values</h2>
        <ul className="el-columns el-columns--two" role="list">
          <li>
            <h3 className="el-subtitle">Make room for someone new.</h3>
            <p>You can come on your own, speak at your own pace, and find a seat at the table.</p>
          </li>
          <li>
            <h3 className="el-subtitle">Stay curious about people.</h3>
            <p>We ask questions we genuinely want answered and listen when someone sees things differently.</p>
          </li>
          <li>
            <h3 className="el-subtitle">Have fun together.</h3>
            <p>A good question, a team game, or a shared meal can give strangers a reason to start talking.</p>
          </li>
          <li>
            <h3 className="el-subtitle">Build the community together.</h3>
            <p>Members shape EL by suggesting topics, hosting games, and helping bring events to life.</p>
          </li>
        </ul>
      </div>
    </div>
  </section>
}

export function SocialProof() {
  return <section className="el-wrap el-panel" aria-labelledby="community-facts">
    <h2 className="el-title" id="community-facts">English Lounge <em>at a glance.</em></h2>
    <dl className="el-columns el-columns--three el-panel-list">
      <div><dt className="el-kicker">Home base</dt><dd className="el-subtitle">Dalian</dd></div>
      <div><dt className="el-kicker">Rhythm</dt><dd className="el-subtitle">Weekly</dd></div>
      <div><dt className="el-kicker">Point of view</dt><dd className="el-subtitle">Local and international</dd></div>
    </dl>
    <ul className="el-columns el-columns--three el-panel-list">
      {proofPlaceholders.map((label) => <li key={label}><p className="el-kicker">{label}</p><p>Coming soon</p></li>)}
    </ul>
  </section>
}

export function FinalCTA() {
  return <ClosingSection id="join" title={<>See you <em>at EL.</em></>}
    description="Find out how to join English Lounge and what to expect at your first event.">
    <div className="el-actions">
      <Link className="el-button el-button--cream" to={joinDestination}>Join EL</Link>
      <Link className="el-inline-link" to="/collaborate#collaborate">Collaborate with us</Link>
    </div>
  </ClosingSection>
}
