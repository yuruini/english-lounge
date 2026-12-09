import { PageHero } from '../components/PageHero'
import { Collaborate, FinalCTA, SocialProof } from '../components/Sections'
import { photos } from '../data/photos'

const collaborators = [
  ['Brands and venues', 'Give people a reason to visit a space or experience a brand together.'],
  ['Artists and creators', 'Bring a creative idea into the room and invite people to take part.'],
  ['Cultural organizations', 'Make space for people to encounter new ideas and perspectives.'],
  ['International projects', 'Find an audience in Dalian for a project that crosses borders.'],
]

export function CollaboratePage() {
  return <>
    <PageHero label="Collaborate" title={<>Make something <em>unexpected.</em></>}
      intro="For brands, artists, venues, and organizations with a point of view and an idea worth sharing."
      photo={photos.sharedTable} action={{ text: 'Work with us', to: '#collaborate' }} />
    <section className="el-wrap el-panel" aria-labelledby="collaborators-title">
      <h2 className="el-title" id="collaborators-title">Who we <em>work with.</em></h2>
      <div className="el-columns el-columns--two el-panel-list">
        {collaborators.map(([title, description]) => <article key={title}>
          <h3 className="el-subtitle">{title}</h3>
          <p>{description}</p>
        </article>)}
      </div>
    </section>
    <Collaborate />
    <SocialProof />
    <FinalCTA />
  </>
}
