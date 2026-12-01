import { useRouter } from 'expo-router';
import { ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AppHeader } from '@/components/common/AppHeader';
import { EmptyState, ErrorState, LoadingState } from '@/components/common/AsyncState';
import { SectionHeading } from '@/components/common/SectionHeading';
import { EducationBanner } from '@/components/home/EducationBanner';
import { GenreSection } from '@/components/home/GenreSection';
import { HomeCTA } from '@/components/home/HomeCTA';
import { HomeHero } from '@/components/home/HomeHero';
import { HomeSearchBar } from '@/components/home/HomeSearchBar';
import { TrendingConcerts } from '@/components/home/TrendingConcerts';
import { useEvents } from '@/hooks/useEvents';

export default function HomeScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { status, concerts, error, retry } = useEvents();

  return (
    <View className="flex-1 bg-canvas">
      <View className="bg-canvas" style={{ paddingTop: insets.top }}>
        <AppHeader />
      </View>

      <ScrollView
        className="flex-1"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: insets.bottom + 24 }}>
        <HomeHero onPressExplore={() => router.push('/tickets')} />

        <HomeSearchBar
          onSubmitSearch={(query) =>
            router.push({ pathname: '/tickets', params: { q: query } })
          }
        />

        <EducationBanner />

        <SectionHeading label="SEDANG RAMAI" title="Yang Lagi Ramai" actionLabel="Lihat Semua" />

        {status === 'loading' && <LoadingState label="Memuat konser..." />}

        {status === 'error' && (
          <ErrorState
            message={error ?? 'Gagal memuat data konser.'}
            onRetry={retry}
          />
        )}

        {status === 'success' && concerts.length === 0 && (
          <EmptyState message="Belum ada konser yang tersedia." />
        )}

        {status === 'success' && concerts.length > 0 && (
          <TrendingConcerts
            concerts={concerts.slice(0, 3)}
            onPressConcert={(concert) =>
              router.push({ pathname: '/concert/[id]', params: { id: concert.id } })
            }
          />
        )}

        <GenreSection />

        <HomeCTA onPress={() => router.push('/tickets')} />
      </ScrollView>
    </View>
  );
}
