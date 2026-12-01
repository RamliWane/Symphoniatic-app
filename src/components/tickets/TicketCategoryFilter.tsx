import { Pressable, ScrollView, Text } from 'react-native';

export const ALL_CATEGORY_ID = 'semua';

const ALL_CATEGORY_LABEL = 'Semua';

interface TicketCategoryFilterProps {
  categories: string[];
  activeCategory: string;
  onChange: (category: string) => void;
}

export function TicketCategoryFilter({
  categories,
  activeCategory,
  onChange,
}: TicketCategoryFilterProps) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      className="mt-4"
      contentContainerStyle={{ paddingHorizontal: 20, gap: 8 }}>
      {categories.map((category) => {
        const isActive = category === activeCategory;
        const label = category === ALL_CATEGORY_ID ? ALL_CATEGORY_LABEL : category;

        return (
          <Pressable
            key={category}
            accessibilityRole="button"
            accessibilityState={{ selected: isActive }}
            accessibilityLabel={`Filter ${label}`}
            onPress={() => onChange(category)}
            className={`h-11 items-center justify-center border px-4 active:opacity-80 ${
              isActive ? 'border-ink bg-accent' : 'border-hairline bg-surface'
            }`}>
            <Text
              className={`font-sans-semibold text-[13px] ${
                isActive ? 'text-ink' : 'text-ink-secondary'
              }`}>
              {label}
            </Text>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}
