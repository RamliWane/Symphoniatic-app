import * as SecureStore from 'expo-secure-store';
import { Platform } from 'react-native';

/**
 * Penyimpanan token sesi.
 *
 * Native  : expo-secure-store (Keychain / Android Keystore).
 * Web     : localStorage — hanya untuk pengembangan, karena token JWT di
 *           localStorage terekspos ke XSS. Web produksi sebaiknya memakai
 *           cookie httpOnly dari sisi server.
 *
 * Token tidak pernah di-log oleh modul ini.
 */

const TOKEN_KEY = 'symphoniatic.auth.token';

let cachedToken: string | null = null;
let hydrated = false;

function getWebStorage(): Storage | null {
  if (typeof window === 'undefined') {
    return null;
  }

  try {
    return window.localStorage;
  } catch {
    return null;
  }
}

async function readPersistedToken(): Promise<string | null> {
  if (Platform.OS === 'web') {
    return getWebStorage()?.getItem(TOKEN_KEY) ?? null;
  }

  return SecureStore.getItemAsync(TOKEN_KEY);
}

export async function getToken(): Promise<string | null> {
  if (hydrated) {
    return cachedToken;
  }

  cachedToken = await readPersistedToken();
  hydrated = true;
  return cachedToken;
}

export async function setToken(token: string): Promise<void> {
  if (Platform.OS === 'web') {
    getWebStorage()?.setItem(TOKEN_KEY, token);
  } else {
    await SecureStore.setItemAsync(TOKEN_KEY, token);
  }

  cachedToken = token;
  hydrated = true;
}

export async function clearToken(): Promise<void> {
  try {
    if (Platform.OS === 'web') {
      getWebStorage()?.removeItem(TOKEN_KEY);
    } else {
      await SecureStore.deleteItemAsync(TOKEN_KEY);
    }
  } finally {
    cachedToken = null;
    hydrated = true;
  }
}

/** Nilai cache tanpa menyentuh storage; null jika sesi belum dihidrasi. */
export function getCachedToken(): string | null {
  return cachedToken;
}
