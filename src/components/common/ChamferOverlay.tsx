import { View } from 'react-native';

import { colors } from '@/constants/colors';

type ChamferCorner = 'br' | 'tr';

interface ChamferOverlayProps {
  corner?: ChamferCorner;
  color?: string;
}

export function ChamferOverlay({ corner = 'br', color = colors.canvas }: ChamferOverlayProps) {
  const position = corner === 'br' ? { right: -10, bottom: -10 } : { right: -10, top: -10 };

  return (
    <View
      pointerEvents="none"
      className="absolute h-5 w-5"
      style={[
        {
          backgroundColor: color,
          transform: [{ rotate: '45deg' }],
        },
        position,
      ]}
    />
  );
}
