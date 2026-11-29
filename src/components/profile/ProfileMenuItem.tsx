import { Ionicons } from '@expo/vector-icons';
import { Pressable, Text, View } from 'react-native';

import { colors } from '@/constants/colors';
import type { ProfileMenuItemData } from '@/types/profile';

interface ProfileMenuItemProps {
  item: ProfileMenuItemData;
  onPress: () => void;
}

export function ProfileMenuItem({ item, onPress }: ProfileMenuItemProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${item.title}. ${item.description}`}
      onPress={onPress}
      className="min-h-[84px] flex-row items-center gap-3 px-4 py-3.5 active:bg-surface-muted">
      <View className="h-11 w-11 items-center justify-center border border-hairline bg-surface-muted">
        <Ionicons name={item.icon} size={21} color={colors.ink} />
      </View>

      <View className="flex-1">
        <Text className="font-sans-semibold text-[16px] text-ink">{item.title}</Text>
        <Text numberOfLines={2} className="mt-0.5 font-sans text-[13px] leading-[18px] text-ink-secondary">
          {item.description}
        </Text>
      </View>

      <Ionicons name="chevron-forward" size={18} color={colors.ink} />
    </Pressable>
  );
}
