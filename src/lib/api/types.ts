export interface ApiEnvelope<T> {
  success: boolean;
  message: string;
  data?: T;
  error?: string;
}

export interface TicketCategoryDTO {
  id: string;
  eventId: string;
  name: string;
  price: number;
  quota: number;
  remainingQuota: number;
  createdAt: string;
}

export interface RundownDTO {
  time: string;
  activity: string;
}

export interface EventDTO {
  id: string;
  title: string;
  artist: string;
  venue: string;
  date: string;
  time: string;
  category: string;
  categoryBadgeColor?: string;
  image?: string;
  audioUrl?: string;
  conductor?: string;
  openGate?: string;
  address?: string;
  organizer?: string;
  subtitle?: string;
  description?: string;
  isClosed?: boolean;
  status?: string;
  cancellationReason?: string;
  rescheduleReason?: string;
  originalDate?: string;
  originalTime?: string;
  statusUpdatedAt?: string;
  eventDateTime?: string;
  salesEndAt?: string;
  rundown?: RundownDTO[];
  categories?: TicketCategoryDTO[];
}
