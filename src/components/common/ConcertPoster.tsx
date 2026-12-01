import { Image } from 'expo-image';
import type { ReactNode } from 'react';
import { useState } from 'react';
import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

interface ConcertPosterProps {
  uri?: string;
  /** Ditampilkan saat URL kosong atau gagal dimuat. */
  fallback: ReactNode;
  /** Overlay tambahan (badge, tombol) yang dirender di atas poster. */
  children?: ReactNode;
  style?: StyleProp<ViewStyle>;
  /** Lapisan gelap agar teks di atas foto tetap terbaca. */
  overlayColor?: string;
}

export function ConcertPoster({
  uri,
  fallback,
  children,
  style,
  overlayColor,
}: ConcertPosterProps) {
  const [failed, setFailed] = useState(false);

  return (
    <View style={style} className="overflow-hidden">
      {uri && !failed ? (
        <>
          <Image
            source={{ uri }}
            contentFit="cover"
            transition={180}
            onError={() => setFailed(true)}
            style={StyleSheet.absoluteFill}
          />
          {overlayColor ? (
            <View style={[StyleSheet.absoluteFill, { backgroundColor: overlayColor }]} />
          ) : null}
        </>
      ) : (
        <View style={StyleSheet.absoluteFill}>{fallback}</View>
      )}

      {children}
    </View>
  );
}
