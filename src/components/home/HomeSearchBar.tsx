import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import { Pressable, TextInput, View } from 'react-native';

import { colors } from '@/constants/colors';

interface HomeSearchBarProps {
  onSubmitSearch?: (query: string) => void;
}

export function HomeSearchBar({ onSubmitSearch }: HomeSearchBarProps) {
  const [query, setQuery] = useState('');

  const submit = () => onSubmitSearch?.(query.trim());

  return (
    <View className="mx-5 mb-7 mt-5 min-h-14 flex-row items-center gap-3 border border-ink bg-surface px-4">
      <Ionicons name="search-outline" size={19} color={colors.inkTertiary} />

      <TextInput
        value={query}
        onChangeText={setQuery}
        placeholder="Cari konser, artis, atau lokasi..."
        placeholderTextColor={colors.inkTertiary}
        returnKeyType="search"
        onSubmitEditing={submit}
        className="flex-1 py-2 font-sans text-[15px] text-ink"
      />

      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Cari"
        onPress={submit}
        className="h-11 w-11 items-center justify-center bg-stage active:bg-stage-hover">
        <Ionicons name="arrow-forward" size={17} color={colors.canvas} />
      </Pressable>
    </View>
  );
}
