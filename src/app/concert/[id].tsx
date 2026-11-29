import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import type { Href } from 'expo-router';
import { Text, View } from 'react-native';

import { ActionButton } from '@/components/common/ActionButton';
import { colors } from '@/constants/colors';
import { getConcertDetail } from '@/data/concert-detail';
import ConcertDetailScreen from '@/screens/ConcertDetailScreen';

export default function ConcertDetailPage() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const concert = getConcertDetail(id);

  if (!concert) {
    return (
      <View className="flex-1 items-center justify-center gap-4 overflow-hidden bg-canvas px-6">
        <View className="absolute -right-16 -top-16 h-64 w-64 border border-hairline" />
        <View className="h-16 w-16 items-center justify-center border border-ink bg-stage">
          <Ionicons name="ticket-outline" size={30} color={colors.canvas} />
        </View>
        <Text className="text-center font-display text-[24px] leading-[28px] tracking-[-0.03em] text-ink">
          Konser tidak ditemukan
        </Text>
        <Text className="max-w-[260px] text-center font-sans text-[15px] leading-6 text-ink-secondary">
          Konser yang kamu cari mungkin sudah tidak tersedia.
        </Text>
        <ActionButton
          label="Kembali ke Beranda"
          variant="dark"
          icon="arrow-back"
          onPress={() => router.replace('/' as Href)}
        />
      </View>
    );
  }

  return <ConcertDetailScreen concert={concert} />;
}
