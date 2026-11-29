import { Ionicons } from '@expo/vector-icons';
import { Text, View } from 'react-native';

import { colors } from '@/constants/colors';
import type { ConcertHighlight } from '@/types/concert';

interface ConcertHighlightsProps {
  highlights: ConcertHighlight[];
}

export function ConcertHighlights({ highlights }: ConcertHighlightsProps) {
  return (
    <View className="mt-8">
      <Text className="font-display text-[24px] leading-[28px] tracking-[-0.03em] text-ink">
        Highlight Acara
      </Text>

      <View className="mt-4 flex-row gap-px border border-hairline bg-hairline">
        {highlights.map((highlight) => (
          <View key={highlight.id} className="min-h-[124px] flex-1 justify-between bg-surface p-3.5">
            <Ionicons name={highlight.icon} size={24} color={colors.ink} />
            <Text className="mt-3 font-sans-semibold text-[13px] leading-[18px] text-ink">
              {highlight.label}
            </Text>
          </View>
        ))}
      </View>
    </View>
  );
}
