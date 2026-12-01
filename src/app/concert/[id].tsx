import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import type { Href } from 'expo-router';
import { Pressable, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ActionButton } from '@/components/common/ActionButton';
import { ErrorState, LoadingState } from '@/components/common/AsyncState';
import { colors } from '@/constants/colors';
import { useConcertDetail } from '@/hooks/useConcertDetail';
import ConcertDetailScreen from '@/screens/ConcertDetailScreen';

export default function ConcertDetailPage() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const insets = useSafeAreaInsets();
  const { status, concert, error, retry } = useConcertDetail(id ?? '');

  const handleBack = () => {
    if (router.canGoBack()) {
      router.back();
      return;
    }

    router.replace('/' as Href);
  };

  if (status === 'success' && concert) {
    return <ConcertDetailScreen concert={concert} />;
  }

  return (
    <View className="flex-1 bg-canvas" style={{ paddingTop: insets.top }}>
      <View className="px-5 py-3">
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Kembali"
          onPress={handleBack}
          className="h-12 w-12 items-center justify-center border border-ink bg-canvas active:opacity-70">
          <Ionicons name="chevron-back" size={22} color={colors.ink} />
        </Pressable>
      </View>

      {status === 'loading' && <LoadingState label="Memuat detail konser..." />}

      {status === 'error' && (
        <ErrorState message={error ?? 'Gagal memuat detail konser.'} onRetry={retry} />
      )}

      {status === 'not-found' && <NotFound />}
    </View>
  );
}

function NotFound() {
  return (
    <View className="flex-1 items-center justify-center gap-4 overflow-hidden px-6">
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
