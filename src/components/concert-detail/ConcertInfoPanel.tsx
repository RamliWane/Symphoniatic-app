import { Ionicons } from '@expo/vector-icons';
import { Text, View } from 'react-native';

import { colors } from '@/constants/colors';
import type { ConcertVenue } from '@/types/concert';

interface ConcertInfoPanelProps {
  date: string;
  time: string;
  venue: ConcertVenue;
}

export function ConcertInfoPanel({ date, time, venue }: ConcertInfoPanelProps) {
  return (
    <View className="mt-4 flex-row gap-px border border-hairline bg-hairline">
      <View className="min-h-[96px] flex-1 bg-surface p-4">
        <View className="flex-row items-center gap-2">
          <Ionicons name="calendar-outline" size={17} color={colors.ink} />
          <Text className="font-sans-bold text-[10px] tracking-[0.12em] text-ink-secondary">
            TANGGAL
          </Text>
        </View>

        <Text numberOfLines={2} className="mt-2 font-sans-semibold text-[15px] leading-5 text-ink">
          {date}
        </Text>
        <Text className="mt-0.5 font-sans text-[12px] text-ink-secondary">{time}</Text>
      </View>

      <View className="min-h-[96px] flex-1 bg-surface p-4">
        <View className="flex-row items-center gap-2">
          <Ionicons name="location-outline" size={17} color={colors.ink} />
          <Text className="font-sans-bold text-[10px] tracking-[0.12em] text-ink-secondary">
            LOKASI
          </Text>
        </View>

        <Text numberOfLines={2} className="mt-2 font-sans-semibold text-[15px] leading-5 text-ink">
          {venue.name}
        </Text>
        <Text numberOfLines={1} className="mt-0.5 font-sans text-[12px] text-ink-secondary">
          {venue.address}
        </Text>
      </View>
    </View>
  );
}
