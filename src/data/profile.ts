import { PROFILE_AVATAR_IMAGE } from '@/constants/images';
import type { ProfileMenuItemData, ProfileStat, ProfileUser } from '@/types/profile';

/**
 * Mock profile data for visual development only.
 * Replace with the authenticated user source when it becomes available.
 */
export const PROFILE_USER: ProfileUser = {
  name: 'Sarah Wijaya',
  email: 'sarah.wijaya@email.com',
  membershipLabel: 'Concert Lover',
  avatar: PROFILE_AVATAR_IMAGE,
};

export const PROFILE_STATS: ProfileStat[] = [
  { id: 'tickets', icon: 'ticket-outline', value: 5, label: 'Tiket Saya' },
  { id: 'points', icon: 'star-outline', value: 120, label: 'Poin' },
  { id: 'concerts', icon: 'calendar-outline', value: 12, label: 'Konser Hadir' },
];

export const PROFILE_MENU_ITEMS: ProfileMenuItemData[] = [
  {
    id: 'tickets',
    title: 'Tiket Saya',
    description: 'Lihat tiket dan riwayat pembelian',
    icon: 'ticket-outline',
    route: '/tickets',
  },
  {
    id: 'favorites',
    title: 'Favorit',
    description: 'Konser yang kamu sukai',
    icon: 'heart-outline',
  },
  {
    id: 'notifications',
    title: 'Notifikasi',
    description: 'Pengingat dan pembaruan terbaru',
    icon: 'notifications-outline',
  },
  {
    id: 'settings',
    title: 'Pengaturan Akun',
    description: 'Kelola akun dan preferensi',
    icon: 'settings-outline',
  },
  {
    id: 'support',
    title: 'Bantuan & Dukungan',
    description: 'Dapatkan bantuan yang kamu butuhkan',
    icon: 'help-circle-outline',
  },
  {
    id: 'about',
    title: 'Tentang SymphoniaTic',
    description: 'Info aplikasi dan versi',
    icon: 'information-circle-outline',
  },
];
