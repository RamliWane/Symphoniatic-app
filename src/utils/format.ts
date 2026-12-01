/** Formats an IDR amount without relying on Intl (Hermes-safe). */
export function formatIDR(amount: number): string {
  const grouped = amount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  return `Rp${grouped}`;
}

const WIB_OFFSET_MS = 7 * 60 * 60 * 1000;

const MONTHS_ID = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'Mei',
  'Jun',
  'Jul',
  'Agu',
  'Sep',
  'Okt',
  'Nov',
  'Des',
];

const DAYS_ID = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];

/**
 * Membuat instant dari waktu dinding WIB.
 * Contoh: wibDate(2026, 7, 24, 19) = 24 Agustus 2026, 19.00 WIB.
 */
export function wibDate(
  year: number,
  monthIndex: number,
  day: number,
  hour: number,
  minute = 0,
): Date {
  return new Date(Date.UTC(year, monthIndex, day, hour, minute) - WIB_OFFSET_MS);
}

function toWib(date: Date): Date {
  return new Date(date.getTime() + WIB_OFFSET_MS);
}

/** Contoh keluaran: "24 Agu 2026". */
export function formatConcertDate(date: Date): string {
  const wib = toWib(date);
  return `${wib.getUTCDate()} ${MONTHS_ID[wib.getUTCMonth()]} ${wib.getUTCFullYear()}`;
}

/** Contoh keluaran: "19.00 WIB". */
export function formatConcertTime(date: Date): string {
  const wib = toWib(date);
  const hours = String(wib.getUTCHours()).padStart(2, '0');
  const minutes = String(wib.getUTCMinutes()).padStart(2, '0');
  return `${hours}.${minutes} WIB`;
}

/** Contoh keluaran: "Senin, 19.00 WIB". */
export function formatConcertDayTime(date: Date): string {
  const wib = toWib(date);
  return `${DAYS_ID[wib.getUTCDay()]}, ${formatConcertTime(date)}`;
}

const MONTH_ALIASES: Record<string, number> = {
  januari: 0,
  jan: 0,
  january: 0,
  februari: 1,
  feb: 1,
  february: 1,
  pebruari: 1,
  peb: 1,
  maret: 2,
  mar: 2,
  march: 2,
  april: 3,
  apr: 3,
  mei: 4,
  may: 4,
  juni: 5,
  jun: 5,
  june: 5,
  juli: 6,
  jul: 6,
  july: 6,
  agustus: 7,
  agu: 7,
  agt: 7,
  aug: 7,
  august: 7,
  september: 8,
  sep: 8,
  sept: 8,
  oktober: 9,
  okt: 9,
  oct: 9,
  october: 9,
  november: 10,
  nov: 10,
  nop: 10,
  nopember: 10,
  desember: 11,
  des: 11,
  dec: 11,
  december: 11,
};

const TIMEZONE_OFFSET_HOURS: Record<string, number> = {
  WIB: 7,
  WITA: 8,
  WIT: 9,
  UTC: 0,
  GMT: 0,
};

/**
 * Fallback untuk data BE lama yang belum punya `eventDateTime`.
 * Menerima format seperti "Sabtu, 18 April 2026" + "19:30 WIB".
 */
export function parseConcertDate(date: string, time: string): Date | null {
  const trimmed = date.trim();
  if (!trimmed) {
    return null;
  }

  const withoutWeekday = trimmed.replace(/^[A-Za-z]+,\s*/, '');
  const match = withoutWeekday.match(/^(\d{1,2})\s+([A-Za-z]+),?\s+(\d{4})/);
  if (!match) {
    return null;
  }

  const day = Number(match[1]);
  const month = MONTH_ALIASES[match[2].toLowerCase()];
  const year = Number(match[3]);

  if (month === undefined || !Number.isFinite(day) || !Number.isFinite(year)) {
    return null;
  }

  const dateCheck = new Date(Date.UTC(year, month, day));
  if (
    dateCheck.getUTCFullYear() !== year ||
    dateCheck.getUTCMonth() !== month ||
    dateCheck.getUTCDate() !== day
  ) {
    return null;
  }

  const timeMatch = time.trim().match(/(\d{1,2})\s*[:.]\s*(\d{1,2})/);
  const hours = timeMatch ? Number(timeMatch[1]) : 19;
  const minutes = timeMatch ? Number(timeMatch[2]) : 0;

  if (!Number.isFinite(hours) || !Number.isFinite(minutes)) {
    return null;
  }
  if (hours < 0 || hours > 23 || minutes < 0 || minutes > 59) {
    return null;
  }

  const zoneMatch = time.toUpperCase().match(/\b(WIB|WITA|WIT|UTC|GMT)\b/);
  const offsetHours = zoneMatch ? TIMEZONE_OFFSET_HOURS[zoneMatch[1]] ?? 7 : 7;

  return new Date(
    Date.UTC(year, month, day, hours, minutes) - offsetHours * 60 * 60 * 1000,
  );
}
