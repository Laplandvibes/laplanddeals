import { useMemo } from 'react';
import { useTanaan } from '../shared/tanaan/useTanaan';
import { selectDepartures, type DepartureResult } from './departures';
import type { OfferFilter } from './lastMinute';

export interface DeparturesState extends DepartureResult {
  status: 'loading' | 'ready' | 'error';
  /** Milloin järjestäjien kalenterit luettiin (ISO). */
  readAt: string | null;
}

/** Vapaat lähdöt kävijän valinnoilla. Sama vastaus kaikille osille, haku enintään kerran viidessä minuutissa. */
export function useDepartures(filter: OfferFilter): DeparturesState {
  const { tieto, tila, nyt } = useTanaan('/api/tanaan');
  return useMemo(() => {
    const r = selectDepartures(tieto, filter, nyt);
    return { ...r, status: r.fresh ? 'ready' : tila === 'haetaan' ? 'loading' : 'error', readAt: r.fresh && tieto ? tieto.luettu : null };
  }, [tieto, tila, nyt, filter]);
}
