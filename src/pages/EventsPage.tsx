import { PageHero } from '../components/PageHero'
import { Events, FinalCTA, InMotion } from '../components/Sections'

export function EventsPage() {
  return <>
    <PageHero label="Events" title={<>Come see <em>for yourself.</em></>}
      intro="Conversation nights, culture, music, and whatever we make next. Come spend an evening with us in Dalian."
      artwork="special" action={{ text: 'See what’s on', to: '#events' }} />
    <Events />
    <InMotion />
    <FinalCTA />
  </>
}
