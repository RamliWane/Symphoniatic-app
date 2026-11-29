import * as SplashScreen from 'expo-splash-screen';
import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Animated, { Easing, Keyframe } from 'react-native-reanimated';
import { scheduleOnRN } from 'react-native-worklets';

import { colors } from '@/constants/colors';
import { fontFamily } from '@/constants/typography';

const DURATION = 520;

export function AnimatedSplashOverlay() {
  const [animate, setAnimate] = useState(false);
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  const splashKeyframe = new Keyframe({
    0: {
      opacity: 1,
    },
    60: {
      opacity: 1,
    },
    100: {
      opacity: 0,
      easing: Easing.out(Easing.quad),
    },
  });

  return animate ? (
    <Animated.View
      entering={splashKeyframe.duration(DURATION).withCallback((finished) => {
        'worklet';
        if (finished) {
          scheduleOnRN(setVisible, false);
        }
      })}
      style={styles.splashOverlay}>
      <SplashMark />
    </Animated.View>
  ) : (
    <View
      onLayout={() => {
        SplashScreen.hideAsync().finally(() => {
          setAnimate(true);
        });
      }}
      style={styles.splashOverlay}>
      <SplashMark />
    </View>
  );
}

function SplashMark() {
  return (
    <View style={styles.mark}>
      <View style={styles.frameTop} />
      <View style={styles.frameBottom} />

      <View style={styles.eyebrowRow}>
        <View style={styles.accentSquare} />
        <Text style={styles.eyebrow}>MUSIC / CULTURE / LIVE</Text>
      </View>

      <Text style={styles.wordmark}>SymphoniaTic.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  splashOverlay: {
    ...StyleSheet.absoluteFill,
    backgroundColor: colors.stage,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1000,
  },
  mark: {
    width: '100%',
    paddingHorizontal: 24,
  },
  frameTop: {
    position: 'absolute',
    top: -36,
    right: -24,
    width: 144,
    height: 144,
    borderWidth: 1,
    borderColor: 'rgba(244,243,239,0.10)',
  },
  frameBottom: {
    position: 'absolute',
    bottom: -48,
    left: -40,
    width: 176,
    height: 176,
    borderWidth: 1,
    borderColor: 'rgba(244,243,239,0.10)',
  },
  eyebrowRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  accentSquare: {
    width: 8,
    height: 8,
    backgroundColor: colors.accent,
  },
  eyebrow: {
    fontFamily: fontFamily.sansBold,
    fontSize: 10,
    letterSpacing: 2,
    color: colors.canvas,
    opacity: 0.64,
  },
  wordmark: {
    marginTop: 14,
    fontFamily: fontFamily.display,
    fontSize: 38,
    letterSpacing: -1.6,
    color: colors.canvas,
  },
});
