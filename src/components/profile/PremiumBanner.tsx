import { Ionicons } from '@expo/vector-icons';
import { Text, View } from 'react-native';

import { ActionButton } from '@/components/common/ActionButton';
import { colors } from '@/constants/colors';

interface PremiumBannerProps {
  onPressUpgrade: () => void;
}

export function PremiumBanner({ onPressUpgrade }: PremiumBannerProps) {
  return (
    <View className="relative mx-5 mt-5 overflow-hidden border border-ink bg-accent">
      <BannerDecor />

      <View className="p-5">
        <View className="flex-row items-center gap-1.5">
          <Ionicons name="sparkles" size={15} color={colors.ink} />
          <Text className="font-sans-semibold text-[13px] text-ink">Member Premium</Text>
        </View>

        <Text className="mt-3 max-w-[78%] font-display text-[24px] leading-[28px] tracking-[-0.03em] text-ink">
          Nikmati lebih banyak pengalaman konser!
        </Text>

        <Text className="mt-2 max-w-[80%] font-sans text-[13px] leading-[19px] text-ink">
          Akses eksklusif, penawaran spesial, dan banyak keuntungan lainnya.
        </Text>

        <View className="mt-5 self-start">
          <ActionButton
            label="Upgrade Sekarang"
            variant="dark"
            icon="arrow-forward"
            onPress={onPressUpgrade}
          />
        </View>
      </View>
    </View>
  );
}

function BannerDecor() {
  return (
    <>
      <View
        pointerEvents="none"
        className="absolute -right-16 -top-16 h-56 w-56 border border-ink/10"
      />
      <View
        pointerEvents="none"
        className="absolute -bottom-10 right-6 h-32 w-32 border border-ink/10"
      />
      <View
        pointerEvents="none"
        className="absolute -bottom-4 -right-3"
        style={{ transform: [{ rotate: '-12deg' }] }}>
        <Ionicons name="ticket" size={120} color="rgba(20,20,19,0.12)" />
      </View>
    </>
  );
}
