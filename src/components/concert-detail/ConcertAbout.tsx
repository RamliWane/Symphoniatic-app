import { Ionicons } from '@expo/vector-icons';
import { Pressable, Text, View } from 'react-native';

import { colors } from '@/constants/colors';

interface ConcertAboutProps {
  description: string;
  expanded: boolean;
  onToggle: () => void;
}

export function ConcertAbout({ description, expanded, onToggle }: ConcertAboutProps) {
  if (!description.trim()) {
    return (
      <View className="mt-8">
        <Text className="font-display text-[24px] leading-[28px] tracking-[-0.03em] text-ink">
          Tentang Konser
        </Text>
        <Text className="mt-3 font-sans text-[16px] leading-[26px] text-ink-secondary">
          Deskripsi konser belum tersedia.
        </Text>
      </View>
    );
  }

  return (
    <View className="mt-8">
      <Text className="font-display text-[24px] leading-[28px] tracking-[-0.03em] text-ink">
        Tentang Konser
      </Text>

      <Text
        numberOfLines={expanded ? undefined : 4}
        className="mt-3 font-sans text-[16px] leading-[26px] text-ink-secondary">
        {description}
      </Text>

      <Pressable
        accessibilityRole="button"
        onPress={onToggle}
        className="mt-4 min-h-11 flex-row items-center gap-2.5 self-start active:opacity-70">
        <Text className="font-sans-semibold text-[14px] text-ink">
          {expanded ? 'Tampilkan Lebih Sedikit' : 'Baca Selengkapnya'}
        </Text>
        <View className="h-8 w-8 items-center justify-center border border-ink">
          <Ionicons
            name={expanded ? 'chevron-up' : 'chevron-down'}
            size={15}
            color={colors.ink}
          />
        </View>
      </Pressable>
    </View>
  );
}
