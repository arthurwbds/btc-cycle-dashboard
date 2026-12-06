// Analyse de durée par zone — combien de temps le prix reste à chaque niveau de profondeur
// 5 zones de la moins profonde (Zone 1) à la plus profonde (Zone 5)

// Dates mesurées sur les clôtures quotidiennes (Coin Metrics), cycle courant :
//   Zone 1 : 10 oct. 2025 (sous la 111d MA)   Zone 2 : 29 jan. 2026 (sous la 2Y MA)
//   Zone 3 : 14 nov. 2026 (durablement sous la 200W MA ; premières clôtures dessous dès le 5 juin)
//   Zone 4 : 4 déc. 2026 (sous le Realized Price)
const ZONE4_ENTRY_DATE = '2026-12-04';
const usd = (v) => '$' + Math.round(v).toLocaleString('en-US');

function daysSince(dateStr) {
  return Math.floor((Date.now() - new Date(dateStr).getTime()) / 86400000);
}

export const ZONE_1 = {
  title: 'Zone 1 : Sous la 111d MA, au-dessus de la 2-Year MA',
  subtitle: 'Bear confirmé',
  columns: ['Cycle', 'Passage sous 111d MA', 'Passage sous 2Y MA', 'Durée dans la zone', 'Type de sortie', 'Écart entrée / sortie'],
  rows: [
    { cycle: '2014-15', col1: '~Fév. 2014', col2: '~Déc. 2014', duration: '~10 mois', exitType: 'Vers le bas', gap: '...' },
    { cycle: '2018', col1: '~Fév. 2018', col2: '~Nov. 2018', duration: '~9 mois (lente descente à $6-8K)', exitType: 'Vers le bas', gap: '74.3% / 14.2%' },
    { cycle: '2022', col1: '~Déc. 2021', col2: '~Mai 2022', duration: '~5 mois', exitType: 'Vers le bas', gap: '48.5% / 13.8%' },
    { cycle: '2025-26', col1: '10 oct. 2025', col2: '29 jan. 2026', duration: '3,6 mois', exitType: 'Vers le bas', gap: '32.6% / 10.3%', isCurrent: true },
  ],
  trend: 'Variable — dépend de la vitesse du crash',
};

export function getZone2() {
  return {
    title: 'Zone 2 : Sous la 2-Year MA, au-dessus de la 200-Week MA',
    subtitle: 'Entrée en zone bottom',
    columns: ['Cycle', 'Passage sous 2Y MA', 'Passage sous 200W MA', 'Durée dans la zone', 'Type de sortie', 'Écart entrée / sortie'],
    rows: [
      { cycle: '2014-15', col1: '~Déc. 2014', col2: '~Août 2015 (200W dispo. depuis peu)', duration: '~8 mois', exitType: 'Vers le bas', gap: '...' },
      { cycle: '2018', col1: '~Nov. 2018', col2: 'Jamais (à ~1% près)', duration: '~6 mois (nov. 2018 → mai 2019)', exitType: 'Vers le haut', gap: '44.4% / 43.3%' },
      { cycle: '2022', col1: '~Mai 2022', col2: '~Juin 2022', duration: '~1 mois', exitType: 'Vers le bas', gap: '38.1% / 38.2%' },
      { cycle: '2025-26', col1: '29 jan. 2026', col2: '5 juin 2026 (1re clôture) ; durablement le 14 nov. 2026', duration: '~9,5 mois, dont 5 passages brefs sous la 200W MA de juin à août', exitType: 'Vers le bas', gap: '32.5% / —', isCurrent: true },
    ],
    trend: 'Un mois en 2022, six à neuf mois en 2015, 2018 et 2026 : pas de tendance nette',
  };
}

