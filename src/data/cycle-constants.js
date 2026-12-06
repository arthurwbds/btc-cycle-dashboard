// Données historiques des cycles Bitcoin
// Tables statiques (constantes) + fonctions dynamiques pour les valeurs temps-réel
// Révision du 6 déc. 2026 : durées et drawdowns mesurés en clôture, MVRV aux creux corrigés,
// colonne « Actuel » recalculée chaque jour par useCycleData.

const ATH_PRICE = 126198;
const ATH_DATE = '2025-10-06';
const HALVING_DATE = '2024-04-19';

function daysSince(dateStr) {
  return Math.floor((Date.now() - new Date(dateStr).getTime()) / 86400000);
}

const usd = (v) => '$' + Math.round(v).toLocaleString('en-US');
const FR_MONTHS = ['jan.', 'fév.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'];
export const frDate = (isoDay) => {
  const d = new Date(isoDay + 'T00:00:00Z');
  return d.getUTCDate() + ' ' + FR_MONTHS[d.getUTCMonth()] + ' ' + d.getUTCFullYear();
};

// --- Tables dynamiques (acceptent des données live) ---
// `cyc` vient de useCycleData : clôtures et prix réalisé recalculés chaque jour.

export function getCycleKeyDates(price, cyc) {
  const dd = price ? ((price / ATH_PRICE - 1) * 100) : null;
  const ddStr = dd !== null ? dd.toFixed(1) + '% à ce jour' : '-66% (6 déc. 2026)';
  const lowDate = cyc?.lowDate ? frDate(cyc.lowDate) : '5 déc. 2026';
  const lowClose = cyc?.lowClose ? usd(cyc.lowClose) : '$42,835';
  return {
    columns: ['Événement', 'Cycle 4 (Actuel)', 'Cycle 3', 'Cycle 2', 'Cycle 1'],
    rows: [
      { event: 'Halving', c4: '19 avr. 2024', c3: '11 mai 2020', c2: '9 juil. 2016', c1: '28 nov. 2012' },
      { event: 'Date ATH', c4: '6 oct. 2025', c3: '10 nov. 2021', c2: '17 déc. 2017', c1: '30 nov. 2013' },
      { event: 'Prix ATH', c4: '$126,198', c3: '$69,000', c2: '$19,783', c1: '$1,163' },
      { event: 'Date bottom', c4: 'Non confirmé — plus bas à ce jour : ' + lowDate, c3: '21 nov. 2022', c2: '15 déc. 2018', c1: '14 jan. 2015' },
      { event: 'Prix bottom', c4: lowClose + ' en clôture (mèche $40,782 le 5 déc. 2026)', c3: '$15,476', c2: '$3,122', c1: '$152' },
      { event: 'Drawdown', c4: ddStr, c3: '-78%', c2: '-84%', c1: '-87%' },
    ],
  };
}

export function getCycleDuration() {
  const daysFromATH = daysSince(ATH_DATE);
  const daysFromHalving = daysSince(HALVING_DATE);
  return {
    columns: ['Métrique', 'Cycle 4 (Actuel)', 'Cycle 3', 'Cycle 2', 'Cycle 1', 'Moyenne'],
    note: "ATH → Bottom mesuré en clôture. Avec trois cycles, l'intervalle de prédiction honnête à 95 % va de 261 à 496 jours : la fenêtre « 363–410 jours » n'était pas une constante. Le cycle 4 a déjà dépassé les trois précédents. Seul l'écart entre sommets résiste au test statistique (p ≤ 0,003).",
    rows: [
      { metric: 'Halving → ATH', c4: '535', c3: '548', c2: '526', c1: '367', avg: '494' },
      { metric: 'ATH → Bottom (clôture)', c4: '≥ ' + daysFromATH + ' (creux non confirmé)', c3: '366', c2: '364', c1: '406', avg: '379 (intervalle 261–496)' },
      { metric: 'Halving → Bottom', c4: '≥ ' + daysFromHalving, c3: '924', c2: '889', c1: '777', avg: '863' },
      { metric: 'Bottom → Halving suivant', c4: 'À déterminer', c3: '514', c2: '512', c1: 'N/A', avg: '513' },
      { metric: 'ATH précédent → ATH', c4: '1 428', c3: '1 423', c2: '1 473', c1: '—', avg: '1 441' },
    ],
  };
}

export function getMvrvAtBottom(price, rp, cyc) {
  const rpVal = cyc?.rp || rp || 51799;
  const currentMvrv = price ? (price / rpVal).toFixed(2) : '0.86';
  const priceStr = price ? usd(price) : '$44,700';
  const under = price ? price < rpVal : true;
  const daysTxt = cyc?.daysUnderRP ? ' (' + cyc.daysUnderRP + ' clôtures dessous)' : '';
  return {
    columns: ['Cycle', 'MVRV au bottom', 'Implication'],
    note: "Équivalents aujourd'hui : MVRV 0,75 → " + usd(rpVal * 0.75) + ' ; 0,70 → ' + usd(rpVal * 0.70) + ' ; 0,56 → ' + usd(rpVal * 0.56)
      + '. Un peu moins en pratique : le prix réalisé baisse de 14 à 27 % par an quand le MVRV est sous 1,25.',
    rows: [
      { cycle: 'Actuel', mvrv: currentMvrv + ' (prix ' + priceStr + ' / RP ' + usd(rpVal) + ')', implication: under ? 'Sous le Realized Price depuis le 4 déc. 2026' + daysTxt : 'Revenu au-dessus du Realized Price', isCurrent: true },
      { cycle: 'Mars 2020', mvrv: '0.88', implication: 'Choc de 6 jours sous le Realized Price' },
      { cycle: '2022', mvrv: '0.75', implication: 'Prix 25% sous le Realized Price' },
      { cycle: '2018', mvrv: '0.69', implication: 'Prix 31% sous le Realized Price' },
      { cycle: '2015', mvrv: '0.56', implication: 'Prix 44% sous le Realized Price' },
      { cycle: '2011', mvrv: '0.39', implication: 'Prix 61% sous le Realized Price' },
    ],
  };
}

