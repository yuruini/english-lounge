import { Link } from 'react-router-dom'
import { communityStats, experiences, homepagePhotos } from '../data/homepage'
import { joinDestination } from '../data/navigation'
import { EditorialImage, heroPhotoSizes } from '../components/EditorialImage'
import { ClosingSection } from '../components/ClosingSection'

const stats = [
  { label: 'Community members', value: communityStats.communityMembers?.toLocaleString('en') },
  { label: 'Events hosted', value: communityStats.eventsHosted?.toLocaleString('en') },
  { label: 'Established', value: communityStats.foundedYear },
]

export function HomePage() {
  return <div className="el-home">
    <section className="el-wrap el-hero" aria-labelledby="home-title">
      <div className="el-hero-copy">
        <p className="el-kicker">Dalian, China <span /> Est. {communityStats.foundedYear}</p>
        <h1 id="home-title">More than English.<br /><em>It’s about connection.</em></h1>
        <p className="el-lead">A cross-cultural community in Dalian bringing people together through conversation, social gatherings, and shared experiences.</p>
        <div className="el-actions">
          <Link className="el-button" to={joinDestination}>Join EL</Link>
          <Link className="el-inline-link" to="/events">Explore our events</Link>
        </div>
      </div>
      <EditorialImage photo={homepagePhotos.hero} sizes={heroPhotoSizes} priority />
    </section>

    <section className="el-wrap el-stats" aria-labelledby="stats-title">
      <h2 className="el-kicker" id="stats-title">EL in numbers</h2>
      <dl>{stats.map(({ label, value }) => <div key={label}>
        <dt>{label}</dt>
        <dd>{value ?? <><span aria-hidden="true">—</span><span className="sr-only">Awaiting confirmation</span></>}</dd>
      </div>)}</dl>
    </section>

    <section className="el-about" aria-labelledby="home-about-title">
      <div className="el-wrap el-about-inner">
        <div>
          <p className="el-kicker">Who we are</p>
          <h2 className="el-title" id="home-about-title">Good conversations.<br /><em>Better connections.</em></h2>
        </div>
        <div className="el-about-copy">
          <p>Founded in Dalian in {communityStats.foundedYear}, English Lounge is an independent cross-cultural community for curious people who want to meet beyond their usual circles.</p>
          <p>We get together to exchange perspectives and make friends. Whether you’ve lived in Dalian your whole life or just arrived, there’s a place for you here.</p>
        </div>
      </div>
    </section>

    <section className="el-wrap el-experience" aria-labelledby="experience-title">
      <h2 className="el-title" id="experience-title">The EL <em>experience.</em></h2>
      <div className="el-experience-grid">{experiences.map(({ key, title, description }) => <article key={key}>
        <EditorialImage photo={homepagePhotos[key]} sizes="(max-width: 760px) 94vw, (max-width: 1440px) 30vw, 425px" />
        <h3>{title}</h3>
        <p>{description}</p>
      </article>)}</div>
    </section>

    <ClosingSection id="home-join" title={<>Your next connection <em>starts here.</em></>}
      description="Whether it’s your first event or your fiftieth, there’s always room for someone new.">
      <Link className="el-button el-button--cream" to={joinDestination}>Join English Lounge</Link>
    </ClosingSection>
  </div>
}
