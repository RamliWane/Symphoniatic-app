import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ChamferOverlay } from '@/components/common/ChamferOverlay';
import { ConcertPoster } from '@/components/common/ConcertPoster';
import { ConcertHeroControls } from '@/components/concert-detail/ConcertHeroControls';
import { colors } from '@/constants/colors';
import type { ConcertDetail } from '@/types/concert';

interface ConcertHeroProps {
  concert: ConcertDetail;
  isFavorite: boolean;
  onBack: () => void;
  onShare: () => void;
  onToggleFavorite: () => void;
}

export function ConcertHero({
  concert,
  isFavorite,
  onBack,
  onShare,
  onToggleFavorite,
}: ConcertHeroProps) {
  const insets = useSafeAreaInsets();

  return (
    <View
      className="relative w-full overflow-hidden bg-stage"
      style={{ aspectRatio: 4 / 5 }}>
      <ConcertPoster
        uri={concert.posterUrl}
        style={StyleSheet.absoluteFill}
        overlayColor="rgba(20,20,19,0.30)"
        fallback={<HeroArtwork />}
      />

      <View className="absolute inset-x-0 top-0 px-5" style={{ paddingTop: insets.top + 12 }}>
        <ConcertHeroControls
          isFavorite={isFavorite}
          onBack={onBack}
          onShare={onShare}
          onToggleFavorite={onToggleFavorite}
        />
      </View>

      <View className="absolute bottom-5 left-5 right-5 flex-row items-center justify-between">
        <Text className="font-sans-semibold text-[12px] tracking-[0.06em] text-canvas">
          {concert.category}
        </Text>

        {concert.isClosed ? (
          <View className="bg-accent px-2.5 py-1">
            <Text className="font-sans-bold text-[10px] tracking-[0.08em] text-ink">
              DITUTUP
            </Text>
          </View>
        ) : null}
      </View>

      <ChamferOverlay corner="br" color={colors.canvas} />
    </View>
  );
}

function HeroArtwork() {
  return (
    <View className="h-full w-full items-center justify-center overflow-hidden">
      <View
        pointerEvents="none"
        className="absolute -right-16 -top-12 h-64 w-64 border border-canvas/10"
      />
      <View
        pointerEvents="none"
        className="absolute -bottom-20 -left-10 h-72 w-72 border border-canvas/10"
      />
      <View
        pointerEvents="none"
        className="absolute h-56 w-56 rotate-45 border border-canvas/10"
      />
      <Ionicons name="mic" size={72} color="rgba(244,243,239,0.28)" />
      <View className="absolute bottom-16 right-8 h-20 w-20 border border-accent/30" />
    </View>
  );
}
