import { useRouter } from 'expo-router';
import { Alert, ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { LogoutButton } from '@/components/profile/LogoutButton';
import { PremiumBanner } from '@/components/profile/PremiumBanner';
import { ProfileHeader } from '@/components/profile/ProfileHeader';
import { ProfileIdentity } from '@/components/profile/ProfileIdentity';
import { ProfileMenuCard } from '@/components/profile/ProfileMenuCard';
import { ProfileSectionHeading } from '@/components/profile/ProfileSectionHeading';
import { ProfileStats } from '@/components/profile/ProfileStats';
import { PROFILE_MENU_ITEMS, PROFILE_STATS, PROFILE_USER } from '@/data/profile';
import type { ProfileMenuItemData } from '@/types/profile';

export default function ProfileScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();

  const handlePressMenu = (item: ProfileMenuItemData) => {
    if (item.route) {
      router.push(item.route);
      return;
    }

    Alert.alert(item.title, 'Fitur ini akan segera tersedia di SymphoniaTic.');
  };

  const handleLogout = () => {
    Alert.alert('Keluar Akun', 'Apakah kamu yakin ingin keluar dari akun ini?', [
      { text: 'Batal', style: 'cancel' },
      {
        text: 'Keluar',
        style: 'destructive',
        onPress: () =>
          Alert.alert('Keluar Akun', 'Sistem autentikasi belum tersedia di versi ini.'),
      },
    ]);
  };

  return (
    <View className="flex-1 bg-canvas">
      <View className="bg-canvas" style={{ paddingTop: insets.top }}>
        <ProfileHeader
          onPressNotifications={() => Alert.alert('Notifikasi', 'Belum ada notifikasi baru.')}
        />
      </View>

      <ScrollView
        className="flex-1"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: insets.bottom + 24 }}>
        <ProfileIdentity
          user={PROFILE_USER}
          onPressEdit={() =>
            Alert.alert('Edit Profil', 'Fitur edit profil akan segera tersedia di SymphoniaTic.')
          }
        />

        <ProfileStats stats={PROFILE_STATS} />

        <PremiumBanner
          onPressUpgrade={() =>
            Alert.alert('Member Premium', 'Fitur upgrade akan segera tersedia di SymphoniaTic.')
          }
        />

        <ProfileSectionHeading />

        <ProfileMenuCard items={PROFILE_MENU_ITEMS} onPressItem={handlePressMenu} />

        <LogoutButton onPress={handleLogout} />
      </ScrollView>
    </View>
  );
}
