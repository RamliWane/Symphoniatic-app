import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';

import { setUnauthorizedHandler } from '@/lib/api/client';
import { clearToken, getToken, setToken } from '@/lib/auth/session';

export type AuthStatus = 'loading' | 'guest' | 'authenticated';

interface AuthContextValue {
  status: AuthStatus;
  token: string | null;
  signIn: (token: string) => Promise<void>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

/**
 * Sumber kebenaran sesi di sisi klien.
 *
 * Fase 1 hanya memulihkan token dari storage. Validasi token lewat
 * `/auth/me` ditambahkan saat endpoint tersedia (P1-3); sampai saat itu,
 * token yang kedaluwarsa akan ditangani oleh handler 401 di API client.
 */
export function AuthProvider({ children }: { children: ReactNode }) {
  const [status, setStatus] = useState<AuthStatus>('loading');
  const [token, setTokenState] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    getToken()
      .then((storedToken) => {
        if (!active) {
          return;
        }

        setTokenState(storedToken);
        setStatus(storedToken ? 'authenticated' : 'guest');
      })
      .catch(() => {
        if (!active) {
          return;
        }

        setTokenState(null);
        setStatus('guest');
      });

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    setUnauthorizedHandler(() => {
      setTokenState(null);
      setStatus('guest');
    });

    return () => setUnauthorizedHandler(null);
  }, []);

  const signIn = useCallback(async (nextToken: string) => {
    await setToken(nextToken);
    setTokenState(nextToken);
    setStatus('authenticated');
  }, []);

  const signOut = useCallback(async () => {
    await clearToken();
    setTokenState(null);
    setStatus('guest');
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({ status, token, signIn, signOut }),
    [signIn, signOut, status, token],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error('useAuth harus dipakai di dalam AuthProvider.');
  }

  return context;
}
