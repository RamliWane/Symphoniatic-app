import { useCallback, useEffect, useState } from 'react';

import { ApiError } from '@/lib/api/client';
import { fetchEventById } from '@/lib/api/events';
import type { ConcertDetail } from '@/types/concert';

export type ConcertDetailStatus = 'loading' | 'success' | 'error' | 'not-found';

interface DetailState {
  status: ConcertDetailStatus;
  concert: ConcertDetail | null;
  error: string | null;
}

function toErrorMessage(error: unknown): string {
  return error instanceof Error ? error.message : 'Gagal memuat detail konser.';
}

export function useConcertDetail(id: string) {
  const [state, setState] = useState<DetailState>({
    status: 'loading',
    concert: null,
    error: null,
  });
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    if (!id) {
      return;
    }

    const controller = new AbortController();

    fetchEventById(id, controller.signal)
      .then((concert) => {
        if (concert) {
          setState({ status: 'success', concert, error: null });
          return;
        }

        setState({ status: 'not-found', concert: null, error: null });
      })
      .catch((error: unknown) => {
        if (controller.signal.aborted) {
          return;
        }

        if (error instanceof ApiError && error.status === 404) {
          setState({ status: 'not-found', concert: null, error: null });
          return;
        }

        setState({ status: 'error', concert: null, error: toErrorMessage(error) });
      });

    return () => controller.abort();
  }, [id, reloadKey]);

  const retry = useCallback(() => {
    setState({ status: 'loading', concert: null, error: null });
    setReloadKey((key) => key + 1);
  }, []);

  // Id kosong berarti rute tanpa parameter: perlakukan sebagai tidak ditemukan
  // tanpa memicu setState di dalam effect.
  if (!id) {
    return { status: 'not-found' as ConcertDetailStatus, concert: null, error: null, retry };
  }

  return { ...state, retry };
}
