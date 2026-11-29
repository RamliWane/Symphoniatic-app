import { Ionicons } from '@expo/vector-icons';
import { Pressable, Text } from 'react-native';

import { colors } from '@/constants/colors';

interface LogoutButtonProps {
  onPress: () => void;
}

export function LogoutButton({ onPress }: LogoutButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel="Keluar Akun"
      onPress={onPress}
      className="mx-5 mb-2 mt-5 min-h-14 flex-row items-center justify-center gap-2.5 border border-ink bg-transparent active:bg-surface-muted">
      <Ionicons name="log-out-outline" size={20} color={colors.ink} />
      <Text className="font-sans-semibold text-[15px] text-ink">Keluar Akun</Text>
    </Pressable>
  );
}
