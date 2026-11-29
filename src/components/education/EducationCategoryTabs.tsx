import { Ionicons } from '@expo/vector-icons';
import { Pressable, Text, View } from 'react-native';

import { colors } from '@/constants/colors';
import type { EducationCategory, EducationCategoryId } from '@/types/education';

interface EducationCategoryTabsProps {
  categories: EducationCategory[];
  activeCategory: EducationCategoryId;
  onChange: (category: EducationCategoryId) => void;
}

export function EducationCategoryTabs({
  categories,
  activeCategory,
  onChange,
}: EducationCategoryTabsProps) {
  return (
    <View className="mx-5 mt-4 flex-row gap-px border border-hairline bg-hairline">
      {categories.map((category) => {
        const isActive = category.id === activeCategory;

        return (
          <Pressable
            key={category.id}
            accessibilityRole="tab"
            accessibilityState={{ selected: isActive }}
            onPress={() => onChange(category.id)}
            className={`flex-1 items-center justify-center gap-1.5 px-1 py-2.5 active:opacity-80 ${
              isActive ? 'bg-accent' : 'bg-surface'
            }`}>
            <Ionicons name={category.icon} size={18} color={colors.ink} />
            <Text
              numberOfLines={2}
              className={`min-h-[32px] text-center font-sans-semibold text-[12px] leading-4 ${
                isActive ? 'text-ink' : 'text-ink-secondary'
              }`}>
              {category.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}
