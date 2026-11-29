import { Ionicons } from '@expo/vector-icons';
import { Text, View } from 'react-native';

import { colors } from '@/constants/colors';
import { tabularNums } from '@/constants/typography';
import type { ProfileStat } from '@/types/profile';

interface ProfileStatsProps {
  stats: ProfileStat[];
}

export function ProfileStats({ stats }: ProfileStatsProps) {
  return (
    <View className="mx-5 mt-6 flex-row gap-px border border-hairline bg-hairline">
      {stats.map((stat) => (
        <View key={stat.id} className="flex-1 items-center bg-surface py-6">
          <Ionicons name={stat.icon} size={22} color={colors.ink} />
          <Text style={tabularNums} className="mt-1 font-display text-[24px] tracking-[-0.03em] text-ink">
            {stat.value}
          </Text>
          <Text numberOfLines={1} className="mt-0.5 font-sans text-[12px] text-ink-secondary">
            {stat.label}
          </Text>
        </View>
      ))}
    </View>
  );
}
