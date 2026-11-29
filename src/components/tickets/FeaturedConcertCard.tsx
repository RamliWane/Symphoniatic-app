import { Ionicons } from '@expo/vector-icons';
import { Image, Pressable, Text, View } from 'react-native';

import { ChamferOverlay } from '@/components/common/ChamferOverlay';
import { colors } from '@/constants/colors';
import { tabularNums } from '@/constants/typography';
import { formatIDR } from '@/utils/format';
import type { Concert } from '@/types/concert';

interface FeaturedConcertCardProps {
  concert: Concert;
  width: number;
  onPress: () => void;
}

export function FeaturedConcertCard({ concert, width, onPress }: FeaturedConcertCardProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`Buka detail ${concert.artist}`}
      onPress={onPress}
      style={{ width }}
      className="overflow-hidden border border-hairline bg-surface active:bg-surface-muted">
      <View className="h-[300px] flex-row">
        <FeaturedArtwork concert={concert} />

        <View className="flex-1 justify-between p-4">
          <View>
            <View className="self-start bg-accent px-2.5 py-1">
              <Text className="font-sans-bold text-[10px] tracking-[0.08em] text-ink">AKTIF</Text>
            </View>

            <Text numberOfLines={2} className="mt-2.5 font-display text-[20px] leading-[24px] tracking-[-0.03em] text-ink">
              {concert.artist}
            </Text>
            <Text numberOfLines={1} className="mt-0.5 font-sans-medium text-[13px] text-ink-secondary">
              {concert.tourName}
            </Text>

            <View className="mt-3 gap-1.5">
              <MetaRow
                icon="calendar-outline"
                text={`${concert.date} · ${concert.time ?? '19.00 WIB'}`}
              />
              <MetaRow icon="location-outline" text={concert.venue} />
            </View>
          </View>

          <View className="flex-row items-end justify-between">
            <View>
              <Text className="font-sans text-[10px] text-ink-tertiary">Mulai dari</Text>
              <Text style={tabularNums} className="font-sans-bold text-[17px] text-ink">
                {formatIDR(concert.priceFrom)}
              </Text>
            </View>

            <View className="h-11 w-11 items-center justify-center border border-ink bg-stage">
              <Ionicons name="arrow-forward" size={17} color={colors.canvas} />
            </View>
          </View>
        </View>
      </View>
    </Pressable>
  );
}

function MetaRow({ icon, text }: { icon: keyof typeof Ionicons.glyphMap; text: string }) {
  return (
    <View className="flex-row items-start gap-1.5">
      <Ionicons name={icon} size={13} color={colors.inkTertiary} />
      <Text numberOfLines={2} className="flex-1 font-sans text-[11px] leading-[15px] text-ink-tertiary">
        {text}
      </Text>
    </View>
  );
}

function FeaturedArtwork({ concert }: { concert: Concert }) {
  if (concert.image) {
    return (
      <View className="relative h-full w-[40%] overflow-hidden">
        <Image source={concert.image} resizeMode="cover" className="h-full w-full" />
        <ChamferOverlay corner="br" color={colors.surface} />
      </View>
    );
  }

  return (
    <View className="relative h-full w-[40%] items-center justify-center overflow-hidden bg-stage">
      <View className="absolute -left-8 -top-8 h-32 w-32 border border-canvas/10" />
      <View className="absolute -bottom-6 -right-6 h-24 w-24 border border-accent/30" />
      <Ionicons name="mic-outline" size={40} color={colors.canvas} />
      <ChamferOverlay corner="br" color={colors.surface} />
    </View>
  );
}
