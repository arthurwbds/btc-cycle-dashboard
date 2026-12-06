import React from 'react';
import { DS, DSCard } from '../config/design';
import ForecastFan from './ForecastFan';
import { FORECAST_FAN, FORECAST_META, FORECAST_MODELS, FORECAST_SYNTHESIS, FORECAST_TOUCH } from '../data/forecast';

const pct = (p) => (p > 0.995 ? '> 99 %' : Math.round(p * 100) + ' %');
const kd = (v) => Math.round(v / 1000) + ' K$';
const H_LABEL = { 25: 'fin déc. 2026', 91: '3 mois', 182: '6 mois', 365: '12 mois', 730: '24 mois', 1095: '36 mois' };
const FR_M = ['jan.', 'fév.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'];
const frDay = (isoDay) => { const d = new Date(isoDay + 'T00:00:00Z'); return d.getUTCDate() + ' ' + FR_M[d.getUTCMonth()] + ' ' + d.getUTCFullYear(); };

const th = { textAlign: 'right', padding: '8px 10px', fontSize: 12, letterSpacing: '0.06em', color: DSCard.text3, fontWeight: 600, textTransform: 'uppercase', borderBottom: `1px solid ${DSCard.border}` };
const td = { textAlign: 'right', padding: '8px 10px', fontSize: 14, fontFamily: DS.mono, color: DSCard.text2, borderBottom: `1px solid ${DSCard.borderLight}` };
const first = { textAlign: 'left', fontFamily: DS.font, color: DSCard.text };

// Barre de probabilité : longueur + chiffre, jamais la couleur seule
function ProbBar({ p }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 10, justifyContent: 'flex-end' }}>
      <div style={{ width: 90, height: 6, background: DSCard.borderLight, borderRadius: 3, overflow: 'hidden' }}>
        <div style={{ width: `${Math.round(p * 100)}%`, height: '100%', background: DS.accent, opacity: 0.75 }} />
      </div>
      <span style={{ minWidth: 44, textAlign: 'right', fontWeight: 700, color: DSCard.text }}>{pct(p)}</span>
    </div>
  );
}

