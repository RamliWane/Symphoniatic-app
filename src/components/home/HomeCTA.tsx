import { Text, View } from 'react-native';

import { ActionButton } from '@/components/common/ActionButton';

interface HomeCTAProps {
  onPress?: () => void;
}

export function HomeCTA({ onPress }: HomeCTAProps) {
  return (
    <View className="relative mx-5 mb-4 overflow-hidden border border-ink bg-stage p-5">
      <View className="absolute -right-10 -top-12 h-40 w-40 border border-canvas/10" />
      <View className="absolute -bottom-16 right-12 h-32 w-32 border border-canvas/10" />

      <Text className="font-display text-[24px] leading-[28px] tracking-[-0.03em] text-canvas">
        Sudah siap menikmati pertunjukan?
      </Text>
      <Text className="mt-2 max-w-[90%] font-sans text-[13px] leading-[19px] text-canvas/70">
        Jelajahi konser berikutnya dan rasakan pengalaman musik secara langsung.
      </Text>

      <View className="mt-5 self-start">
        <ActionButton
          label="Jelajahi Konser"
          variant="accent"
          icon="arrow-forward"
          onPress={onPress}
        />
      </View>
    </View>
  );
}
