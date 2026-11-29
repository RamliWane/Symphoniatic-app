import { Ionicons } from '@expo/vector-icons';
import { Pressable, Text, View } from 'react-native';

import { colors } from '@/constants/colors';

interface EducationSectionHeadingProps {
  label: string;
  title: string;
  actionLabel?: string;
  onActionPress?: () => void;
}

export function EducationSectionHeading({
  label,
  title,
  actionLabel,
  onActionPress,
}: EducationSectionHeadingProps) {
  return (
    <View className="mt-8 px-5">
      <Text className="font-sans-bold text-[12px] tracking-[0.14em] text-ink-secondary">
        • {label}
      </Text>

      <View className="mt-2 flex-row items-end justify-between gap-4">
        <Text numberOfLines={2} className="flex-1 font-display text-[24px] leading-[28px] tracking-[-0.03em] text-ink">
          {title}
        </Text>

        {actionLabel && (
          <Pressable
            accessibilityRole="button"
            onPress={onActionPress}
            hitSlop={8}
            className="min-h-11 shrink-0 flex-row items-center gap-1 active:opacity-60">
            <Text className="font-sans-semibold text-[13px] text-ink">{actionLabel}</Text>
            <Ionicons name="arrow-forward" size={14} color={colors.ink} />
          </Pressable>
        )}
      </View>
    </View>
  );
}
