import React from 'react';
import { DS } from '../config/design';
import { FORECAST_FAN, FORECAST_META } from '../data/forecast';
import { ATH } from '../config/constants';

// Éventail des prévisions figées le 6 déc. 2026 (mélange 50/50), échelle logarithmique.
// Remplace l'ancienne simulation aléatoire à dérive fixe (−30 %/an), qui n'était validée sur rien.
const QI = { q5: 0, q25: 2, q50: 3, q75: 4, q95: 6 };
const fmtK = (v) => '$' + Math.round(v / 1000) + 'K';

export default function ForecastFan({ price, rp, mob }) {
  const W = mob ? 360 : 760, H = mob ? 260 : 360;
  const PL = 46, PR = mob ? 52 : 64, PT = 18, PB = 34;
  const start = new Date(FORECAST_META.startDate + 'T00:00:00Z').getTime();
  const pts = [{ days: 0, q: Array(7).fill(FORECAST_META.startPrice) }, ...FORECAST_FAN];
  const maxDays = pts[pts.length - 1].days;
  const lo = Math.log(12000), hi = Math.log(600000);
  const tX = (d) => PL + (d / maxDays) * (W - PL - PR);
  const tY = (v) => PT + ((hi - Math.log(v)) / (hi - lo)) * (H - PT - PB);

  const path = (i) => pts.map((p, j) => (j ? 'L' : 'M') + tX(p.days).toFixed(1) + ',' + tY(p.q[i]).toFixed(1)).join('');
  const band = (iu, il, opacity) => {
    const up = pts.map((p, j) => (j ? 'L' : 'M') + tX(p.days).toFixed(1) + ',' + tY(p.q[iu]).toFixed(1)).join('');
    const down = [...pts].reverse().map((p) => 'L' + tX(p.days).toFixed(1) + ',' + tY(p.q[il]).toFixed(1)).join('');
    return <path d={up + down + 'Z'} fill={DS.accent} opacity={opacity} />;
  };

  const yTicks = [15000, 25000, 40000, 60000, 100000, 150000, 250000, 400000];
  const xTicks = [
    { d: 0, l: 'déc. 2026' }, { d: 182, l: '+6 m' }, { d: 365, l: '+12 m' },
    { d: 730, l: '+24 m' }, { d: 1095, l: '+36 m' },
  ];
  const last = pts[pts.length - 1];
  const nowDays = Math.max(0, Math.min(maxDays, (Date.now() - start) / 86400000));
  const refs = [
    { v: ATH, l: 'ATH', dash: '6,4' },
    rp ? { v: rp, l: 'Prix réalisé', dash: '2,4' } : null,
  ].filter(Boolean);
  const fs = mob ? 9 : 11;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%', height: 'auto', display: 'block' }} role="img"
      aria-label="Éventail des prévisions de prix du bitcoin sur 36 mois, figées le 6 décembre 2026">
      {yTicks.map((v) => (
        <g key={v}>
          <line x1={PL} y1={tY(v)} x2={W - PR} y2={tY(v)} stroke={DS.borderLight} strokeWidth={0.6} />
          <text x={PL - 6} y={tY(v) + 3} fill={DS.text3} fontSize={fs - 1} textAnchor="end" fontFamily={DS.mono}>{fmtK(v)}</text>
        </g>
      ))}
      {xTicks.map((t) => (
        <text key={t.d} x={tX(t.d)} y={H - 10} fill={DS.text3} fontSize={fs} textAnchor={t.d === 0 ? 'start' : 'middle'} fontFamily={DS.mono}>{t.l}</text>
      ))}

      {band(QI.q95, QI.q5, 0.09)}
      {band(QI.q75, QI.q25, 0.18)}
      <path d={path(QI.q50)} fill="none" stroke={DS.text} strokeWidth={2.2} />
      {pts.slice(1).map((p) => (
        <circle key={p.days} cx={tX(p.days)} cy={tY(p.q[QI.q50])} r={3.2} fill={DS.bg} stroke={DS.text} strokeWidth={1.6} />
      ))}

      {refs.map((r) => (
        <g key={r.l}>
          <line x1={PL} y1={tY(r.v)} x2={W - PR} y2={tY(r.v)} stroke={DS.gold} strokeWidth={1} strokeDasharray={r.dash} opacity={0.7} />
          <text x={W - PR - 6} y={tY(r.v) - 4} fill={DS.gold} fontSize={fs - 1} fontFamily={DS.mono} textAnchor="end">{r.l + ' ' + fmtK(r.v)}</text>
        </g>
      ))}

      {/* Étiquettes directes à 36 mois */}
      {[['95 %', QI.q95, 0.75], ['75 %', QI.q75, 0.9], ['médiane', QI.q50, 1], ['25 %', QI.q25, 0.9], ['5 %', QI.q5, 0.75]].map(([l, i, o]) => (
        <g key={l} opacity={o}>
          <text x={W - PR + 5} y={tY(last.q[i]) - 1} fill={i === QI.q50 ? DS.text : DS.accent} fontSize={fs - 1} fontFamily={DS.mono} fontWeight={i === QI.q50 ? 700 : 500}>{l}</text>
          <text x={W - PR + 5} y={tY(last.q[i]) + fs} fill={DS.text2} fontSize={fs - 1} fontFamily={DS.mono}>{fmtK(last.q[i])}</text>
        </g>
      ))}

      {/* Départ figé et prix du jour */}
      <circle cx={tX(0)} cy={tY(FORECAST_META.startPrice)} r={4} fill={DS.text} />
      {price > 0 && (
        <g>
          <circle cx={tX(nowDays)} cy={tY(price)} r={5} fill={DS.accent} stroke={DS.bg} strokeWidth={1.5} />
          <text x={tX(nowDays) + 2} y={tY(price) + 20} fill={DS.accent} fontSize={fs} fontFamily={DS.mono} fontWeight={700}>
            {'aujourd’hui ' + fmtK(price)}
          </text>
        </g>
      )}
    </svg>
  );
}
