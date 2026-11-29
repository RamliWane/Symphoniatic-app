import { Ionicons } from '@expo/vector-icons';
import { Image, Pressable, Text, View } from 'react-native';

import { ChamferOverlay } from '@/components/common/ChamferOverlay';
import { colors } from '@/constants/colors';
import { EDUCATION_FEATURED_IMAGE } from '@/constants/images';
import type { EducationArticle } from '@/types/education';

interface FeaturedEducationCardProps {
  article: EducationArticle;
  onPress: () => void;
}

export function FeaturedEducationCard({ article, onPress }: FeaturedEducationCardProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`Baca artikel ${article.title.replace(/\n/g, ' ')}`}
      onPress={onPress}
      className="relative mx-5 mt-4 min-h-[310px] overflow-hidden border border-hairline bg-surface active:bg-surface-muted">
      <FeaturedArtwork />

      <View className="w-[68%] p-5">
        <View className="self-start bg-accent px-3 py-1.5">
          <Text className="font-sans-bold text-[11px] tracking-[0.06em] text-ink">
            {article.badge}
          </Text>
        </View>

        <Text className="mt-3 font-display text-[24px] leading-[28px] tracking-[-0.03em] text-ink">
          {article.title}
        </Text>

        <Text className="mt-2.5 font-sans text-[16px] leading-6 text-ink-secondary">
          {article.description}
        </Text>

        <View className="mt-4 flex-row items-center gap-2">
          <Text className="font-sans-semibold text-[14px] text-ink">Baca Selengkapnya</Text>
          <Ionicons name="arrow-forward" size={16} color={colors.ink} />
        </View>
      </View>
    </Pressable>
  );
}

function FeaturedArtwork() {
  if (EDUCATION_FEATURED_IMAGE) {
    return (
      <View className="absolute bottom-0 right-0 top-0 w-[32%] overflow-hidden">
        <Image source={EDUCATION_FEATURED_IMAGE} resizeMode="cover" className="h-full w-full" />
        <ChamferOverlay corner="br" color={colors.canvas} />
      </View>
    );
  }

  return (
    <View className="absolute bottom-0 right-0 top-0 w-[32%] items-center justify-center overflow-hidden bg-stage">
      <View className="absolute -right-8 -top-8 h-32 w-32 border border-canvas/10" />
      <View className="absolute -bottom-6 -left-4 h-20 w-20 border border-accent/30" />
      <Ionicons name="musical-notes-outline" size={36} color={colors.canvas} />
      <ChamferOverlay corner="br" color={colors.canvas} />
    </View>
  );
}
