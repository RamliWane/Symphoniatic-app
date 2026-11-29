import { Ionicons } from '@expo/vector-icons';
import { Pressable, View } from 'react-native';

import { colors } from '@/constants/colors';

interface ConcertHeroControlsProps {
  isFavorite: boolean;
  onBack: () => void;
  onShare: () => void;
  onToggleFavorite: () => void;
}

export function ConcertHeroControls({
  isFavorite,
  onBack,
  onShare,
  onToggleFavorite,
}: ConcertHeroControlsProps) {
  return (
    <View className="flex-row items-center justify-between">
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Kembali"
        onPress={onBack}
        className="h-12 w-12 items-center justify-center border border-canvas bg-canvas active:opacity-70">
        <Ionicons name="chevron-back" size={22} color={colors.ink} />
      </Pressable>

      <View className="flex-row items-center gap-2.5">
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Bagikan konser"
          onPress={onShare}
          className="h-12 w-12 items-center justify-center border border-canvas/30 bg-stage/70 active:opacity-70">
          <Ionicons name="share-social-outline" size={20} color={colors.canvas} />
        </Pressable>

        <Pressable
          accessibilityRole="button"
          accessibilityLabel={isFavorite ? 'Hapus dari favorit' : 'Tambahkan ke favorit'}
          onPress={onToggleFavorite}
          className={`h-12 w-12 items-center justify-center border active:opacity-70 ${
            isFavorite ? 'border-accent bg-accent' : 'border-canvas/30 bg-stage/70'
          }`}>
          <Ionicons
            name={isFavorite ? 'heart' : 'heart-outline'}
            size={21}
            color={isFavorite ? colors.ink : colors.canvas}
          />
        </Pressable>
      </View>
    </View>
  );
}
