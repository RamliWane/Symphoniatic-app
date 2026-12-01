import { Ionicons } from '@expo/vector-icons';
import { Pressable, Text, View } from 'react-native';

import { colors } from '@/constants/colors';
import { tabularNums } from '@/constants/typography';
import { formatIDR } from '@/utils/format';

interface ConcertPriceSectionProps {
  priceFrom: number;
  isClosed?: boolean;
  onBuy: () => void;
}

export function ConcertPriceSection({ priceFrom, isClosed, onBuy }: ConcertPriceSectionProps) {
  return (
    <View className="mt-5 flex-row items-center justify-between gap-3 border-t border-hairline pt-5">
      <View className="flex-1">
        <Text className="font-sans-bold text-[10px] tracking-[0.12em] text-ink-secondary">
          MULAI DARI
        </Text>
        <Text style={tabularNums} className="mt-1 font-display text-[28px] tracking-[-0.04em] text-ink">
          {formatIDR(priceFrom)}
        </Text>
      </View>

      {isClosed ? (
        <View className="h-[52px] items-center justify-center border border-hairline bg-surface-muted px-5">
          <Text className="font-sans-semibold text-[15px] text-ink-tertiary">Tiket Ditutup</Text>
        </View>
      ) : (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Beli tiket"
          onPress={onBuy}
          className="h-[52px] flex-row items-center gap-2 bg-accent px-5 active:bg-accent-hover">
          <Text className="font-sans-semibold text-[15px] text-ink">Beli Tiket</Text>
          <Ionicons name="arrow-forward" size={18} color={colors.ink} />
        </Pressable>
      )}
    </View>
  );
}
