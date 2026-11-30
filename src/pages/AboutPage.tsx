import { PageHero } from '../components/PageHero'
import { About, FinalCTA, Impact, SocialProof } from '../components/Sections'

export function AboutPage() {
  return <>
    <PageHero label="About" title={<>Language was <em>only the start.</em></>}
      intro="EL began with a simple instinct. The most interesting part of language is who it lets you meet."
      artwork="conversations" action={{ text: 'Read our story', to: '#about' }} />
    <About />
    <Impact />
    <SocialProof />
    <FinalCTA />
  </>
}
