import { PageHero } from '../components/PageHero'
import { About, FinalCTA, Impact, SocialProof } from '../components/Sections'
import { photos } from '../data/photos'

export function AboutPage() {
  return <>
    <PageHero label="About" title={<>Language was <em>only the start.</em></>}
      intro="EL began with a simple instinct. The most interesting part of language is who it lets you meet."
      photo={photos.cafeConversation} action={{ text: 'Our mission and values', to: '#about' }} />
    <About />
    <Impact />
    <SocialProof />
    <FinalCTA />
  </>
}
