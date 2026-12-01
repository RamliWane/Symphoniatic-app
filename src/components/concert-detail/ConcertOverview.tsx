import { Text, View } from 'react-native';

interface ConcertOverviewProps {
  artist: string;
  tourName: string;
  description: string;
}

export function ConcertOverview({ artist, tourName, description }: ConcertOverviewProps) {
  return (
    <View className="mt-5">
      <View className="flex-row items-center gap-2.5">
        <View className="h-[2px] w-7 bg-ink" />
        <Text className="font-sans-bold text-[12px] tracking-[0.14em] text-ink-secondary">
          KONSER
        </Text>
      </View>

      <Text className="mt-3 font-display text-[36px] leading-[40px] tracking-[-0.04em] text-ink">
        {artist}
      </Text>

      <Text className="mt-1 font-display-bold text-[24px] leading-[28px] tracking-[-0.03em] text-ink-secondary">
        {tourName}
      </Text>

      {description ? (
        <Text className="mt-3 font-sans text-[16px] leading-[26px] text-ink-secondary">
          {description}
        </Text>
      ) : null}

      <View className="mt-4 h-px bg-hairline" />
    </View>
  );
}
