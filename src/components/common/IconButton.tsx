import { Ionicons } from '@expo/vector-icons';
import { Pressable, View } from 'react-native';

import { colors } from '@/constants/colors';
import type { IoniconsName } from '@/types/genre';

interface IconButtonProps {
  icon: IoniconsName;
  onPress?: () => void;
  showDot?: boolean;
}

export function IconButton({ icon, onPress, showDot = false }: IconButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      className="h-11 w-11 items-center justify-center border border-hairline bg-surface active:bg-surface-muted">
      <Ionicons name={icon} size={19} color={colors.ink} />
      {showDot && <View className="absolute right-2 top-2 h-2 w-2 bg-accent" />}
    </Pressable>
  );
}
