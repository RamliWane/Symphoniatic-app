import { Ionicons } from '@expo/vector-icons';
import { ActivityIndicator, Text, View } from 'react-native';

import { ActionButton } from '@/components/common/ActionButton';
import { colors } from '@/constants/colors';
import type { IoniconsName } from '@/types/genre';

export function LoadingState({ label = 'Memuat...' }: { label?: string }) {
  return (
    <View className="items-center justify-center gap-3 px-5 py-10">
      <ActivityIndicator color={colors.ink} />
      <Text className="font-sans text-[13px] text-ink-secondary">{label}</Text>
    </View>
  );
}

interface ErrorStateProps {
  message: string;
  onRetry?: () => void;
}

export function ErrorState({ message, onRetry }: ErrorStateProps) {
  return (
    <View className="mx-5 my-6 items-center gap-3 border border-dashed border-hairline bg-surface px-5 py-8">
      <Ionicons name="cloud-offline-outline" size={26} color={colors.inkTertiary} />
      <Text className="text-center font-sans text-[13px] leading-5 text-ink-secondary">
        {message}
      </Text>
      {onRetry ? (
        <ActionButton label="Coba Lagi" variant="dark" icon="refresh" onPress={onRetry} />
      ) : null}
    </View>
  );
}

interface EmptyStateProps {
  message: string;
  icon?: IoniconsName;
}

export function EmptyState({ message, icon = 'search-outline' }: EmptyStateProps) {
  return (
    <View className="mx-5 my-6 items-center gap-2 border border-dashed border-hairline bg-surface px-5 py-10">
      <Ionicons name={icon} size={26} color={colors.inkTertiary} />
      <Text className="text-center font-sans text-[13px] text-ink-secondary">{message}</Text>
    </View>
  );
}
