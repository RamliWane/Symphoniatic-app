import { Text, View } from 'react-native';

export function ProfileSectionHeading() {
  return (
    <View className="px-5 pt-8">
      <Text className="font-sans-bold text-[12px] tracking-[0.14em] text-ink-secondary">
        • AKUN SAYA
      </Text>

      <Text className="mt-2 font-display text-[32px] leading-[36px] tracking-[-0.04em] text-ink">
        Menu Akun
      </Text>
    </View>
  );
}
