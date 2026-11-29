import { Ionicons } from '@expo/vector-icons';
import { Pressable, Text, View } from 'react-native';

import { colors } from '@/constants/colors';

interface ProfileHeaderProps {
  hasUnreadNotifications?: boolean;
  onPressNotifications?: () => void;
}

export function ProfileHeader({
  hasUnreadNotifications = true,
  onPressNotifications,
}: ProfileHeaderProps) {
  return (
    <View className="flex-row items-center justify-between px-5 pb-3 pt-2">
      <Text
        accessibilityRole="header"
        className="text-[23px] font-display tracking-[-0.04em] text-ink">
        SymphoniaTic.
      </Text>

      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Notifikasi"
        onPress={onPressNotifications}
        className="h-11 w-11 items-center justify-center border border-hairline bg-surface active:bg-surface-muted">
        <Ionicons name="notifications-outline" size={20} color={colors.ink} />
        {hasUnreadNotifications && (
          <View className="absolute right-2 top-2 h-2 w-2 bg-accent" />
        )}
      </Pressable>
    </View>
  );
}
