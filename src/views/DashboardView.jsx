import React from 'react';
import CompositeGauge from '../components/CompositeGauge';
import BottomScoreCard from '../components/BottomScoreCard';
import KeySignals from '../components/KeySignals';
import CycleRoadmap from '../components/CycleRoadmap/CycleRoadmap';
import ImagePlaceholder from '../components/ImagePlaceholder';
import { INFO } from '../config/constants';

export default function DashboardView({ live, calc, hist, mob, onNavigate }) {
  const scoreZone = calc.composite >= 70 ? 'ACCUMULATION' : calc.composite >= 40 ? 'NEUTRE' : 'PRUDENCE';

  return (
    <>
      {/* === HERO BANNER === */}
      <ImagePlaceholder variant="hero" section="dashboard" overlay="bottom" src="/panel2.png">
        <div className="hero-content">
          <div className="hero-content__eyebrow">// CYCLE MONITOR V2.0</div>
          <div className="hero-content__title">
            Bitcoin <span>Cycle</span> Dashboard
          </div>
          <div className="hero-content__subtitle">
            Analyse on-chain, signaux de cycle et scoring composite en temps réel.
          </div>
          {!mob && (
            <div className="hero-content__stats">
              <div className="hero-stat">
                <div className="hero-stat__value">{calc.composite}/100</div>
                <div className="hero-stat__label">Score Composite</div>
              </div>
              <div className="hero-stat">
                <div className="hero-stat__value">{scoreZone}</div>
                <div className="hero-stat__label">Zone</div>
              </div>
            </div>
          )}
        </div>
      </ImagePlaceholder>

      <CycleRoadmap live={live} calc={calc} mob={mob} />

      <div style={{ display: 'grid', gridTemplateColumns: mob ? '1fr' : '2fr 1fr', gap: 24, marginBottom: 24 }}>
        <div className="card" style={{ position: 'relative' }}>
          {/* Card background art — Replace with abstract mesh/circuit illustration */}
          <ImagePlaceholder variant="card-bg" overlay="none" style={{ position: 'absolute' }} />
          <div className="composite-hover-img">
            <img src="/satoshiramen.png" alt="" />
          </div>
          <div className="card-header" style={{ position: 'relative', zIndex: 1 }}>
            <div className="card-title">Bottom Composite Score</div>
            <div className={`card-badge${live.live ? '' : ' card-badge--fetching'}`}>{live.live ? 'LIVE' : 'FETCHING'}</div>
          </div>
          <div className="card-body" style={{ display: 'grid', gridTemplateColumns: mob ? '1fr' : '1fr 1fr', gap: 32, position: 'relative', zIndex: 1 }}>
            <CompositeGauge value={calc.composite} mob={mob} />
            <BottomScoreCard scores={calc.bscores} total={calc.totalScore} mob={mob} />
          </div>
        </div>
        <KeySignals
          signals={[
            { name: 'NUPL', value: calc.nupl?.toFixed(3) || '\u2014', status: calc.nupl < 0 ? 'bull' : calc.nupl > 0.7 ? 'bear' : 'neutral', desc: 'Net Unrealized P/L', pct: Math.min(Math.max((calc.nupl + 1) * 50, 0), 100), info: INFO.nupl },
            { name: 'RSI 14D', value: live.rsi?.toFixed(0) || '\u2014', status: live.rsi < 30 ? 'bull' : live.rsi > 70 ? 'bear' : 'neutral', desc: 'Momentum', pct: live.rsi || 50, info: INFO.rsi },
            { name: 'Puell', value: calc.puell?.toFixed(2) || '\u2014', status: calc.puell < 0.4 ? 'bull' : 'neutral', desc: 'Puell Multiple', pct: Math.min((calc.puell || 0) * 25, 100), info: INFO.puell },
            { name: 'MVRV Z', value: calc.mvrvz?.toFixed(2) || '\u2014', status: calc.mvrvz < 0 ? 'bull' : calc.mvrvz > 6 ? 'bear' : 'neutral', desc: 'Z-Score', pct: Math.min(Math.max((calc.mvrvz + 1) * 15, 0), 100), info: 'Market Value to Realized Value Z-Score' },
          ]}
          onViewAll={onNavigate ? () => onNavigate('onchain') : undefined}
          mob={mob}
        />
      </div>
    </>
  );
}
