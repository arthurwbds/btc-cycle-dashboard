import { useState, useEffect } from 'react';

// Données de cycle recalculées chaque jour à partir de séries publiques sans délai :
//   - Coin Metrics (API communautaire) : clôture, MVRV, émission en dollars
//   - Deribit : financement du contrat perpétuel sur 7 jours
// Le flux bitcoin-data.com du Worker diffère désormais ses séries on-chain de 7 jours ;
// ce hook sert de source principale pour le prix réalisé, le MVRV, le Puell et les moyennes.

const CM_URL = 'https://community-api.coinmetrics.io/v4/timeseries/asset-metrics';
const CACHEKEY = 'cycle_cm_v1';
const CACHETTL = 3 * 60 * 60 * 1000;
const HISTORY_DAYS = 2000; // 1 400 jours pour la moyenne 200 semaines + marge
const ATH_SEARCH_FROM = '2025-01-01';

const iso = (d) => d.toISOString().slice(0, 10);

function sma(arr, end, n) {
  if (end + 1 < n) return null;
  let s = 0;
  for (let i = end - n + 1; i <= end; i++) s += arr[i];
  return s / n;
}

export function deriveCycle(rows) {
  // rows : [{ t: 'YYYY-MM-DD', p: clôture, mvrv, iss }], ordre chronologique
  const clean = rows.filter(r => r.p > 0 && r.mvrv > 0);
  const n = clean.length;
  if (n < 400) return null;
  const p = clean.map(r => r.p);
  const rp = clean.map(r => r.p / r.mvrv);
  const last = n - 1;

  // Sommet et plus bas du cycle, en clôture
  let iAth = -1;
  for (let i = 0; i < n; i++) {
    if (clean[i].t < ATH_SEARCH_FROM) continue;
    if (iAth < 0 || p[i] > p[iAth]) iAth = i;
  }
  let iLow = iAth;
  for (let i = iAth; i < n; i++) if (p[i] < p[iLow]) iLow = i;

  // Épisode sous le prix réalisé : première clôture dessous après au moins 180 jours au-dessus
  let epStart = -1;
  let above = 0;
  for (let i = 0; i < n; i++) {
    if (p[i] < rp[i]) {
      if (above >= 180) epStart = i;
      above = 0;
    } else {
      above++;
    }
  }
  let daysUnderRP = 0;
  if (epStart >= 0 && epStart >= iAth) {
    for (let i = epStart; i < n; i++) if (p[i] < rp[i]) daysUnderRP++;
  } else {
    epStart = -1;
  }

  // Moyennes longues, et dates de passage dessous depuis le sommet
  const s111 = sma(p, last, 111), s200 = sma(p, last, 200);
  const s730 = sma(p, last, 730), s1400 = sma(p, last, 1400);
  const firstBelow = (len) => {
    for (let i = iAth; i < n; i++) {
      const m = sma(p, i, len);
      if (m && p[i] < m) return clean[i].t;
    }
    return null;
  };
  // Début de la série en cours sous la moyenne 200 semaines
  let under200wSince = null;
  for (let i = last; i >= iAth; i--) {
    const m = sma(p, i, 1400);
    if (m && p[i] < m) under200wSince = clean[i].t; else break;
  }

  // Puell : émission du jour en dollars / moyenne sur 365 jours
  let puell = null;
  const iss = clean.map(r => r.iss);
  if (iss[last] > 0 && last >= 364) {
    let s = 0, k = 0;
    for (let i = last - 364; i <= last; i++) if (iss[i] > 0) { s += iss[i]; k++; }
    if (k > 300) puell = iss[last] / (s / k);
  }

  const zone = p[last] < rp[last] ? 4
    : (s1400 && p[last] < s1400) ? 3
    : (s730 && p[last] < s730) ? 2
    : (s111 && p[last] < s111) ? 1 : 0;

  return {
    asOf: clean[last].t,
    close: p[last],
    mvrvClose: clean[last].mvrv,
    rp: rp[last],
    puell,
    sma111: s111, sma200: s200, sma730: s730, sma1400: s1400,
    athClose: p[iAth], athDate: clean[iAth].t,
    lowClose: p[iLow], lowDate: clean[iLow].t,
    rpEpisodeStart: epStart >= 0 ? clean[epStart].t : null,
    daysUnderRP,
    underRP: p[last] < rp[last],
    firstUnder730: firstBelow(730),
    firstUnder200w: firstBelow(1400),
    under200wSince,
    zone,
  };
}

async function fetchCoinMetrics() {
  const start = iso(new Date(Date.now() - HISTORY_DAYS * 86400000));
  const url = `${CM_URL}?assets=btc&metrics=PriceUSD,CapMVRVCur,IssTotUSD&frequency=1d&start_time=${start}&page_size=10000`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Coin Metrics ${res.status}`);
  const j = await res.json();
  return (j.data || []).map(d => ({
    t: d.time.slice(0, 10),
    p: parseFloat(d.PriceUSD),
    mvrv: parseFloat(d.CapMVRVCur),
    iss: parseFloat(d.IssTotUSD),
  }));
}

async function fetchFunding7d() {
  const now = Date.now();
  const url = `https://www.deribit.com/api/v2/public/get_funding_rate_history?instrument_name=BTC-PERPETUAL&start_timestamp=${now - 7 * 86400000}&end_timestamp=${now}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Deribit ${res.status}`);
  const j = await res.json();
  const rows = Array.isArray(j.result) ? j.result : [];
  if (rows.length < 100) return null;
  // Moyenne du financement horaire sur 7 jours, ramenée à un taux annuel en %
  const mean = rows.reduce((a, r) => a + r.interest_1h, 0) / rows.length;
  return mean * 8760 * 100;
}

export function useCycleData() {
  const [cyc, setCyc] = useState(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(CACHEKEY);
      if (raw) {
        const c = JSON.parse(raw);
        if (Date.now() - c.ts < CACHETTL && c.data?.rp) {
          setCyc(c.data);
          return;
        }
      }
    } catch (e) {}

    let cancelled = false;
    (async () => {
      let data = null;
      try {
        data = deriveCycle(await fetchCoinMetrics());
      } catch (e) {
        console.error('Cycle data fetch failed', e);
      }
      if (!data) return;
      try {
        data.funding7dAnnual = await fetchFunding7d();
      } catch (e) {
        data.funding7dAnnual = null;
      }
      if (cancelled) return;
      setCyc(data);
      try {
        localStorage.setItem(CACHEKEY, JSON.stringify({ ts: Date.now(), data }));
      } catch (e) {}
    })();
    return () => { cancelled = true; };
  }, []);

  return cyc;
}
