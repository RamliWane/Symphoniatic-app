import type { Href } from 'expo-router';
import type { ImageSourcePropType } from 'react-native';

import type { IoniconsName } from '@/types/genre';

export type ProfileStatId = 'tickets' | 'points' | 'concerts';

export interface ProfileUser {
  name: string;
  email: string;
  membershipLabel: string;
  avatar?: ImageSourcePropType | null;
}

export interface ProfileStat {
  id: ProfileStatId;
  icon: IoniconsName;
  value: number;
  label: string;
}

export interface ProfileMenuItemData {
  id: string;
  title: string;
  description: string;
  icon: IoniconsName;
  route?: Href;
}
