import { Ionicons } from '@expo/vector-icons';
import { Text, View } from 'react-native';

import { ActionButton } from '@/components/common/ActionButton';
import { colors } from '@/constants/colors';

interface TicketExploreCTAProps {
  onPress: () => void;
}

export function TicketExploreCTA({ onPress }: TicketExploreCTAProps) {
  return (
    <View className="relative mx-5 mb-2 mt-8 overflow-hidden border border-ink bg-stage p-5">
      <View className="absolute -right-12 -top-12 h-40 w-40 border border-canvas/10" />
      <View className="absolute -bottom-10 right-8 h-28 w-28 border border-canvas/10" />

      <View className="flex-col items-start gap-4">
        <View className="flex-row items-center gap-3">
          <Ionicons name="ticket-outline" size={34} color={colors.canvas} />

          <View className="flex-1">
            <Text className="font-display text-[20px] leading-[24px] tracking-[-0.03em] text-canvas">
              Belum punya tiket?
            </Text>
            <Text className="mt-1 font-sans text-[13px] leading-[18px] text-canvas/70">
              Jelajahi semua konser yang tersedia
            </Text>
          </View>
        </View>

        <ActionButton
          label="Jelajahi Sekarang"
          variant="accent"
          icon="arrow-forward"
          onPress={onPress}
        />
      </View>
    </View>
  );
}
