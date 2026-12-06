import React from 'react';
import { DS, DSCard } from '../config/design';
import DualPanel from '../components/DualPanel';
import ScenarioBar from '../components/ScenarioBar';
import ScenarioGauge from '../components/ScenarioGauge';
import TimelineVertical from '../components/TimelineVertical';
import FactorList from '../components/FactorList';
import ForecastPanel from '../components/ForecastPanel';
import {
  READING_DATE,
  REVISION_NOTES,
  getBottomProjection,
  ATH_PROJECTION,
  PROJ_SCENARIOS,
  GAUGE_MARK,
  TIMELINE,
  DIFFERENTIATORS,
  INVALIDATION,
} from '../data/projections';

const hud = {
  background: 'rgba(26, 28, 37, 0.85)',
  clipPath: 'polygon(0 0, calc(100% - 12px) 0, 100% 12px, 100% 100%, 12px 100%, 0 calc(100% - 12px))',
  border: '1px solid rgba(204, 255, 0, 0.06)',
  padding: 20,
};

export default function ProjectionsView({ live, calc, mob }) {
  const cyc = calc?.cyc;
  const bottom = getBottomProjection(cyc);
  const rp = calc?.rp;
  // Zone des creux 2018/2022 (MVRV 0,70–0,75) rapportée au prix réalisé du jour
  const mark = rp ? { lo: rp * 0.70, hi: rp * 0.75, label: GAUGE_MARK.label } : GAUGE_MARK;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 48 }}>
      <div>
        <div style={{ fontFamily: 'var(--font-display)', fontSize: 28, fontWeight: 700, color: 'var(--gold)', letterSpacing: '0.02em' }}>
          Où en est le cycle, et ce que disent les prévisions
        </div>
        <div style={{ fontSize: 14, color: 'var(--text-tertiary)' }}>
          Lecture du {READING_DATE} — niveaux recalculés chaque jour, probabilités figées et notées aux échéances.
        </div>
      </div>

      {/* Section 1 : état du creux + prochain sommet */}
      <DualPanel
        panels={[
          { ...bottom, titleColor: 'var(--gold)' },
          { ...ATH_PROJECTION, titleColor: 'var(--gold)' },
        ]}
      />

      {/* Section 2 : prévisions figées */}
      <div>
        <div className="dt-title">Prévisions de prix à 36 mois</div>
        <div className="dt-subtitle">Éventail des trajectoires simulées — lecture centrale (mélange 50/50)</div>
        <div style={{ ...hud, marginTop: 16 }}>
          <ForecastPanel price={live?.price} rp={rp} mob={mob} />
        </div>
      </div>

      {/* Section 3 : trois scénarios */}
      <div>
        <div className="dt-title">Trois scénarios à 12 mois</div>
        <div className="dt-subtitle">Selon le plus bas atteint — probabilités tirées des trajectoires simulées (entre parenthèses : sans loi de puissance)</div>
        <ScenarioBar scenarios={PROJ_SCENARIOS} />
        <ScenarioGauge scenarios={PROJ_SCENARIOS} currentPrice={live?.price} mob={mob} mark={mark} />
      </div>

      {/* Section 4 : ce qui ferait changer de lecture */}
      <div>
        <div className="dt-title">Ce qui ferait changer de lecture</div>
        <div className="dt-subtitle">Repères observables, fixés à l’avance</div>
        <div style={{ ...hud, marginTop: 16, padding: 0 }}>
          {INVALIDATION.map((r, i) => (
            <div key={i} style={{ display: 'grid', gridTemplateColumns: mob ? '1fr' : '1fr 1.4fr', gap: mob ? 4 : 20, padding: '12px 20px', borderBottom: i < INVALIDATION.length - 1 ? `1px solid ${DSCard.borderLight}` : 'none' }}>
              <div style={{ fontSize: 15, fontWeight: 600, color: DS.text }}>{r.si}</div>
              <div style={{ fontSize: 15, color: DS.text2, lineHeight: 1.5 }}>{r.alors}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Section 5 : timeline + facteurs */}
      <div style={{ display: 'grid', gridTemplateColumns: mob ? '1fr' : '1.2fr 1fr', gap: 24, alignItems: 'start' }}>
        <div>
          <div className="dt-title">Chronologie du cycle</div>
          <div style={{ marginTop: 16 }}>
            <TimelineVertical events={TIMELINE} />
          </div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div className="dt-title">Ce qui pèse dans chaque sens</div>
          <FactorList
            title={'▲ ' + DIFFERENTIATORS.reduce.title}
            accent="green"
            items={DIFFERENTIATORS.reduce.items}
          />
          <FactorList
            title={'▼ ' + DIFFERENTIATORS.increase.title}
            accent="red"
            items={DIFFERENTIATORS.increase.items}
          />
        </div>
      </div>

      {/* Section 6 : ce qui a été corrigé */}
      <div>
        <div className="dt-title">Corrigé le {READING_DATE}</div>
        <div className="dt-notes">
          {REVISION_NOTES.map((n, i) => <p key={i}>{n}</p>)}
        </div>
      </div>
    </div>
  );
}
