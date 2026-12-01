import { useCallback, useEffect, useState } from 'react';

import { fetchEvents } from '@/lib/api/events';
import type { Concert } from '@/types/concert';

export type EventsStatus = 'loading' | 'success' | 'error';

interface EventsState {
  status: EventsStatus;
  concerts: Concert[];
  error: string | null;
}

function toErrorMessage(error: unknown): string {
  return error instanceof Error ? error.message : 'Gagal memuat data konser.';
}

export function useEvents() {
  const [state, setState] = useState<EventsState>({
    status: 'loading',
    concerts: [],
    error: null,
  });
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    fetchEvents(controller.signal)
      .then((concerts) => {
        setState({ status: 'success', concerts, error: null });
      })
      .catch((error: unknown) => {
        if (controller.signal.aborted) {
          return;
        }

        setState({ status: 'error', concerts: [], error: toErrorMessage(error) });
      });

    return () => controller.abort();
  }, [reloadKey]);

  const retry = useCallback(() => {
    setState({ status: 'loading', concerts: [], error: null });
    setReloadKey((key) => key + 1);
  }, []);

  return { ...state, retry };
}
