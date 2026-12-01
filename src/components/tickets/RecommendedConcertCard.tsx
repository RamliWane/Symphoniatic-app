import { Ionicons } from '@expo/vector-icons';
import { Pressable, Text, View } from 'react-native';

import { ChamferOverlay } from '@/components/common/ChamferOverlay';
import { ConcertPoster } from '@/components/common/ConcertPoster';
import { colors } from '@/constants/colors';
import { tabularNums } from '@/constants/typography';
import { formatConcertDate, formatConcertTime, formatIDR } from '@/utils/format';
import type { Concert } from '@/types/concert';

interface RecommendedConcertCardProps {
  concert: Concert;
  onPress: () => void;
}

export function RecommendedConcertCard({ concert, onPress }: RecommendedConcertCardProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`Buka detail ${concert.title}`}
      onPress={onPress}
      className="flex-row items-center gap-3 border border-hairline bg-surface p-3 active:bg-surface-muted">
      <RecommendedArtwork concert={concert} />

      <View className="flex-1">
        <Text numberOfLines={2} className="font-sans-bold text-[16px] leading-[21px] text-ink">
          {concert.title}
        </Text>
        <Text numberOfLines={1} className="mt-0.5 font-sans text-[12px] text-ink-secondary">
          {concert.artist}
        </Text>

        <View className="mt-1.5 gap-1">
          <MetaRow
            icon="calendar-outline"
            text={`${formatConcertDate(concert.startsAt)} · ${formatConcertTime(concert.startsAt)}`}
          />
          <MetaRow icon="location-outline" text={concert.venue} />
        </View>

        <Text style={tabularNums} className="mt-1.5 font-sans-bold text-[15px] text-ink">
          {formatIDR(concert.priceFrom)}
        </Text>
      </View>

      <View className="h-11 w-11 items-center justify-center border border-ink bg-stage">
        <Ionicons name="arrow-forward" size={16} color={colors.canvas} />
      </View>
    </Pressable>
  );
}

function MetaRow({ icon, text }: { icon: keyof typeof Ionicons.glyphMap; text: string }) {
  return (
    <View className="flex-row items-center gap-1.5">
      <Ionicons name={icon} size={12} color={colors.inkTertiary} />
      <Text numberOfLines={1} className="flex-1 font-sans text-[11px] text-ink-tertiary">
        {text}
      </Text>
    </View>
  );
}

function RecommendedArtwork({ concert }: { concert: Concert }) {
  return (
    <ConcertPoster
      uri={concert.posterUrl}
      style={{ height: 112, width: 96 }}
      fallback={
        <View className="h-full w-full items-center justify-center bg-surface-muted">
          <View className="absolute -right-4 -top-4 h-16 w-16 border border-ink/10" />
          <Ionicons name="musical-notes-outline" size={28} color={colors.inkTertiary} />
        </View>
      }>
      <ChamferOverlay corner="br" color={colors.surface} />
    </ConcertPoster>
  );
}
