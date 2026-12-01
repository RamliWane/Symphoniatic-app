import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import { Pressable, Text, View } from 'react-native';

import { ChamferOverlay } from '@/components/common/ChamferOverlay';
import { ConcertPoster } from '@/components/common/ConcertPoster';
import { colors } from '@/constants/colors';
import { tabularNums } from '@/constants/typography';
import { formatConcertDate, formatIDR } from '@/utils/format';
import type { Concert } from '@/types/concert';

export const CONCERT_CARD_WIDTH = 264;

interface ConcertCardProps {
  concert: Concert;
  onPress?: (concert: Concert) => void;
}

export function ConcertCard({ concert, onPress }: ConcertCardProps) {
  const [isFavorite, setIsFavorite] = useState(false);

  return (
    <Pressable
      accessibilityLabel={`Buka detail ${concert.title} · ${concert.artist}`}
      onPress={() => onPress?.(concert)}
      style={{ width: CONCERT_CARD_WIDTH }}
      className="overflow-hidden border border-hairline bg-surface active:bg-surface-muted">
      <Artwork concert={concert}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={isFavorite ? 'Hapus dari favorit' : 'Tambahkan ke favorit'}
          onPress={() => setIsFavorite((previous) => !previous)}
          className={`absolute right-3 top-3 h-11 w-11 items-center justify-center border active:opacity-80 ${
            isFavorite ? 'border-ink bg-accent' : 'border-hairline bg-surface'
          }`}>
          <Ionicons
            name={isFavorite ? 'heart' : 'heart-outline'}
            size={17}
            color={colors.ink}
          />
        </Pressable>
      </Artwork>

      <View className="gap-1.5 p-4">
        <Text numberOfLines={2} className="font-sans-bold text-[15px] leading-[20px] text-ink">
          {concert.title}
        </Text>
        <Text numberOfLines={1} className="font-sans text-[13px] text-ink-secondary">
          {concert.artist}
        </Text>

        <View className="mt-1 flex-row items-center gap-1.5">
          <Ionicons name="calendar-outline" size={13} color={colors.inkTertiary} />
          <Text className="font-sans text-[11px] text-ink-tertiary">
            {formatConcertDate(concert.startsAt)}
          </Text>
        </View>

        <View className="flex-row items-center gap-1.5">
          <Ionicons name="location-outline" size={13} color={colors.inkTertiary} />
          <Text className="flex-1 font-sans text-[11px] text-ink-tertiary" numberOfLines={1}>
            {concert.venue}
          </Text>
        </View>

        <View className="mt-1 flex-row items-center justify-between border-t border-hairline pt-3">
          <View>
            <Text className="font-sans text-[10px] text-ink-tertiary">Mulai dari</Text>
            <Text style={tabularNums} className="font-sans-bold text-[14px] text-ink">
              {formatIDR(concert.priceFrom)}
            </Text>
          </View>

          <View className="h-11 w-11 items-center justify-center border border-ink bg-stage">
            <Ionicons name="arrow-forward" size={16} color={colors.canvas} />
          </View>
        </View>
      </View>
    </Pressable>
  );
}

function Artwork({ concert, children }: { concert: Concert; children: React.ReactNode }) {
  return (
    <ConcertPoster
      uri={concert.posterUrl}
      style={{ height: 144, width: '100%' }}
      fallback={
        <View className="h-full w-full items-center justify-center border-b border-hairline bg-surface-muted">
          <View className="absolute -bottom-6 -right-6 h-24 w-24 border border-ink/10" />
          <Ionicons name="musical-notes-outline" size={36} color={colors.inkTertiary} />
        </View>
      }>
      <ChamferOverlay corner="tr" color={colors.canvas} />
      {children}
    </ConcertPoster>
  );
}
