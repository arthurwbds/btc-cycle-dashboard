import React from 'react';
import { DS, DSCard } from '../config/design';
import { SCENARIOS, TIMING, LOW_SO_FAR, EXHAUST_AS_OF } from '../config/constants';
import { fP, isFake } from '../utils/format';
import StatCard from '../components/StatCard';
import ScenarioZoneChart from '../components/ScenarioZoneChart';
import ExhaustionPanel from '../components/ExhaustionPanel';
import ImagePlaceholder from '../components/ImagePlaceholder';

export default function ScenariosView({ live, calc, mob }) {
  const d = live.deltas || {};
  // Plus bas du cycle à ce jour (mèche connue, ou clôture plus basse depuis)
  const lowSoFar = Math.min(LOW_SO_FAR.wick, calc.cyc?.lowClose || Infinity, live.price || Infinity);
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      {/* Section banner — Replace with Monte Carlo / simulation visualization */}
      <ImagePlaceholder variant="section" section="scenarios" overlay="bottom" src="/panel5.png" />
      <div className="stat-grid">
        <StatCard label="Distance ATH" value={`${calc.drop.toFixed(1)}%`} detail={`${calc.dATH} jours`} delta={d.price} status="neutral" fake={isFake(live.fakes, 'price')} />
        <StatCard label="Depuis l'ATH" value={`J+${calc.dATH}`} detail="Creux passés : J+364 à J+406" status="neutral" />
        <StatCard label="Sous le prix réalisé" value={calc.daysUnderRP != null ? (calc.underRP ? `J+${calc.daysUnderRP}` : `${calc.daysUnderRP} j, ressorti`) : (calc.underRP ? 'Oui' : 'Non')} detail="Creux passés : 134 à 304 j" status="neutral" />
        <StatCard label="Next Halving" value={`J-${calc.dNH}`} detail="~Avr 2028" status="neutral" />
      </div>

      <div className="card">
        <div className="card-header">
          <div className="card-title">🔮 Scénarios à 12 mois</div>
          <div className="card-badge">{`Prix: $${fP(live.price)}`}</div>
        </div>
        <div className="card-body">
          <div style={{ display: 'grid', gridTemplateColumns: mob ? '1fr' : '1fr 1fr', gap: 16 }}>
            {SCENARIOS.map((s, i) => {
              const inRange = lowSoFar >= s.r[0] * 1000 && lowSoFar < s.r[1] * 1000;
              return (
                <div key={i} style={{ padding: '18px 20px', borderRadius: 12, border: `1.5px solid ${s.hl ? s.c : DSCard.border}`, background: s.hl ? 'rgba(204,255,0,0.04)' : DSCard.bgHover, position: 'relative', overflow: 'hidden' }}>
                  {s.hl && <div style={{ position: 'absolute', top: 0, right: 0, padding: '3px 10px', fontSize: 13, fontWeight: 700, background: s.c, color: DS.bg, borderRadius: '0 0 0 8px' }}>LE PLUS PROBABLE</div>}
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12, marginTop: s.hl ? 16 : 0 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <div style={{ width: 10, height: 10, borderRadius: '50%', background: s.c }} />
                      <div style={{ fontWeight: 700, fontSize: 15 }}>{s.l}</div>
                    </div>
                    <div style={{ fontSize: 20, fontWeight: 700, fontFamily: DS.mono, color: s.c }}>{`${s.p}%`}</div>
                  </div>
                  <div style={{ fontSize: 15, color: DSCard.text2, marginBottom: 12 }}>{s.z} <span style={{ color: DSCard.text3 }}>· sans loi de puissance : {s.pNoPL} %</span></div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                    <div style={{ padding: '8px 10px', background: DSCard.borderLight, borderRadius: 8 }}>
                      <div style={{ fontSize: 13, color: DSCard.text3, marginBottom: 2 }}>PLUS BAS</div>
                      <div style={{ fontSize: 14, fontWeight: 600, fontFamily: DS.mono }}>{s.rl}</div>
                    </div>
                    <div style={{ padding: '8px 10px', background: DSCard.borderLight, borderRadius: 8 }}>
                      <div style={{ fontSize: 13, color: DSCard.text3, marginBottom: 2 }}>DRAWDOWN</div>
                      <div style={{ fontSize: 14, fontWeight: 600, fontFamily: DS.mono, color: DSCard.down }}>{`${s.dd[0]}% / ${s.dd[1]}%`}</div>
                    </div>
                  </div>
                  {inRange && <div style={{ marginTop: 10, padding: '4px 10px', background: 'rgba(204,255,0,0.08)', borderRadius: 6, fontSize: 14, color: DSCard.up, fontWeight: 600, textAlign: 'center' }}>Plus bas du cycle à ce jour dans cette zone (${fP(lowSoFar)})</div>}
                </div>
              );
            })}
          </div>
          <div style={{ fontSize: 14, color: DSCard.text3, marginTop: 14, lineHeight: 1.6 }}>
            Probabilités tirées des trajectoires simulées, figées le 6 déc. 2026 et notées aux échéances. Plus bas médian simulé des 12 prochains mois : 37 K$.
            Détail dans l’onglet Prévisions.
          </div>
        </div>
      </div>

      <div className="card">
        <div className="card-header"><div className="card-title">⏱ Repères de temps</div></div>
        <div className="card-body">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {TIMING.map((t, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 16, padding: '14px 16px', background: DSCard.borderLight, borderRadius: 10 }}>
                <div style={{ width: 40, height: 40, borderRadius: 10, background: `rgba(204,255,0,0.12)`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16, fontWeight: 700, fontFamily: DS.mono, color: DSCard.accent, flexShrink: 0 }}>{`${i + 1}`}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 600, fontSize: 16, marginBottom: 2 }}>{t.m}</div>
                  <div style={{ fontSize: 15, color: DSCard.text2 }}>{t.calc}</div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontWeight: 700, fontSize: 14, fontFamily: DS.mono, color: DSCard.accent }}>{t.result}</div>
                  <div style={{ fontSize: 14, color: DSCard.text3 }}>{t.note}</div>
                </div>
              </div>
            ))}
            <div style={{ marginTop: 8, padding: '12px 16px', background: 'rgba(204,255,0,0.04)', borderRadius: 10, border: '1px solid rgba(204,255,0,0.12)' }}>
              <div style={{ fontSize: 16, fontWeight: 600, color: DSCard.accent, marginBottom: 4 }}>Fenêtre du creux : déc. 2026 – mai 2027</div>
              <div style={{ fontSize: 15, color: DSCard.text2, lineHeight: 1.5 }}>L’ancienne convergence « sept.–nov. 2026 » ne s’est pas réalisée : le prix a cassé son prix réalisé le 4 déc. 2026. Avec trois à cinq cas passés, ces repères encadrent une période, ils ne donnent pas une date.</div>
            </div>
          </div>
        </div>
      </div>

      <div className="card">
        <div className="card-header"><div className="card-title">🗺 Carte des Zones de Prix</div></div>
        <div className="card-body"><ScenarioZoneChart price={live.price} low={lowSoFar} mob={mob} levels={calc.liveLevels} /></div>
      </div>

      <div className="card">
        <div className="card-header">
          <div className="card-title">🔥 Phases d'Exhaustion</div>
          <div className="card-badge">{`APPRÉCIATION ${EXHAUST_AS_OF.toUpperCase()}`}</div>
        </div>
        <div className="card-body">
          <ExhaustionPanel pct={calc.exhaustPct} mob={mob} />
        </div>
      </div>
    </div>
  );
}
