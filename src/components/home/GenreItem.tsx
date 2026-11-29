import { Ionicons } from '@expo/vector-icons';
import { Pressable, Text } from 'react-native';

import { colors } from '@/constants/colors';
import type { Genre } from '@/types/genre';

interface GenreItemProps {
  genre: Genre;
  isActive: boolean;
  onPress: (genre: Genre) => void;
}

export function GenreItem({ genre, isActive, onPress }: GenreItemProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected: isActive }}
      onPress={() => onPress(genre)}
      className={`min-h-11 flex-row items-center gap-2 border px-4 py-2.5 active:opacity-80 ${
        isActive ? 'border-ink bg-accent' : 'border-hairline bg-surface'
      }`}>
      <Ionicons name={genre.icon} size={16} color={colors.ink} />
      <Text
        className={`font-sans-semibold text-[13px] ${
          isActive ? 'text-ink' : 'text-ink-secondary'
        }`}
        numberOfLines={1}>
        {genre.label}
      </Text>
    </Pressable>
  );
}