export function getZone3(cyc) {
  const w200 = usd(cyc?.sma1400 || 68455), rp = usd(cyc?.rp || 51799);
  const gapPct = Math.round(((cyc?.sma1400 || 68455) / (cyc?.rp || 51799) - 1) * 100);
  return {
  title: 'Zone 3 : 200-Week MA ↔ Realized Price',
  subtitle: 'Entre les deux métriques plancher historiques',
  columns: ['Cycle', 'Comportement', 'Durée dans la zone', 'Type de sortie', 'Écart entrée / sortie'],
  rows: [
    {
      cycle: '2015',
      behavior: 'RP (~$260) au-dessus de 200W MA (~$185). Le prix est passé sous le RP d\'abord, puis sous la 200W MA ~3 mois plus tard.',
      duration: '~3 mois (oct. 2014 → jan. 2015)',
      exitType: 'Vers le bas',
      gap: '...',
    },
    {
      cycle: '2018',
      behavior: 'RP (~$4,000) au-dessus de 200W MA (~$3,100). Le prix est passé sous le RP mais jamais durablement sous la 200W MA (bottom $3,122 à ~1% de la 200W).',
      duration: '~4.5 mois (nov. 2018 → avr. 2019)',
      exitType: 'Vers le haut',
      gap: '-55.9% / -55.5%',
    },
    {
      cycle: '2022',
      behavior: '200W MA (~$23K) au-dessus du RP (~$20.6K). Les deux cassés en quelques jours (juin 2022).',
      duration: '~1 jour (croisement 14-15 juin)',
      exitType: 'Vers le bas',
      gap: '-2.8% / -3.3%',
    },
    {
      cycle: '2025-26',
      behavior: '200W MA (' + w200 + ') au-dessus du RP (' + rp + '). Durablement sous la 200W MA le 14 nov. 2026, puis sous le RP le 4 déc. 2026.',
      duration: '20 jours (14 nov. → 4 déc. 2026)',
      exitType: 'Vers le bas',
      gap: '—',
      isCurrent: true,
    },
  ],
  trend: 'Le prix est passé sous le RP dans les quatre cycles. La 200W MA est au-dessus du RP depuis 2022.',
  notes: [
    'En 2015 et 2018, le RP était au-dessus de la 200W MA — le prix a cassé le RP en premier.',
    'En 2022 et 2026, la 200W MA était au-dessus du RP — le prix a cassé la 200W MA en premier.',
    'Actuellement : 200W MA (' + w200 + ') ' + gapPct + ' % au-dessus du RP (' + rp + '). Elle n’a pas servi de plancher.',
  ],
  };
}

export function getZone4(cyc, price) {
  const rp = usd(cyc?.rp || 51799);
  const days = cyc?.daysUnderRP ?? daysSince(ZONE4_ENTRY_DATE);
  const mvrv = price && cyc?.rp ? (price / cyc.rp).toFixed(2) : '0.86';
  const inZone = cyc ? cyc.underRP : true;
  return {
  title: 'Zone 4 : Realized Price ↔ CVDD ↔ Balanced Price',
  subtitle: 'Sous-évaluation extrême',
  columns: ['Cycle', 'Comportement', 'Durée dans la zone', 'Type de sortie', 'Écart entrée / sortie'],
  rows: [
    {
      cycle: '2015',
      behavior: 'RP (~$260) > BP (~$237) > CVDD (~$70). MVRV ~0.55-0.60. Prix $152 sous RP et BP mais bien au-dessus de CVDD (2.2× CVDD).',
      duration: '~12 mois (oct. 2014 → oct. 2015)',
      exitType: 'Vers le haut',
      gap: '...',
    },
    {
      cycle: '2018',
      behavior: 'RP (~$4,000) > BP (~$3,519) > CVDD (~$2,200). MVRV ~0.75-0.80. Prix $3,122 sous RP et BP mais au-dessus de CVDD (1.4× CVDD).',
      duration: '~5 mois (nov. 2018 → avr. 2019)',
      exitType: 'Vers le haut',
      gap: '42.9% / 30.9%',
    },
    {
      cycle: '2022',
      behavior: 'RP (~$20.6K) > BP (~$15,971) ≈ CVDD (~$15,400). MVRV 0.75. Prix $15,476 proche de BP et CVDD (1.0× CVDD).',
      duration: '~5 mois (juin → nov. 2022)',
      exitType: 'Vers le haut',
      gap: '37.1% / 33.3%',
    },
    {
      cycle: '2025-26',
      behavior: 'RP (' + rp + ') > CVDD (≥ $46K, dernière valeur fiable de fév. 2026) > BP ($37,990, fév. 2026). Première clôture sous le RP le 4 déc. 2026, avec un MVRV de 0,87 dès le premier jour. Plus bas $40,782 le 5 déc. MVRV actuel : ' + mvrv,
      duration: inZone ? 'En cours (' + days + ' clôtures sous le RP)' : days + ' clôtures sous le RP, ressorti par le haut',
      exitType: inZone ? 'Dans la zone' : 'Vers le haut (à confirmer)',
      gap: '—',
      isCurrent: true,
    },
  ],
  trend: 'RP > BP > CVDD dans tous les cycles précédents. Le prix était toujours sous le RP — le plancher était CVDD puisque BP était au-dessus. Le prix s\'est approché de CVDD à chaque cycle (2.2× → 1.4× → 1.0×). Maintenant que CVDD > BP, BP pourrait être le plancher ultime.',
  };
}

