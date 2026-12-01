import { Pressable, Text, View } from 'react-native';

import type { ConcertTab } from '@/types/concert';

const TABS: { id: ConcertTab; label: string }[] = [
  { id: 'about', label: 'Tentang' },
  { id: 'location', label: 'Lokasi' },
  { id: 'category', label: 'Kategori' },
  { id: 'rundown', label: 'Rundown' },
];

interface ConcertDetailTabsProps {
  activeTab: ConcertTab;
  onChange: (tab: ConcertTab) => void;
}

export function ConcertDetailTabs({ activeTab, onChange }: ConcertDetailTabsProps) {
  return (
    <View className="mx-5 mt-8 flex-row gap-px border border-hairline bg-hairline">
      {TABS.map((tab) => {
        const isActive = tab.id === activeTab;

        return (
          <Pressable
            key={tab.id}
            accessibilityRole="tab"
            accessibilityState={{ selected: isActive }}
            onPress={() => onChange(tab.id)}
            className={`h-[56px] flex-1 items-center justify-center active:opacity-80 ${
              isActive ? 'bg-accent' : 'bg-surface'
            }`}>
            <Text
              className={`text-[13px] ${
                isActive
                  ? 'font-sans-semibold text-ink'
                  : 'font-sans text-ink-secondary'
              }`}>
              {tab.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}
