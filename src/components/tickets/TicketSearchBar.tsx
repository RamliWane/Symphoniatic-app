import { Ionicons } from '@expo/vector-icons';
import type { ComponentRef, Ref } from 'react';
import { Pressable, TextInput, View } from 'react-native';

import { colors } from '@/constants/colors';

export type TicketSearchInputRef = ComponentRef<typeof TextInput>;

interface TicketSearchBarProps {
  value: string;
  onChangeText: (value: string) => void;
  onPressFilter: () => void;
  inputRef?: Ref<TicketSearchInputRef>;
}

export function TicketSearchBar({
  value,
  onChangeText,
  onPressFilter,
  inputRef,
}: TicketSearchBarProps) {
  return (
    <View className="mx-5 mt-5 min-h-14 flex-row items-center border border-ink bg-surface pl-4 pr-2">
      <Ionicons name="search-outline" size={20} color={colors.inkTertiary} />

      <TextInput
        ref={inputRef}
        value={value}
        onChangeText={onChangeText}
        placeholder="Cari konser, artis, atau lokasi"
        placeholderTextColor={colors.inkTertiary}
        returnKeyType="search"
        autoCorrect={false}
        className="ml-2.5 flex-1 py-2 font-sans text-[14px] text-ink"
      />

      <View className="h-6 w-px bg-hairline" />

      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Buka filter pencarian"
        onPress={onPressFilter}
        className="ml-1.5 h-11 w-11 items-center justify-center active:bg-surface-muted">
        <Ionicons name="options-outline" size={20} color={colors.ink} />
      </Pressable>
    </View>
  );
}
