export interface Concert {
  id: string;
  title: string;
  artist: string;
  subtitle: string;
  /** Instant mulai acara; format tampilan diturunkan lewat utils/format. */
  startsAt: Date;
  venue: string;
  address?: string;
  /** Cheapest ticket price in IDR */
  priceFrom: number;
  category: string;
  /** Remote poster artwork; falls back to a linework placeholder when missing */
  posterUrl?: string;
  status?: string;
  isClosed?: boolean;
}

export interface ConcertVenue {
  name: string;
  address: string;
}

export interface RundownItem {
  time: string;
  activity: string;
}

export interface TicketCategory {
  id: string;
  eventId: string;
  name: string;
  price: number;
  quota: number;
  remainingQuota: number;
}

export type ConcertTab = 'about' | 'location' | 'category' | 'rundown';

export interface ConcertDetail extends Omit<Concert, 'venue'> {
  venue: ConcertVenue;
  description: string;
  openGate?: string;
  conductor?: string;
  organizer?: string;
  rundown: RundownItem[];
  categories: TicketCategory[];
}
