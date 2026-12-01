import { Ionicons } from '@expo/vector-icons';
import { Text, View } from 'react-native';

import { colors } from '@/constants/colors';
import { tabularNums } from '@/constants/typography';
import type { ConcertVenue, RundownItem } from '@/types/concert';
import type { IoniconsName } from '@/types/genre';

interface ConcertLocationTabProps {
  date: string;
  time: string;
  venue: ConcertVenue;
}

const LOCATION_ROWS: { icon: IoniconsName; label: string }[] = [
  { icon: 'calendar-outline', label: 'TANGGAL' },
  { icon: 'time-outline', label: 'WAKTU' },
  { icon: 'location-outline', label: 'VENUE' },
  { icon: 'map-outline', label: 'ALAMAT' },
];

export function ConcertLocationTab({ date, time, venue }: ConcertLocationTabProps) {
  const values = [date, time, venue.name, venue.address || '-'];

  return (
    <View className="mt-8">
      <Text className="font-display text-[24px] leading-[28px] tracking-[-0.03em] text-ink">
        Lokasi &amp; Jadwal
      </Text>

      <View className="mt-4 border border-hairline bg-surface">
        {LOCATION_ROWS.map((row, index) => (
          <View key={row.label}>
            {index > 0 && <View className="ml-[64px] h-px bg-hairline" />}
            <View className="flex-row items-start gap-3 p-4">
              <View className="h-9 w-9 items-center justify-center border border-hairline bg-surface-muted">
                <Ionicons name={row.icon} size={18} color={colors.ink} />
              </View>
              <View className="flex-1">
                <Text className="font-sans-bold text-[10px] tracking-[0.12em] text-ink-secondary">
                  {row.label}
                </Text>
                <Text className="mt-1 font-sans-semibold text-[15px] leading-5 text-ink">
                  {values[index]}
                </Text>
              </View>
            </View>
          </View>
        ))}
      </View>
    </View>
  );
}

interface ConcertCategoryTabProps {
  category: string;
}

export function ConcertCategoryTab({ category }: ConcertCategoryTabProps) {
  return (
    <View className="mt-8">
      <Text className="font-display text-[24px] leading-[28px] tracking-[-0.03em] text-ink">
        Kategori
      </Text>
      <Text className="mt-3 font-sans text-[16px] leading-[26px] text-ink-secondary">
        Konser ini termasuk dalam kategori berikut:
      </Text>

      <View className="mt-4 self-start flex-row items-center gap-2 border border-ink bg-accent px-4 py-2.5">
        <Ionicons name="pricetag-outline" size={16} color={colors.ink} />
        <Text className="font-sans-semibold text-[14px] text-ink">{category}</Text>
      </View>
    </View>
  );
}

interface ConcertRundownTabProps {
  items: RundownItem[];
}

export function ConcertRundownTab({ items }: ConcertRundownTabProps) {
  return (
    <View className="mt-8">
      <Text className="font-display text-[24px] leading-[28px] tracking-[-0.03em] text-ink">
        Rundown Acara
      </Text>

      {items.length === 0 ? (
        <Text className="mt-3 font-sans text-[16px] leading-[26px] text-ink-secondary">
          Rundown acara belum tersedia.
        </Text>
      ) : (
        <View className="mt-4 border border-hairline bg-surface">
          {items.map((item, index) => (
            <View key={`${item.time}-${index}`}>
              {index > 0 && <View className="h-px bg-hairline" />}
              <View className="flex-row items-start gap-3 p-4">
                <Text style={tabularNums} className="font-mono text-[13px] text-ink">
                  {item.time}
                </Text>
                <Text className="flex-1 font-sans text-[15px] leading-5 text-ink-secondary">
                  {item.activity}
                </Text>
              </View>
            </View>
          ))}
        </View>
      )}
    </View>
  );
}