export function getOnchainAtBottom(cyc, cvdd) {
  const v = (x, fb) => usd(x || fb);
  return {
    columns: ['Métrique', 'Actuel', 'Bottom 2022 ($15,476)', 'Bottom 2018 ($3,122)', 'Bottom 2015 ($152)'],
    highlightCol: 'Actuel',
    note: cyc?.asOf
      ? 'Colonne « Actuel » recalculée chaque jour (clôture du ' + frDate(cyc.asOf) + ', Coin Metrics). CVDD et Balanced Price : dernières valeurs fiables de fév. 2026, leur flux est en panne.'
      : 'Colonne « Actuel » : valeurs du 6 déc. 2026 (flux indisponible).',
    rows: [
      { metric: '111d MA', current: v(cyc?.sma111, 75443), b2022: '~$20,500', b2018: '~$5,900', b2015: '~$340' },
      { metric: '2-Year MA (730d)', current: v(cyc?.sma730, 88273), b2022: '~$38,000', b2018: '~$5,200', b2015: '~$365' },
      { metric: '200-Week MA (1400d)', current: v(cyc?.sma1400, 68455), b2022: '~$23,000', b2018: '~$3,100', b2015: '~$185' },
      { metric: 'Realized Price', current: v(cyc?.rp, 51799), b2022: '~$20,600', b2018: '~$4,000', b2015: '~$260' },
      { metric: 'CVDD', current: '≥ ' + usd(cvdd || 46261) + ' (fév. 2026)', b2022: '~$15,400', b2018: '~$2,200', b2015: '~$60-80' },
      { metric: 'Balanced Price', current: '$37,990 (fév. 2026)', b2022: '~$15,971', b2018: '~$3,519', b2015: '~$237' },
    ],
  };
}

// --- Tables statiques (constantes) ---

export function getBearDrawdowns() {
  return {
    columns: ['Cycle', 'Durée', 'Drawdown'],
    rows: [
      { cycle: '2025→2026 (en cours)', duration: '≥ ' + daysSince(ATH_DATE) + ' jours', drawdown: '-66% en clôture à ce jour', isCurrent: true },
      { cycle: '2021→2022', duration: '366 jours', drawdown: '-77% en clôture (-78% en séance)' },
      { cycle: '2017→2018', duration: '364 jours', drawdown: '-84%' },
      { cycle: '2013→2015', duration: '406 jours', drawdown: '-85% en clôture (-87% en séance)' },
      { cycle: '2011 (pas de réf. halving)', duration: '—', drawdown: '-93%' },
    ],
    averageRow: { cycle: 'Tendance', duration: '379 j (intervalle 261–496)', drawdown: "Chaque cycle moins profond jusqu'ici ; -77 % donnerait $28,700 aujourd'hui" },
  };
}

export const POST_HALVING = {
  columns: ['Cycle', 'Durée du bull run', 'Gain peak depuis le halving'],
  rows: [
    { cycle: '~Avr. 2028 Halving (est.)', length: 'Pas de date : ≈ 45 % de nouvel ATH avant fin 2029 (fourchette 20–65 %)', gain: 'Non projeté (quatre points ne font pas une loi)', isCurrent: true },
    { cycle: '2024 Halving', length: '~18 mois vers ATH', gain: '+99% (rendements décroissants)' },
    { cycle: '2020 Halving', length: '~18 mois vers ATH', gain: '+690%' },
    { cycle: '2016 Halving', length: '~17 mois vers ATH', gain: '+2,910%' },
    { cycle: '2012 Halving', length: '~12 mois vers ATH', gain: '+9,100%' },
  ],
};

export const FIB_EXTENSIONS = {
  columns: ['Cycle', 'ATH (Swing High)', 'Bottom (Swing Low)', 'Range', 'ATH cycle suivant', 'Niveau Fib atteint', 'Fib standard le + proche'],
  note: "Niveau d'extension Fib = (ATH suivant − Bottom) / (ATH précédent − Bottom). Rendements décroissants : 19.4× → 3.95× → 2.07×. Constat sur trois cycles, sans valeur de prévision démontrée.",
  rows: [
    { cycle: 'Cycle 4 (2025)', ath: '$126,198', bottom: 'Non confirmé (mèche $40,782)', range: '—', nextATH: 'Non projeté', fib: '—', nearestFib: '—', isCurrent: true },
    { cycle: 'Cycle 3 (2021)', ath: '$69,000', bottom: '$15,476', range: '$53,524', nextATH: '$126,198 (Cycle 4)', fib: '2.07×', nearestFib: '~ 2.0' },
    { cycle: 'Cycle 2 (2017)', ath: '$19,783', bottom: '$3,122', range: '$16,661', nextATH: '$69,000 (Cycle 3)', fib: '3.95×', nearestFib: '~ 3.618-4.236' },
    { cycle: 'Cycle 1 (2013)', ath: '$1,163', bottom: '$152', range: '$1,011', nextATH: '$19,783 (Cycle 2)', fib: '19.42×', nearestFib: '> 4.236' },
  ],
};