export const ZONE_5 = {
  title: 'Zone 5 : CVDD ↔ Balanced Price',
  subtitle: 'Bottom de capitulation',
  columns: ['Cycle', 'Comportement', 'Durée dans la zone', 'Type de sortie', 'Écart entrée / sortie'],
  rows: [
    {
      cycle: '2015',
      behavior: 'BP (~$237) au-dessus de CVDD (~$70). Prix $224 brièvement sous BP (0.95×) mais bien au-dessus de CVDD (3.2×).',
      duration: 'Mèche brève',
      exitType: 'Vers le haut',
      gap: '...',
    },
    {
      cycle: '2018',
      behavior: 'BP (~$3,519) au-dessus de CVDD (~$2,200). Prix $3,195 brièvement sous BP (0.91×) mais au-dessus de CVDD (1.45×).',
      duration: '~2-3 semaines',
      exitType: 'Vers le haut',
      gap: '-37.6% / -37.3%',
    },
    {
      cycle: '2022',
      behavior: 'BP (~$15,971) proche de CVDD (~$15,400). Prix $15,758 brièvement sous BP (0.99×), à peine au-dessus de CVDD (1.02×).',
      duration: 'Mèche brève (crash FTX)',
      exitType: 'Vers le haut',
      gap: '-8.7% / -8.3%',
    },
    {
      cycle: '2025-26',
      behavior: 'CVDD (≥ $46K, fév. 2026) au-dessus de BP ($37,990, fév. 2026). Avec une clôture à $42,835 le 5 déc. 2026, le prix est probablement déjà sous le CVDD et encore au-dessus de BP. À confirmer : le flux de ces deux mesures est en panne.',
      duration: 'Probablement entamée (non vérifiable)',
      exitType: 'À confirmer',
      gap: '—',
      isCurrent: true,
    },
  ],
  trend: 'BP était au-dessus de CVDD dans tous les cycles précédents. Le prix passait sous BP mais restait au-dessus de CVDD. En 2025-26, CVDD > BP pour la première fois — BP est le plancher ultime.',
  notes: [
    'Dans tous les cycles précédents, BP était au-dessus de CVDD. Le prix a touché/traversé BP mais jamais durablement sous CVDD.',
    'En 2025-26, CVDD est passé au-dessus de BP pour la première fois — BP est le vrai plancher bas.',
    'BP est remarquablement précis comme indicateur de bottom. Ratio prix/BP au bottom : 0.95 → 0.91 → 0.99.',
  ],
};

export function getAllZones(cyc, price) {
  return [ZONE_1, getZone2(), getZone3(cyc), getZone4(cyc, price), ZONE_5];
}

export const ZONE_DEFINITIONS = [
  { id: 1, name: 'Au-dessus des MAs clés', shortName: 'Z1', desc: 'Bull terminé', colorHex: '#CCFF00' },
  { id: 2, name: 'Sous la 2Y MA, au-dessus de la 200W MA', shortName: 'Z2', desc: 'Sous tendance LT', colorHex: '#D4A843' },
  { id: 3, name: 'Sous la 200W MA, au-dessus du RP', shortName: 'Z3', desc: 'Territoire rare', colorHex: '#E8732A' },
  { id: 4, name: 'RP \u2194 CVDD \u2194 BP', shortName: 'Z4', desc: 'Tous en perte', colorHex: '#FF003C' },
  { id: 5, name: 'CVDD \u2194 Balanced Price', shortName: 'Z5', desc: 'Bottom absolu', colorHex: '#7A1B1B' },
];

// Durées en mois par zone. Cycle courant : dates mesurées ci-dessus.
export function getZoneDurationData(cyc) {
  const z4Days = cyc?.daysUnderRP ?? daysSince(ZONE4_ENTRY_DATE);
  return [
    { cycle: '2014-15', zones: [10, 8, 1, 12, 0.1] },
    { cycle: '2018', zones: [9, 6, 0.5, 5, 0.7] },
    { cycle: '2022', zones: [5, 1, 0.03, 5, 0.1] },
    { cycle: '2025-26', zones: [3.6, 9.5, 0.65, Math.max(0.1, z4Days / 30.4), 0], isCurrent: true },
  ];
}

export function getCurrentZoneStatus(cyc) {
  const days = cyc?.daysUnderRP ?? daysSince(ZONE4_ENTRY_DATE);
  // Zone mesurée sur la dernière clôture ; par défaut Zone 4 (sous le Realized Price depuis le 4 déc. 2026)
  const active = cyc?.zone >= 1 ? cyc.zone : 4;
  // Durée médiane en Zone 4 aux cycles passés : ~5 mois ≈ 152 jours
  const raw = days / 152;
  const activeProgress = active === 4 ? Math.min(0.85, Math.max(0.12, Math.sqrt(raw))) : 0.5;
  const past = { 1: '3,6 mois', 2: '9,5 mois', 3: '20 jours', 4: days + ' j sous le RP' };
  const zones = [1, 2, 3, 4, 5].map((id) => ({
    id,
    state: id === active ? 'active' : (id < active || (id <= 4 && active < 4)) ? 'completed' : 'future',
    duration: id === active ? (id === 4 ? days + 'j écoulés' : 'retour dans la zone') : (past[id] || '\u2014'),
  }));
  if (active === 4) zones[4].duration = 'à confirmer';
  return { activeZone: active, activeProgress, zones };
}
