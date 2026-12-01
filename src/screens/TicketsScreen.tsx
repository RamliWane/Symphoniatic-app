import { useLocalSearchParams, useRouter } from 'expo-router';
import type { ComponentRef } from 'react';
import { useMemo, useRef, useState } from 'react';
import type { NativeScrollEvent, NativeSyntheticEvent } from 'react-native';
import {
  Alert,
  ScrollView,
  TextInput,
  useWindowDimensions,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AppHeader } from '@/components/common/AppHeader';
import { EmptyState, ErrorState, LoadingState } from '@/components/common/AsyncState';
import { ConcertCarouselIndicator } from '@/components/tickets/ConcertCarouselIndicator';
import { FeaturedConcertCard } from '@/components/tickets/FeaturedConcertCard';
import { RecommendedConcertCard } from '@/components/tickets/RecommendedConcertCard';
import {
  ALL_CATEGORY_ID,
  TicketCategoryFilter,
} from '@/components/tickets/TicketCategoryFilter';
import { TicketExploreCTA } from '@/components/tickets/TicketExploreCTA';
import { TicketHero } from '@/components/tickets/TicketHero';
import { TicketSearchBar } from '@/components/tickets/TicketSearchBar';
import { TicketSectionHeading } from '@/components/tickets/TicketSectionHeading';
import { useEvents } from '@/hooks/useEvents';
import type { Concert } from '@/types/concert';

const FEATURED_CARD_GAP = 12;
const MAX_FEATURED = 3;
const MAX_RECOMMENDATIONS = 2;

export default function TicketsScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const params = useLocalSearchParams<{ q?: string | string[] }>();
  const incomingQuery = Array.isArray(params.q) ? params.q[0] : params.q;
  const { width } = useWindowDimensions();
  const searchInputRef = useRef<ComponentRef<typeof TextInput>>(null);
  const scrollViewRef = useRef<ComponentRef<typeof ScrollView>>(null);
  const { status, concerts, error, retry } = useEvents();

  const [query, setQuery] = useState(incomingQuery ?? '');
  const [activeCategory, setActiveCategory] = useState<string>(ALL_CATEGORY_ID);
  const [activeSlide, setActiveSlide] = useState(0);
  const [syncedQuery, setSyncedQuery] = useState(incomingQuery);

  // Menyesuaikan state saat query dari Beranda berubah (pola resmi React,
  // bukan effect, agar tidak memicu render berantai).
  if (incomingQuery !== syncedQuery) {
    setSyncedQuery(incomingQuery);
    setQuery(incomingQuery ?? '');
    setActiveSlide(0);
  }

  const cardWidth = Math.max(width - 40, 280);

  const categories = useMemo(() => {
    const unique = Array.from(
      new Set(concerts.map((concert) => concert.category).filter(Boolean)),
    );

    return [ALL_CATEGORY_ID, ...unique];
  }, [concerts]);

  const filteredConcerts = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return concerts.filter((concert) => {
      const matchesCategory =
        activeCategory === ALL_CATEGORY_ID || concert.category === activeCategory;
      const searchableValues = [
        concert.title,
        concert.artist,
        concert.subtitle,
        concert.venue,
        concert.address,
      ];
      const matchesQuery =
        !normalizedQuery ||
        searchableValues.some((value) => value?.toLowerCase().includes(normalizedQuery));

      return matchesCategory && matchesQuery;
    });
  }, [activeCategory, concerts, query]);

  const featuredConcerts = filteredConcerts.slice(0, MAX_FEATURED);
  const recommendations = filteredConcerts.slice(
    MAX_FEATURED,
    MAX_FEATURED + MAX_RECOMMENDATIONS,
  );

  const openConcert = (concert: Concert) => {
    router.push({ pathname: '/concert/[id]', params: { id: concert.id } });
  };

  const handleChangeQuery = (value: string) => {
    setQuery(value);
    setActiveSlide(0);
  };

  const handleChangeCategory = (category: string) => {
    setActiveCategory(category);
    setActiveSlide(0);
  };

  const handleScrollEnd = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    if (featuredConcerts.length <= 1) {
      return;
    }

    const nextIndex = Math.round(
      event.nativeEvent.contentOffset.x / (cardWidth + FEATURED_CARD_GAP),
    );
    setActiveSlide(Math.min(Math.max(nextIndex, 0), featuredConcerts.length - 1));
  };

  const resetFilters = () => {
    setQuery('');
    setActiveCategory(ALL_CATEGORY_ID);
    setActiveSlide(0);
    scrollViewRef.current?.scrollTo({ y: 0, animated: true });
  };

  return (
    <View className="flex-1 bg-canvas">
      <View className="bg-canvas" style={{ paddingTop: insets.top }}>
        <AppHeader
          onPressSearch={() => searchInputRef.current?.focus()}
          onPressNotifications={() => Alert.alert('Notifikasi', 'Belum ada notifikasi baru.')}
        />
      </View>

      <ScrollView
        ref={scrollViewRef}
        className="flex-1"
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{ paddingBottom: insets.bottom + 24 }}>
        <TicketHero />

        <TicketSearchBar
          inputRef={searchInputRef}
          value={query}
          onChangeText={handleChangeQuery}
          onPressFilter={() =>
            Alert.alert('Filter', 'Filter lanjutan akan segera tersedia di SymphoniaTic.')
          }
        />

        <TicketCategoryFilter
          categories={categories}
          activeCategory={activeCategory}
          onChange={handleChangeCategory}
        />

        <View className="mt-8">
          <TicketSectionHeading
            label="JADWAL"
            title="Konser Terdekat"
            actionLabel="Lihat Semua"
            onActionPress={() =>
              Alert.alert('Semua Konser', 'Daftar lengkap konser akan segera tersedia.')
            }
          />
        </View>

        {status === 'loading' && <LoadingState label="Memuat konser..." />}

        {status === 'error' && (
          <ErrorState
            message={error ?? 'Gagal memuat data konser.'}
            onRetry={retry}
          />
        )}

        {status === 'success' && featuredConcerts.length > 0 && (
          <>
            <ScrollView
              key={`${activeCategory}-${query}`}
              horizontal
              showsHorizontalScrollIndicator={false}
              decelerationRate="fast"
              snapToInterval={cardWidth + FEATURED_CARD_GAP}
              contentContainerStyle={{ paddingHorizontal: 20, gap: FEATURED_CARD_GAP }}
              onMomentumScrollEnd={handleScrollEnd}
              className="mt-4">
              {featuredConcerts.map((concert) => (
                <FeaturedConcertCard
                  key={concert.id}
                  concert={concert}
                  width={cardWidth}
                  onPress={() => openConcert(concert)}
                />
              ))}
            </ScrollView>

            {featuredConcerts.length > 1 && (
              <ConcertCarouselIndicator
                count={featuredConcerts.length}
                activeIndex={Math.min(activeSlide, featuredConcerts.length - 1)}
              />
            )}
          </>
        )}

        {status === 'success' && featuredConcerts.length === 0 && (
          <EmptyState message="Konser tidak ditemukan." />
        )}

        {status === 'success' && recommendations.length > 0 && (
          <>
            <View className="mt-8">
              <TicketSectionHeading label="UNTUKMU" title="Rekomendasi Untukmu" />
            </View>

            <View className="mt-4 gap-3 px-5">
              {recommendations.map((concert) => (
                <RecommendedConcertCard
                  key={concert.id}
                  concert={concert}
                  onPress={() => openConcert(concert)}
                />
              ))}
            </View>
          </>
        )}

        <TicketExploreCTA onPress={resetFilters} />
      </ScrollView>
    </View>
  );
}
