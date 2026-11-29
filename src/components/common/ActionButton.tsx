import { Ionicons } from '@expo/vector-icons';
import { Pressable, Text, type StyleProp, type ViewStyle } from 'react-native';

import { colors } from '@/constants/colors';
import type { IoniconsName } from '@/types/genre';

export type ActionButtonVariant = 'dark' | 'accent' | 'outline' | 'ghost';

interface ActionButtonProps {
  label: string;
  onPress?: () => void;
  variant?: ActionButtonVariant;
  icon?: IoniconsName;
  className?: string;
  textClassName?: string;
  style?: StyleProp<ViewStyle>;
  accessibilityLabel?: string;
}

const VARIANT_CLASSES: Record<ActionButtonVariant, string> = {
  dark: 'bg-stage hover:bg-stage-hover active:bg-stage-hover',
  accent: 'bg-accent hover:bg-accent-hover active:bg-accent-hover',
  outline: 'border border-ink bg-transparent hover:bg-surface-muted active:bg-surface-muted',
  ghost: 'bg-transparent hover:bg-surface-muted active:bg-surface-muted',
};

const TEXT_CLASSES: Record<ActionButtonVariant, string> = {
  dark: 'text-canvas',
  accent: 'text-ink',
  outline: 'text-ink',
  ghost: 'text-ink-secondary',
};

const ICON_COLORS: Record<ActionButtonVariant, string> = {
  dark: colors.canvas,
  accent: colors.ink,
  outline: colors.ink,
  ghost: colors.inkSecondary,
};

export function ActionButton({
  label,
  onPress,
  variant = 'dark',
  icon,
  className,
  textClassName,
  style,
  accessibilityLabel,
}: ActionButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? label}
      onPress={onPress}
      style={style}
      className={`min-h-11 flex-row items-center justify-center gap-2 px-5 py-2.5 ${VARIANT_CLASSES[variant]} ${className ?? ''}`}>
      <Text className={`font-sans-semibold text-[14px] ${TEXT_CLASSES[variant]} ${textClassName ?? ''}`}>
        {label}
      </Text>
      {icon && <Ionicons name={icon} size={16} color={ICON_COLORS[variant]} />}
    </Pressable>
  );
}
