import { Ionicons } from '@expo/vector-icons';
import { Pressable, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { colors } from '@/constants/colors';
import { tabularNums } from '@/constants/typography';
import { formatIDR } from '@/utils/format';

interface StickyPurchaseBarProps {
  priceFrom: number;
  isClosed?: boolean;
  onBuy: () => void;
}

export function StickyPurchaseBar({ priceFrom, isClosed, onBuy }: StickyPurchaseBarProps) {
  const insets = useSafeAreaInsets();

  return (
    <View
      className="border-t border-hairline bg-canvas px-4 pt-3"
      style={{ paddingBottom: Math.max(insets.bottom, 12) }}>
      <View className="flex-row items-center justify-between gap-3">
        <View className="flex-1 flex-row items-center gap-2.5">
          <Ionicons name="ticket-outline" size={24} color={colors.ink} />
          <View>
            <Text className="font-sans-bold text-[10px] tracking-[0.12em] text-ink-secondary">
              MULAI DARI
            </Text>
            <Text style={tabularNums} className="font-display text-[20px] tracking-[-0.03em] text-ink">
              {formatIDR(priceFrom)}
            </Text>
          </View>
        </View>

        {isClosed ? (
          <View className="h-12 items-center justify-center border border-hairline bg-surface-muted px-4">
            <Text className="font-sans-semibold text-[14px] text-ink-tertiary">Tiket Ditutup</Text>
          </View>
        ) : (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Beli tiket"
            onPress={onBuy}
            className="h-12 flex-row items-center gap-1.5 bg-accent px-4 active:bg-accent-hover">
            <Text className="font-sans-semibold text-[14px] text-ink">Beli Tiket</Text>
            <Ionicons name="arrow-forward" size={16} color={colors.ink} />
          </Pressable>
        )}
      </View>
    </View>
  );
}
