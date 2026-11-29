import { View } from 'react-native';

interface ConcertCarouselIndicatorProps {
  count: number;
  activeIndex: number;
}

export function ConcertCarouselIndicator({ count, activeIndex }: ConcertCarouselIndicatorProps) {
  return (
    <View className="mt-3 flex-row items-center justify-center gap-1.5">
      {Array.from({ length: count }).map((_, index) => (
        <View
          key={index}
          className={`h-2 ${index === activeIndex ? 'w-6 bg-accent' : 'w-2 bg-hairline'}`}
        />
      ))}
    </View>
  );
}
