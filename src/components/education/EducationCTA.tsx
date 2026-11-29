import { Text, View } from 'react-native';

import { ActionButton } from '@/components/common/ActionButton';

interface EducationCTAProps {
  onPress: () => void;
}

export function EducationCTA({ onPress }: EducationCTAProps) {
  return (
    <View className="relative mx-5 mb-2 mt-8 overflow-hidden border border-ink bg-stage p-5">
      <View className="absolute -right-16 -top-20 h-64 w-64 border border-canvas/10" />
      <View className="absolute -bottom-24 right-10 h-56 w-56 border border-canvas/10" />

      <View className="flex-col items-start gap-4">
        <View>
          <Text className="font-display text-[21px] leading-[25px] tracking-[-0.03em] text-canvas">
            Siap Menikmati{'\n'}Pertunjukan?
          </Text>
          <Text className="mt-2 font-sans text-[14px] leading-5 text-canvas/70">
            Temukan konser berikutnya sekarang!
          </Text>
        </View>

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
