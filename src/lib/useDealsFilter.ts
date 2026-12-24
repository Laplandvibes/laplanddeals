import { useCallback, useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import type { KindFilter, OfferFilter, WhenFilter } from './lastMinute';

const VALID_WHEN: readonly WhenFilter[] = ['all', 'today', 'tomorrow', 'week'];
const VALID_KIND: readonly KindFilter[] = ['all', 'room', 'tour'];

function storageKey(scope: string) {
  return `laplanddeals_filter_${scope}_v1`;
}

function parseWhen(v: string | null | undefined): WhenFilter {
  return VALID_WHEN.includes(v as WhenFilter) ? (v as WhenFilter) : 'all';
}

function parseKind(v: string | null | undefined, lockedKind?: 'room' | 'tour'): KindFilter {
  if (lockedKind) return lockedKind;
  return VALID_KIND.includes(v as KindFilter) ? (v as KindFilter) : 'all';
}

function readStored(scope: string, lockedKind?: 'room' | 'tour'): OfferFilter | null {
  try {
    const raw = sessionStorage.getItem(storageKey(scope));
    if (!raw) return null;
    const p = JSON.parse(raw) as Partial<OfferFilter>;
    return {
      when: parseWhen(p.when),
      dest: typeof p.dest === 'string' ? p.dest : '',
      kind: parseKind(p.kind, lockedKind),
    };
  } catch {
    return null;
  }
}

export function useDealsFilter(scope: 'home' | 'hotels' | 'activities', lockedKind?: 'room' | 'tour') {
  const [searchParams, setSearchParams] = useSearchParams();

  const [filter, setFilterState] = useState<OfferFilter>(() => {
    const hasQuery = searchParams.has('when') || searchParams.has('dest') || searchParams.has('kind');
    if (hasQuery) {
      return {
        when: parseWhen(searchParams.get('when')),
        dest: searchParams.get('dest') ?? '',
        kind: parseKind(searchParams.get('kind'), lockedKind),
      };
    }
    const stored = readStored(scope, lockedKind);
    if (stored) return stored;
    return { when: 'all', dest: '', kind: lockedKind ?? 'all' };
  });

  // Sync URL query params -> state on browser Back/Forward navigation
  useEffect(() => {
    const hasQuery = searchParams.has('when') || searchParams.has('dest') || searchParams.has('kind');
    if (!hasQuery) return;
    const next: OfferFilter = {
      when: parseWhen(searchParams.get('when')),
      dest: searchParams.get('dest') ?? '',
      kind: parseKind(searchParams.get('kind'), lockedKind),
    };
    setFilterState((prev) =>
      prev.when === next.when && prev.dest === next.dest && prev.kind === next.kind ? prev : next,
    );
  }, [searchParams, lockedKind]);

  // Persist to sessionStorage so navigating away and returning restores selections
  useEffect(() => {
    try {
      sessionStorage.setItem(storageKey(scope), JSON.stringify(filter));
    } catch {
      /* ignore private browsing */
    }
  }, [scope, filter]);

  const updateFilter = useCallback(
    (patch: Partial<OfferFilter>) => {
      setFilterState((prev) => {
        const next: OfferFilter = {
          when: patch.when !== undefined ? parseWhen(patch.when) : prev.when,
          dest: patch.dest !== undefined ? patch.dest : prev.dest,
          kind: lockedKind ?? (patch.kind !== undefined ? parseKind(patch.kind) : prev.kind),
        };
        const nextParams = new URLSearchParams(searchParams);
        if (next.when !== 'all') nextParams.set('when', next.when);
        else nextParams.delete('when');
        if (next.dest) nextParams.set('dest', next.dest);
        else nextParams.delete('dest');
        if (!lockedKind && next.kind !== 'all') nextParams.set('kind', next.kind);
        else nextParams.delete('kind');
        setSearchParams(nextParams, { replace: true });
        return next;
      });
    },
    [lockedKind, searchParams, setSearchParams],
  );

  const resetFilter = useCallback(() => {
    updateFilter({ when: 'all', dest: '', kind: lockedKind ?? 'all' });
  }, [updateFilter, lockedKind]);

  return { filter, updateFilter, resetFilter };
}
