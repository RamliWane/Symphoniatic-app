import { Ionicons } from '@expo/vector-icons';
import { Image, Text, View } from 'react-native';

import { ActionButton } from '@/components/common/ActionButton';
import { colors } from '@/constants/colors';
import { HERO_IMAGE } from '@/constants/images';
import { tabularNums } from '@/constants/typography';

interface HomeHeroProps {
  onPressExplore?: () => void;
}

export function HomeHero({ onPressExplore }: HomeHeroProps) {
  return (
    <View className="relative overflow-hidden bg-stage px-5 pb-8 pt-7">
      {HERO_IMAGE ? (
        <>
          <Image source={HERO_IMAGE} resizeMode="cover" className="absolute inset-0 h-full w-full" />
          <View className="absolute inset-0 bg-stage/75" />
        </>
      ) : (
        <HeroLinework />
      )}

      <View className="flex-row items-center justify-between">
        <Text className="font-sans-bold text-[11px] tracking-[0.18em] text-canvas/60">
          • MUSIK KLASIK
        </Text>
        <Text className="font-mono text-[11px] text-canvas/60">JKT / 2026</Text>
      </View>

      <Text className="mt-10 max-w-[92%] font-display text-[38px] leading-[40px] tracking-[-0.04em] text-canvas">
        Temukan malam yang tak terlupakan.
      </Text>

      <Text className="mt-3 max-w-[88%] font-sans text-[15px] leading-6 text-canvas/70">
        Konser musik klasik, dekat denganmu.
      </Text>

      <View className="mt-6 flex-row items-center gap-4">
        <ActionButton
          label="Jelajahi Tiket"
          variant="accent"
          icon="arrow-forward"
          onPress={onPressExplore}
        />
        <View>
          <Text className="font-sans text-[11px] text-canvas/50">MULAI DARI</Text>
          <Text style={tabularNums} className="font-sans-semibold text-[13px] text-canvas/80">
            Rp450.000
          </Text>
        </View>
      </View>
    </View>
  );
}

function HeroLinework() {
  return (
    <>
      <View className="absolute -right-16 -top-10 h-48 w-48 border border-canvas/10" />
      <View className="absolute -right-2 top-24 h-28 w-28 border border-accent/30" />
      <View className="absolute bottom-10 right-10 h-px w-32 bg-canvas/15" />
      <Ionicons
        name="musical-notes-outline"
        size={44}
        color={colors.canvas}
        style={{ position: 'absolute', right: 32, bottom: 24, opacity: 0.18 }}
      />
    </>
  );
}
