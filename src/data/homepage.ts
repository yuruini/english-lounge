import type { EventPhoto } from '../components/EditorialImage'

// Use null for a count that has yet to be confirmed.
export const communityStats: {
  communityMembers: number | null
  eventsHosted: number | null
  foundedYear: number
} = {
  communityMembers: null,
  eventsHosted: null,
  foundedYear: 2024,
}

export const homepagePhotos: Record<'hero' | 'conversations' | 'social' | 'special', EventPhoto | null> = {
  hero: null,
  conversations: null,
  social: null,
  special: null,
}

export const experiences = [
  {
    key: 'conversations',
    title: 'Conversations',
    description: 'Go beyond small talk. Exchange ideas, hear different perspectives, and connect through English.',
  },
  {
    key: 'social',
    title: 'Social Experiences',
    description: 'Meet new people through games, group activities, and relaxed gatherings.',
  },
  {
    key: 'special',
    title: 'Special Events',
    description: 'From festive dinners to themed parties, share an evening that feels a little different.',
  },
] as const
