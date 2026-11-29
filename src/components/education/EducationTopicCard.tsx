import { Ionicons } from '@expo/vector-icons';
import { Pressable, Text, View } from 'react-native';

import { colors } from '@/constants/colors';
import type { EducationTopic } from '@/types/education';

interface EducationTopicCardProps {
  topic: EducationTopic;
  onPress: () => void;
}

export function EducationTopicCard({ topic, onPress }: EducationTopicCardProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={topic.title.replace(/\n/g, ' ')}
      onPress={onPress}
      className="min-h-[216px] flex-1 flex-col justify-between bg-surface p-4 active:bg-surface-muted">
      <View>
        <View className="h-10 w-10 items-center justify-center border border-hairline bg-surface-muted">
          <Ionicons name={topic.icon} size={22} color={colors.ink} />
        </View>

        <Text className="mt-4 font-sans-semibold text-[17px] leading-[22px] text-ink">
          {topic.title}
        </Text>
        <Text className="mt-2 font-sans text-[13px] leading-[19px] text-ink-secondary">
          {topic.description}
        </Text>
      </View>

      <View className="mt-3 flex-row justify-end">
        <View className="h-11 w-11 items-center justify-center border border-ink bg-stage">
          <Ionicons name="arrow-forward" size={16} color={colors.canvas} />
        </View>
      </View>
    </Pressable>
  );
}
