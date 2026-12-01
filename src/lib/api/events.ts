import { apiData, resolveAssetUrl } from '@/lib/api/client';
import type { EventDTO, RundownDTO, TicketCategoryDTO } from '@/lib/api/types';
import type {
  Concert,
  ConcertDetail,
  RundownItem,
  TicketCategory,
} from '@/types/concert';
import { parseConcertDate } from '@/utils/format';

function toStartsAt(dto: EventDTO): Date | null {
  if (dto.eventDateTime) {
    const parsed = new Date(dto.eventDateTime);
    if (!Number.isNaN(parsed.getTime())) {
      return parsed;
    }
  }

  return parseConcertDate(dto.date ?? '', dto.time ?? '');
}

function toPriceFrom(categories?: TicketCategoryDTO[]): number {
  const prices = (categories ?? [])
    .map((category) => category.price)
    .filter((price) => Number.isFinite(price) && price > 0);

  return prices.length > 0 ? Math.min(...prices) : 0;
}

function toRundown(items?: RundownDTO[]): RundownItem[] {
  return (items ?? []).filter(
    (item) => Boolean(item.time?.trim()) && Boolean(item.activity?.trim()),
  );
}

function toCategory(dto: TicketCategoryDTO): TicketCategory {
  return {
    id: dto.id,
    eventId: dto.eventId,
    name: dto.name,
    price: dto.price,
    quota: dto.quota,
    remainingQuota: dto.remainingQuota,
  };
}

export function toConcert(dto: EventDTO): Concert | null {
  const startsAt = toStartsAt(dto);

  // Event tanpa jadwal yang bisa dibaca dilewati agar satu data rusak
  // tidak mematahkan seluruh daftar.
  if (!startsAt) {
    return null;
  }

  return {
    id: dto.id,
    title: dto.title,
    artist: dto.artist,
    subtitle: dto.subtitle ?? '',
    startsAt,
    venue: dto.venue,
    address: dto.address,
    priceFrom: toPriceFrom(dto.categories),
    category: dto.category || 'KONSER',
    posterUrl: resolveAssetUrl(dto.image),
    status: dto.status,
    isClosed: dto.isClosed,
  };
}

export function toConcertDetail(dto: EventDTO): ConcertDetail | null {
  const base = toConcert(dto);
  if (!base) {
    return null;
  }

  return {
    ...base,
    venue: { name: dto.venue, address: dto.address ?? '' },
    description: dto.description ?? '',
    openGate: dto.openGate,
    conductor: dto.conductor,
    organizer: dto.organizer,
    rundown: toRundown(dto.rundown),
    categories: (dto.categories ?? []).map(toCategory),
  };
}

export async function fetchEvents(signal?: AbortSignal): Promise<Concert[]> {
  const events = await apiData<EventDTO[]>('/events', { auth: false, signal });

  return (events ?? [])
    .map(toConcert)
    .filter((concert): concert is Concert => concert !== null);
}

export async function fetchEventById(
  id: string,
  signal?: AbortSignal,
): Promise<ConcertDetail | null> {
  const event = await apiData<EventDTO>(`/events/${encodeURIComponent(id)}`, {
    auth: false,
    signal,
  });

  return event ? toConcertDetail(event) : null;
}
