export const colors = {
  stage: '#141413',
  stageHover: '#2A2A28',
  canvas: '#F4F3EF',
  surface: '#FFFFFF',
  surfaceMuted: '#EAE8E1',
  hairline: '#DFDDD6',
  ink: '#141413',
  inkSecondary: '#52514D',
  inkTertiary: '#6E6D68',
  accent: '#D4FF2A',
  accentHover: '#C2EE1A',
  success: '#156E3F',
  warning: '#8A5A00',
  danger: '#C81E1E',
  white: '#FFFFFF',
} as const;

export type ColorToken = keyof typeof colors;
