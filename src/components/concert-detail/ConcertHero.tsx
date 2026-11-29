import { Ionicons } from '@expo/vector-icons';
import { Image, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ChamferOverlay } from '@/components/common/ChamferOverlay';
import { ConcertHeroControls } from '@/components/concert-detail/ConcertHeroControls';
import { colors } from '@/constants/colors';
import { CONCERT_DETAIL_HERO_IMAGE } from '@/constants/images';
import type { ConcertDetail } from '@/types/concert';

const HERO_SLIDES = [0, 1, 2, 3];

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
  const imageSource = concert.image ?? CONCERT_DETAIL_HERO_IMAGE;

  return (
    <View
      className="relative w-full overflow-hidden bg-stage"
      style={{ aspectRatio: 4 / 5 }}>
      {imageSource ? (
        <>
          <Image source={imageSource} resizeMode="cover" className="h-full w-full" />
          <View className="absolute inset-0 bg-stage/30" />
        </>
      ) : (
        <HeroArtwork />
      )}

      <View className="absolute inset-x-0 top-0 px-5" style={{ paddingTop: insets.top + 12 }}>
        <ConcertHeroControls
          isFavorite={isFavorite}
          onBack={onBack}
          onShare={onShare}
          onToggleFavorite={onToggleFavorite}
        />

        {concert.badge && (
          <View className="mt-4 flex-row items-center gap-1.5 self-start bg-accent px-3 py-1.5">
            <Ionicons name="flame" size={13} color={colors.ink} />
            <Text className="font-sans-bold text-[11px] tracking-[0.08em] text-ink">
              {concert.badge}
            </Text>
          </View>
        )}
      </View>

      <View className="absolute bottom-5 left-5 right-5 flex-row items-end justify-between">
        <View>
          <Text className="font-mono text-[10px] tracking-[0.16em] text-canvas/70">
            LIVE / 2026
          </Text>
          <Text numberOfLines={1} className="mt-1 font-sans-semibold text-[12px] text-canvas">
            {concert.category}
          </Text>
        </View>

        <View className="flex-row items-center gap-1.5">
          {HERO_SLIDES.map((slide) => (
            <View
              key={slide}
              className={`h-[3px] ${slide === 0 ? 'w-6 bg-accent' : 'w-2 bg-canvas/40'}`}
            />
          ))}
        </View>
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
