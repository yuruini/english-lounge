import { PageHero } from '../components/PageHero'
import { FinalCTA, Impact, InMotion, People, Worlds } from '../components/Sections'
import { joinDestination } from '../data/navigation'

export function CommunityPage() {
  return <>
    <PageHero label="Community" title={<>Come as <em>you are.</em></>}
      intro="Different cities. Different stories. Enough curiosity to start a conversation."
      artwork="social" action={{ text: 'Join EL', to: joinDestination }} />
    <People />
    <Worlds />
    <InMotion />
    <Impact />
    <FinalCTA />
  </>
}
