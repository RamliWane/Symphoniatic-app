import { View } from 'react-native';

import { ProfileMenuItem } from '@/components/profile/ProfileMenuItem';
import type { ProfileMenuItemData } from '@/types/profile';

interface ProfileMenuCardProps {
  items: ProfileMenuItemData[];
  onPressItem: (item: ProfileMenuItemData) => void;
}

export function ProfileMenuCard({ items, onPressItem }: ProfileMenuCardProps) {
  return (
    <View className="mx-5 mt-4 border border-hairline bg-surface">
      {items.map((item, index) => (
        <View key={item.id}>
          {index > 0 && <View className="ml-[68px] mr-4 h-px bg-hairline" />}
          <ProfileMenuItem item={item} onPress={() => onPressItem(item)} />
        </View>
      ))}
    </View>
  );
}
