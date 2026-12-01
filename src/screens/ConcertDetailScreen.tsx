import { useRouter } from 'expo-router';
import type { Href } from 'expo-router';
import { useState } from 'react';
import { Alert, ScrollView, Share, View } from 'react-native';

import { ConcertAbout } from '@/components/concert-detail/ConcertAbout';
import { ConcertDetailTabs } from '@/components/concert-detail/ConcertDetailTabs';
import { ConcertHero } from '@/components/concert-detail/ConcertHero';
import { ConcertInfoPanel } from '@/components/concert-detail/ConcertInfoPanel';
import { ConcertOverview } from '@/components/concert-detail/ConcertOverview';
import { ConcertPriceSection } from '@/components/concert-detail/ConcertPriceSection';
import {
  ConcertCategoryTab,
  ConcertLocationTab,
  ConcertRundownTab,
} from '@/components/concert-detail/ConcertTabContent';
import { StickyPurchaseBar } from '@/components/concert-detail/StickyPurchaseBar';
import type { ConcertDetail, ConcertTab } from '@/types/concert';
import { formatConcertDate, formatConcertDayTime } from '@/utils/format';

interface ConcertDetailScreenProps {
  concert: ConcertDetail;
}

export default function ConcertDetailScreen({ concert }: ConcertDetailScreenProps) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<ConcertTab>('about');
  const [isFavorite, setIsFavorite] = useState(false);
  const [isDescriptionExpanded, setIsDescriptionExpanded] = useState(false);

  const handleBack = () => {
    if (router.canGoBack()) {
      router.back();
      return;
    }

    router.replace('/' as Href);
  };

  const handleShare = async () => {
    try {
      await Share.share({
        message: `${concert.artist} · ${concert.title} · ${formatConcertDate(concert.startsAt)} · ${concert.venue.name}`,
      });
    } catch {
      // Share sheet was dismissed or is unavailable on this platform.
    }
  };

  const handleBuyTickets = () => {
    Alert.alert(
      'Beli Tiket',
      'Halaman pemilihan tiket belum tersedia. Fitur ini akan segera hadir.',
    );
  };

  return (
    <View className="flex-1 bg-canvas">
      <ScrollView
        className="flex-1"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 32 }}>
        <ConcertHero
          concert={concert}
          isFavorite={isFavorite}
          onBack={handleBack}
          onShare={handleShare}
          onToggleFavorite={() => setIsFavorite((previous) => !previous)}
        />

        <View className="px-5">
          <ConcertOverview
            artist={concert.artist}
            tourName={concert.title}
            description={concert.subtitle}
          />

          <ConcertInfoPanel
            date={formatConcertDate(concert.startsAt)}
            time={formatConcertDayTime(concert.startsAt)}
            venue={concert.venue}
          />

          <ConcertPriceSection
            priceFrom={concert.priceFrom}
            isClosed={concert.isClosed}
            onBuy={handleBuyTickets}
          />
        </View>

        <ConcertDetailTabs activeTab={activeTab} onChange={setActiveTab} />

        <View className="px-5">
          {activeTab === 'about' && (
            <ConcertAbout
              description={concert.description}
              expanded={isDescriptionExpanded}
              onToggle={() => setIsDescriptionExpanded((previous) => !previous)}
            />
          )}

          {activeTab === 'location' && (
            <ConcertLocationTab
              date={formatConcertDate(concert.startsAt)}
              time={formatConcertDayTime(concert.startsAt)}
              venue={concert.venue}
            />
          )}

          {activeTab === 'category' && <ConcertCategoryTab category={concert.category} />}

          {activeTab === 'rundown' && <ConcertRundownTab items={concert.rundown} />}
        </View>
      </ScrollView>

      <StickyPurchaseBar
        priceFrom={concert.priceFrom}
        isClosed={concert.isClosed}
        onBuy={handleBuyTickets}
      />
    </View>
  );
}
