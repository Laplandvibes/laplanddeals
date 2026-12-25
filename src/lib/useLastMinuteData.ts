import { useEffect, useMemo, useState } from 'react';
import {
  fetchLastMinute,
  isPreviewHost,
  nextChange,
  parseList,
  sortMixedOffers,
  visibleOffers,
} from './lastMinute';
import { buildPreviewDemoOffers, type PreviewOffer } from './lastMinuteDemo';

const DEFAULT_PLACES = ['Rovaniemi', 'Levi', 'Ruka', 'Ylläs', 'Saariselkä', 'Inari'] as const;

export function useLastMinuteData(mode: 'all' | 'room' | 'tour') {
  const [liveOffers, setLiveOffers] = useState<PreviewOffer[] | null>(null);
  const [now, setNow] = useState(() => Date.now());
  const [broken, setBroken] = useState<ReadonlySet<string>>(() => new Set());
  const previewHost = useMemo(() => isPreviewHost(), []);
  // Esikatselussa näkyy yrittäjäsivun koetarjousrajapinnan sisältö (merkitty Esimerkki). Ilman rajapintaa
  // osoite ?demo=1 näyttää paikalliset koetarjoukset. Tuotannossa näitä ei näytetä koskaan.
  const demoRequested = useMemo(() => previewHost && new URLSearchParams(window.location.search).get('demo') === '1', [previewHost]);
  const [forceEmptyPreview, setForceEmptyPreview] = useState(() => {
    if (typeof window === 'undefined') return false;
    return new URLSearchParams(window.location.search).get('empty') === '1';
  });

  useEffect(() => {
    const ctrl = new AbortController();
    const kinds: ('room' | 'tour')[] = mode === 'all' ? ['room', 'tour'] : [mode];

    Promise.allSettled(
      kinds.map((k) => fetchLastMinute(k, { signal: ctrl.signal }).then((json) => parseList(json, k))),
    ).then((results) => {
      if (ctrl.signal.aborted) return;
      const merged: PreviewOffer[] = [];
      for (const r of results) {
        if (r.status === 'fulfilled') {
          // On a preview host the public lastminute API returns sample offers; mark them so nobody mistakes them for live sales.
          const list = r.value.map((o) => (previewHost ? { ...o, sample: true } : o));
          merged.push(...list);
        }
      }
      setNow(Date.now());
      setLiveOffers(merged);
    });

    return () => ctrl.abort();
  }, [mode, previewHost]);

  const visibleLive = useMemo(
    () => (liveOffers ? sortMixedOffers(visibleOffers(liveOffers, now).filter((o) => !broken.has(o.id))) : []),
    [liveOffers, now, broken],
  );

  // Preview-only sample offers: the preview API's own sample rows, or the local demo set with ?demo=1 when it is empty.
  const previewAllowed = previewHost && liveOffers !== null;
  const isDemoMode = demoRequested && liveOffers !== null && visibleLive.length === 0 && !forceEmptyPreview;

  const offers: PreviewOffer[] = useMemo(() => {
    if (!forceEmptyPreview && visibleLive.length > 0) return visibleLive;
    if (!isDemoMode) return [];
    const samples = buildPreviewDemoOffers(now).filter((o) => (mode === 'all' ? true : o.kind === mode));
    return sortMixedOffers(visibleOffers(samples, now).filter((o) => !broken.has(o.id)));
  }, [visibleLive, isDemoMode, now, mode, broken, forceEmptyPreview]);

  // Auto-hide expired offers while page stays open
  useEffect(() => {
    const ms = nextChange(offers, now);
    if (ms === null) return;
    const t = window.setTimeout(() => setNow(Date.now()), Math.min(ms + 250, 2_147_000_000));
    return () => window.clearTimeout(t);
  }, [offers, now]);

  useEffect(() => {
    const onVisible = () => {
      if (document.visibilityState === 'visible') setNow(Date.now());
    };
    document.addEventListener('visibilitychange', onVisible);
    return () => document.removeEventListener('visibilitychange', onVisible);
  }, []);

  const places = useMemo(() => {
    const set = new Set<string>(DEFAULT_PLACES);
    if (mode !== 'room') set.add('Pyhä');
    for (const o of offers) set.add(o.dest);
    return [...set];
  }, [offers, mode]);

  const dropImage = (id: string) => setBroken((prev) => (prev.has(id) ? prev : new Set(prev).add(id)));

  return {
    loading: liveOffers === null,
    offers,
    places,
    now,
    dropImage,
    previewAllowed: previewAllowed && liveOffers !== null && visibleLive.length === 0,
    isDemoMode,
    forceEmptyPreview,
    setForceEmptyPreview,
  };
}
