import { Ionicons } from '@expo/vector-icons';
import { Image, Pressable, Text, View } from 'react-native';

import { colors } from '@/constants/colors';
import { PROFILE_BACKDROP_IMAGE } from '@/constants/images';
import type { ProfileUser } from '@/types/profile';

interface ProfileIdentityProps {
  user: ProfileUser;
  onPressEdit: () => void;
}

export function ProfileIdentity({ user, onPressEdit }: ProfileIdentityProps) {
  return (
    <View className="relative overflow-hidden px-5 pb-2 pt-3">
      <IdentityBackdrop />

      <View className="flex-row items-center">
        <View className="relative">
          <View className="h-[100px] w-[100px] items-center justify-center overflow-hidden border border-ink bg-surface">
            <Avatar user={user} />
          </View>

          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Edit profil"
            onPress={onPressEdit}
            className="absolute -bottom-2 -right-2 h-11 w-11 items-center justify-center border border-ink bg-surface active:bg-surface-muted">
            <Ionicons name="pencil" size={15} color={colors.ink} />
          </Pressable>
        </View>

        <View className="ml-4 flex-1">
          <Text numberOfLines={2} className="font-display text-[24px] leading-[28px] tracking-[-0.03em] text-ink">
            {user.name}
          </Text>

          <Text numberOfLines={1} className="mt-1 font-sans text-[14px] text-ink-secondary">
            {user.email}
          </Text>

          <View className="mt-3 self-start flex-row items-center gap-1.5 bg-accent px-3 py-2">
            <Ionicons name="ribbon-outline" size={14} color={colors.ink} />
            <Text className="font-sans-semibold text-[12px] text-ink">
              {user.membershipLabel}
            </Text>
          </View>
        </View>
      </View>
    </View>
  );
}

function Avatar({ user }: { user: ProfileUser }) {
  if (user.avatar) {
    return <Image source={user.avatar} resizeMode="cover" className="h-full w-full" />;
  }

  return (
    <View className="h-full w-full items-center justify-center bg-surface-muted">
      <View className="absolute -right-4 -top-4 h-16 w-16 border border-ink/10" />
      <Text className="font-display text-[32px] tracking-[-0.04em] text-ink">
        {getInitials(user.name)}
      </Text>
    </View>
  );
}

function IdentityBackdrop() {
  if (PROFILE_BACKDROP_IMAGE) {
    return (
      <Image
        source={PROFILE_BACKDROP_IMAGE}
        resizeMode="cover"
        className="absolute left-0 top-0 h-full w-full opacity-20"
      />
    );
  }

  return (
    <>
      <View
        pointerEvents="none"
        className="absolute -right-8 -top-10 h-40 w-40 border border-hairline"
      />
      <View
        pointerEvents="none"
        className="absolute right-14 top-16 h-16 w-16 border border-hairline"
      />
    </>
  );
}

function getInitials(name: string) {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join('');
}
