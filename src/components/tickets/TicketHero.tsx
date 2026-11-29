import { Text, View } from 'react-native';

export function TicketHero() {
  return (
    <View className="relative overflow-hidden px-5 pb-2 pt-3">
      <View className="absolute right-5 top-4 h-24 w-24 border border-hairline" />
      <View className="absolute right-2 top-6 h-9 w-9 bg-accent" />

      <View className="flex-row items-center gap-2.5">
        <View className="h-[2px] w-7 bg-ink" />
        <Text className="font-sans-bold text-[12px] tracking-[0.14em] text-ink-secondary">
          PILIH TIKET
        </Text>
      </View>

      <Text className="mt-4 max-w-[86%] font-display text-[36px] leading-[38px] tracking-[-0.04em] text-ink">
        Temukan Konser{'\n'}
        <Text className="bg-accent text-ink">Impianmu</Text>
      </Text>

      <Text className="mt-3 max-w-[82%] font-sans text-[16px] leading-6 text-ink-secondary">
        Dapatkan tiket konser favoritmu dengan mudah dan aman.
      </Text>
    </View>
  );
}
