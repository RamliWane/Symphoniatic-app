import { Ionicons } from '@expo/vector-icons';
import { Image, Text, View } from 'react-native';

import { ChamferOverlay } from '@/components/common/ChamferOverlay';
import { colors } from '@/constants/colors';
import { EDUCATION_HERO_IMAGE } from '@/constants/images';

export function EducationHero() {
  return (
    <View className="relative overflow-hidden pb-6 pt-3">
      {EDUCATION_HERO_IMAGE ? (
        <View className="absolute bottom-0 right-0 top-0 w-[30%] overflow-hidden">
          <Image source={EDUCATION_HERO_IMAGE} resizeMode="cover" className="h-full w-full" />
          <ChamferOverlay corner="br" color={colors.canvas} />
        </View>
      ) : (
        <View className="absolute bottom-0 right-0 top-0 w-[30%] overflow-hidden bg-stage">
          <View className="absolute -right-10 -top-10 h-40 w-40 border border-canvas/10" />
          <View className="absolute bottom-8 left-4 h-20 w-20 border border-accent/30" />
          <View className="h-full w-full items-center justify-center">
            <Ionicons name="musical-notes-outline" size={44} color={colors.canvas} />
          </View>
          <ChamferOverlay corner="br" color={colors.canvas} />
        </View>
      )}

      <View className="w-[70%] px-5">
        <View className="flex-row items-center gap-2.5">
          <View className="h-[2px] w-7 bg-ink" />
          <Text className="font-sans-bold text-[12px] tracking-[0.14em] text-ink-secondary">
            EDUKASI
          </Text>
        </View>

        <Text className="mt-4 font-display text-[30px] leading-[32px] tracking-[-0.04em] text-ink">
          Music Culture{'\n'}&amp; Concert Guide
        </Text>

        <Text className="mt-3 font-sans text-[16px] leading-6 text-ink-secondary">
          Pelajari lebih dalam tentang dunia musik klasik dan pengalaman konser.
        </Text>
      </View>
    </View>
  );
}
