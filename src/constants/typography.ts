import type { TextStyle } from 'react-native';

export const fontFamily = {
  display: 'Archivo_800ExtraBold',
  displayBold: 'Archivo_700Bold',
  sans: 'PlusJakartaSans_400Regular',
  sansMedium: 'PlusJakartaSans_500Medium',
  sansSemiBold: 'PlusJakartaSans_600SemiBold',
  sansBold: 'PlusJakartaSans_700Bold',
  mono: 'JetBrainsMono_400Regular',
  monoMedium: 'JetBrainsMono_500Medium',
} as const;

export const tabularNums: TextStyle = {
  fontVariant: ['tabular-nums'],
};
