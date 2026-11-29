import { Ionicons } from '@expo/vector-icons';
import { Pressable, Text, View } from 'react-native';

import { colors } from '@/constants/colors';

interface TicketSectionHeadingProps {
  title: string;
  label?: string;
  actionLabel?: string;
  onActionPress?: () => void;
}

export function TicketSectionHeading({
  title,
  label,
  actionLabel,
  onActionPress,
}: TicketSectionHeadingProps) {
  return (
    <View className="px-5">
      {label && (
        <Text className="font-sans-bold text-[12px] tracking-[0.14em] text-ink-secondary">
          • {label}
        </Text>
      )}

      <View className={`${label ? 'mt-2' : ''} flex-row items-end justify-between gap-4`}>
        <Text className="flex-1 font-display text-[24px] leading-[28px] tracking-[-0.03em] text-ink">
          {title}
        </Text>

        {actionLabel && (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={actionLabel}
            onPress={onActionPress}
            className="min-h-11 flex-row items-center gap-1 active:opacity-70">
            <Text className="font-sans-semibold text-[13px] text-ink">{actionLabel}</Text>
            <Ionicons name="arrow-forward" size={14} color={colors.ink} />
          </Pressable>
        )}
      </View>
    </View>
  );
}
