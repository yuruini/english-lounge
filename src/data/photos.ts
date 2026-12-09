export type EventPhoto = {
  name: string
  width: number
  height: number
  alt: string
  position?: string
}

// Each photo in public/assets/images has a full-size and a 640px WebP version.
export const photos = {
  cafeConversation: {
    name: 'cafe-conversation',
    width: 1280,
    height: 853,
    alt: 'Two attendees chatting across a café table',
  },
  cafeSocial: {
    name: 'cafe-social',
    width: 1280,
    height: 1052,
    alt: 'A group smiling and talking over drinks at a café gathering',
  },
  tableActivities: {
    name: 'table-activities',
    width: 1280,
    height: 853,
    alt: 'Attendees gathered around a long table, some holding cards',
  },
  sharedTable: {
    name: 'shared-table',
    width: 1280,
    height: 853,
    alt: 'An overhead view of attendees gathered around a long café table',
  },
  coffeeTable: {
    name: 'coffee-table',
    width: 853,
    height: 1280,
    alt: 'A smiling attendee leans in to listen as others sit around a café table',
    position: '50% 67%',
  },
  cafeGathering: {
    name: 'cafe-gathering',
    width: 853,
    height: 1280,
    alt: 'Attendees chatting around café tables at a busy meetup',
    position: '50% 62%',
  },
  costumeNight: {
    name: 'costume-night',
    width: 1280,
    height: 856,
    alt: 'Costumed guests pose in a crowd',
    position: '50% 68%',
  },
  partyGroup: {
    name: 'party-group',
    width: 1280,
    height: 853,
    alt: 'A group makes peace signs and poses together at a costume party',
  },
} satisfies Record<string, EventPhoto>
