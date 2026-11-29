import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Image, Pressable, Text, View } from 'react-native';

import { ChamferOverlay } from '@/components/common/ChamferOverlay';
import { colors } from '@/constants/colors';
import { EDUCATION_BANNER_IMAGE } from '@/constants/images';

export function EducationBanner() {
  const router = useRouter();

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel="Buka panduan konser"
      onPress={() => router.push('/education')}
      className="mx-5 mb-8 flex-row overflow-hidden border border-hairline bg-surface active:bg-surface-muted">
      <View className="flex-1 p-4">
        <View className="self-start bg-accent px-2.5 py-1">
          <Text className="font-sans-bold text-[10px] tracking-[0.08em] text-ink">
            PANDUAN KONSER
          </Text>
        </View>

        <Text className="mt-2.5 font-sans-semibold text-[16px] leading-[21px] text-ink" numberOfLines={2}>
          Etika &amp; Dress Code di Konser Klasik
        </Text>

        <View className="mt-3 flex-row items-center gap-1.5">
          <Text className="font-sans-semibold text-[12px] text-ink">Pelajari Selengkapnya</Text>
          <Ionicons name="arrow-forward" size={13} color={colors.ink} />
        </View>
      </View>

      <BannerArtwork />
    </Pressable>
  );
}

function BannerArtwork() {
  if (EDUCATION_BANNER_IMAGE) {
    return (
      <View className="relative h-full w-28 overflow-hidden">
        <Image source={EDUCATION_BANNER_IMAGE} resizeMode="cover" className="h-full w-full" />
        <ChamferOverlay corner="br" color={colors.canvas} />
      </View>
    );
  }

  return (
    <View className="relative w-24 items-center justify-center border-l border-hairline bg-surface-muted">
      <View className="absolute right-3 top-3 h-10 w-10 border border-ink/15" />
      <Ionicons name="book-outline" size={30} color={colors.ink} />
      <ChamferOverlay corner="br" color={colors.canvas} />
    </View>
  );
}