export default function ForecastPanel({ price, rp, mob, compact }) {
  const t12 = FORECAST_TOUCH['365'];
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <ForecastFan price={price} rp={rp} mob={mob} />
      <div style={{ fontSize: 14, color: DSCard.text2, lineHeight: 1.6 }}>
        Bande claire : 90 % des trajectoires. Bande foncée : 50 %. Trait blanc : médiane. Échelle logarithmique.
        Mélange à parts égales d’un modèle de retour à la tendance (loi de puissance) et d’un tirage sans dérive des 4 dernières années,
        avec une volatilité qui s’adapte. Prévisions figées le {frDay(FORECAST_META.startDate)} à {FORECAST_META.startPrice.toLocaleString('fr-FR')} $ ;
        le point « aujourd’hui » montre où est le prix depuis.
      </div>

      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: 520 }}>
          <thead>
            <tr>
              <th style={{ ...th, textAlign: 'left' }}>Échéance</th>
              <th style={th}>5 %</th><th style={th}>25 %</th><th style={{ ...th, color: DSCard.text }}>Médiane</th><th style={th}>75 %</th><th style={th}>95 %</th>
            </tr>
          </thead>
          <tbody>
            {FORECAST_FAN.map((r) => (
              <tr key={r.days}>
                <td style={{ ...td, ...first }}>{H_LABEL[r.days]}</td>
                <td style={td}>{kd(r.q[0])}</td><td style={td}>{kd(r.q[2])}</td>
                <td style={{ ...td, color: DSCard.text, fontWeight: 700 }}>{kd(r.q[3])}</td>
                <td style={td}>{kd(r.q[4])}</td><td style={td}>{kd(r.q[6])}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {!compact && (
        <div style={{ display: 'grid', gridTemplateColumns: mob ? '1fr' : '1fr 1fr', gap: 20 }}>
          <div>
            <div style={{ fontSize: 13, letterSpacing: '0.08em', color: DS.gold, fontWeight: 600, textTransform: 'uppercase', marginBottom: 8 }}>
              Probabilité de toucher le niveau sous 12 mois (clôture)
            </div>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead><tr><th style={{ ...th, textAlign: 'left' }}>Événement</th><th style={th}>Mélange 50/50</th><th style={th}>Jugement (fourchette)</th></tr></thead>
              <tbody>
                {[['Sous 40 K$', t12['<40K'], 0], ['Sous 35 K$', t12['<35K'], 1], ['Sous 30 K$', t12['<30K'], 2], ['Sous 25 K$', t12['<25K'], 3], ['Retour au-dessus de 52 K$', t12['>52K'], 4]].map(([l, p, i]) => (
                  <tr key={l}>
                    <td style={{ ...td, ...first }}>{l}</td>
                    <td style={td}><ProbBar p={p} /></td>
                    <td style={td}>{FORECAST_SYNTHESIS[i].label || pct(FORECAST_SYNTHESIS[i].p)} <span style={{ color: DSCard.text3 }}>({FORECAST_SYNTHESIS[i].range})</span></td>
                  </tr>
                ))}
                <tr>
                  <td style={{ ...td, ...first }}>Nouvel ATH</td>
                  <td style={td}><ProbBar p={FORECAST_TOUCH['1095']['>126.198K']} /></td>
                  <td style={td}>{pct(FORECAST_SYNTHESIS[5].p)} <span style={{ color: DSCard.text3 }}>({FORECAST_SYNTHESIS[5].range})</span></td>
                </tr>
              </tbody>
            </table>
            <div style={{ fontSize: 13, color: DSCard.text3, marginTop: 8, lineHeight: 1.5 }}>
              Nouvel ATH : sous 36 mois pour le mélange, avant fin 2029 pour le jugement. En mèche (plus bas en séance), compter environ 77 %, 53 % et 28 % pour 40, 35 et 30 K$.
              Le jugement n’est pas une sortie de modèle.
            </div>
          </div>
          <div>
            <div style={{ fontSize: 13, letterSpacing: '0.08em', color: DS.gold, fontWeight: 600, textTransform: 'uppercase', marginBottom: 8 }}>
              Ce que dit chaque modèle
            </div>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead><tr><th style={{ ...th, textAlign: 'left' }}>Modèle</th><th style={th}>Médiane 12 m</th><th style={th}>&lt; 40 K$</th><th style={th}>&lt; 30 K$</th><th style={th}>ATH 36 m</th></tr></thead>
              <tbody>
                {FORECAST_MODELS.filter((m) => m.id !== 'plx_r').map((m) => (
                  <tr key={m.id}>
                    <td style={{ ...td, ...first, fontWeight: m.id === 'MIX50' ? 700 : 400 }}>{m.name}</td>
                    <td style={td}>{kd(m.median12)}</td><td style={td}>{pct(m.lt40)}</td><td style={td}>{pct(m.lt30)}</td><td style={td}>{pct(m.ath36)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div style={{ fontSize: 13, color: DSCard.text3, marginTop: 8, lineHeight: 1.5 }}>
              L’écart entre les lignes est l’incertitude réelle : tout dépend du poids donné au retour à la tendance.
              En validation (2015–2026), la loi de puissance bat le tirage sans dérive à 12 et 24 mois, pas avant ; elle vient de subir sa pire série d’erreurs.
            </div>
          </div>
        </div>
      )}

      <div style={{ fontSize: 13, color: DSCard.text3, lineHeight: 1.6, borderTop: `1px solid ${DSCard.borderLight}`, paddingTop: 12 }}>
        Prévisions enregistrées le {frDay(FORECAST_META.frozenAt.slice(0, 10))} à {FORECAST_META.frozenAt.slice(11, 16)} UTC (empreintes {FORECAST_META.sha256.join(' et ')}…), non modifiables.
        Elles seront notées contre les prix réalisés aux échéances : {FORECAST_META.scoring.map(frDay).join(', ')}.
        Modélisation probabiliste, pas un conseil d’investissement.
      </div>
    </div>
  );
}
