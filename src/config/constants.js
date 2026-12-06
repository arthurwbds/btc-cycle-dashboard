import { DS } from './design';

export const ATH = 126198;            // plus haut en séance, 6 oct. 2025
export const ATH_CLOSE = 124824;      // plus haute clôture, 6 oct. 2025
export const ATHDATE = '2025-10-06';
export const HALVING = '2024-04-19';
// Valeurs de repli (6 déc. 2026), utilisées seulement si les flux ne répondent pas.
// Les valeurs affichées viennent de useCycleData (Coin Metrics, recalcul quotidien).
export const MC = 58096;
export const RP = 51799;
export const W200 = 68455;
export const CVDD = 46261;            // dernière valeur fiable (fév. 2026) ; le CVDD ne peut presque pas baisser
export const STHRP = 72700;
export const LTHRP = 48300;
export const MA111 = 75443;
export const MA2Y = 88273;
export const SMA200D = 70846;
export const SUPPLYTOTAL = 19800000;
export const NEXT_HALVING = '2028-04-15';

// Plus bas du cycle à ce jour (repli ; la valeur affichée est recalculée chaque jour)
export const LOW_SO_FAR = { date: '2026-12-05', close: 42835, wick: 40782 };

// Première clôture sous le prix réalisé, et ce qu'ont donné les cinq épisodes passés
export const RP_EPISODE_START = '2026-12-04';
export const RP_EPISODES = [
  { ep: '2011', start: '9 sept. 2011', mvrv: 0.78, toBottom: 70, drop: -58, daysUnder: 152 },
  { ep: '2014-15', start: '4 oct. 2014', mvrv: 0.95, toBottom: 102, drop: -47, daysUnder: 304 },
  { ep: '2018', start: '19 nov. 2018', mvrv: 0.98, toBottom: 26, drop: -34, daysUnder: 134 },
  { ep: 'Mars 2020', start: '12 mars 2020', mvrv: 0.88, toBottom: 4, drop: 0, daysUnder: 6 },
  { ep: '2022', start: '13 juin 2022', mvrv: 0.96, toBottom: 149, drop: -29, daysUnder: 179 },
];
// Fenêtre du creux déduite de ces épisodes : 4 à 149 jours après le 4 déc. 2026, médiane 70
export const BOTTOM_WINDOW = { start: '2026-12-08', median: '2027-02-12', end: '2027-05-02' };
// Écart entre sommets de cycle : 1 473, 1 423, 1 428 jours (seule régularité qui résiste au test)
export const TOP_SPACING = { min: 1423, mean: 1441, max: 1473 };

export const CYCLES = [
  { name: 'C1 2011-13', halvD: '2012-11-28', peak: 1177, bottom: 152, peakD: 367, botD: 544 },
  { name: 'C2 2015-17', halvD: '2016-07-09', peak: 19783, bottom: 3122, peakD: 526, botD: 730 },
  { name: 'C3 2020-22', halvD: '2020-05-11', peak: 69000, bottom: 15476, peakD: 546, botD: 895 },
  { name: 'C4 Current', halvD: HALVING, peak: ATH, bottom: null, peakD: 535, botD: null }
];

export const OCLEVELS = [
  { k: 'ma111', l: '111-Day MA', v: MA111, c: DS.down },
  { k: 'ma2y', l: '2-Year MA', v: MA2Y, c: DS.warn },
  { k: 'sthrp', l: 'STH Realized Price', v: STHRP, c: DS.accent },
  { k: 'w200', l: '200-Week MA', v: W200, c: '#60a5fa' },
  { k: 'rp', l: 'Realized Price', v: RP, c: '#a78bfa' },
  { k: 'cvdd', l: 'CVDD', v: CVDD, c: '#f472b6' },
  { k: 'lthrp', l: 'LTH Realized Price', v: LTHRP, c: DS.up }
];

// Appr\u00e9ciation qualitative saisie \u00e0 la main (f\u00e9v. 2026), non mesur\u00e9e.
export const EXHAUST_AS_OF = 'f\u00e9v. 2026';
export const EXHAUST = [
  { n: 1, l: 'Levier', d: 'Liquidations en cascade', dur: 'Jours/sem.', st: 'done', p: 100, icon: '\u26A1' },
  { n: 2, l: 'Retail', d: 'Panique retail, capitulation \u00e9motionnelle', dur: '1-3 mois', st: 'active', p: 70, icon: '\uD83D\uDE31' },
  { n: 3, l: 'Miners', d: 'Vente tr\u00e9sorerie, arr\u00eat machines', dur: 'Mois', st: 'early', p: 25, icon: '\u26CF' },
  { n: 4, l: 'ETF Outflows', d: 'R\u00e9duction exposition institutionnelle', dur: 'Mois', st: 'early', p: 30, icon: '\uD83C\uDFE6' },
  { n: 5, l: 'STH Capitulation', d: 'Derniers vendeurs forc\u00e9s', dur: 'Final', st: 'pending', p: 5, icon: '\uD83C\uDFF3' }
];

// Scénarios à 12 mois tirés des trajectoires simulées (prévisions figées le 6 déc. 2026).
// p = ensemble des modèles, pNoPL = sans loi de puissance. r = plus bas du cycle, en milliers de $.
export const SCENARIOS = [
  { l: 'Le creux tient', z: 'Plus bas \u2265 38 K$', r: [38, 45], rl: '\u2265 $38K', dd: [-64, -70], p: 46, pNoPL: 40, c: DS.accent, hl: true },
  { l: 'Derni\u00e8re jambe', z: 'Plus bas entre 30 et 38 K$', r: [30, 38], rl: '$30K \u2013 $38K', dd: [-70, -76], p: 32, pNoPL: 33, c: DS.warn },
  { l: 'Hiver profond', z: 'Plus bas sous 30 K$', r: [15, 30], rl: '< $30K', dd: [-76, -88], p: 22, pNoPL: 28, c: DS.down }
];

// Repères de temps : ce que disent les données, sans « confiance » chiffrée inventée.
export const TIMING = [
  { m: 'Jours sous le prix r\u00e9alis\u00e9', calc: '1re cl\u00f4ture dessous : 4 d\u00e9c. 2026. Cinq \u00e9pisodes pass\u00e9s : creux 4 \u00e0 149 j plus tard', result: '8 d\u00e9c. 2026 \u2013 2 mai 2027', note: 'm\u00e9diane mi-f\u00e9v. 2027' },
  { m: 'Dur\u00e9e sommet \u2192 creux', calc: 'En cl\u00f4ture : 406, 364, 366 j. D\u00e9j\u00e0 d\u00e9pass\u00e9 ; intervalle honn\u00eate \u00e0 95 % : 261\u2013496 j', result: 'au plus tard ~f\u00e9v. 2027', note: 'si l\u2019intervalle tient (3 cycles)' },
  { m: '\u00c9cart entre sommets', calc: '1 473, 1 423, 1 428 j : seule r\u00e9gularit\u00e9 qui r\u00e9siste au test (p \u2264 0,003)', result: 'ao\u00fbt \u2013 oct. 2029', note: 'rep\u00e8re, pas une pr\u00e9vision' }
];

export const INFO = {
  mvrv: 'MVRV compare le prix actuel au prix moyen d\'achat de tous les BTC (Realized Price). <1 = march\u00e9 sous-\u00e9valu\u00e9, signal d\'accumulation historique.',
  fg: 'Indice de sentiment du march\u00e9 0-100. Extreme Fear (<20) = panique, bon moment pour acheter. Extreme Greed (>80) = euphorie, prudence.',
  mining: 'Marge des mineurs = \u00e9cart entre le prix BTC et le co\u00fbt moyen de minage.',
  funding: 'Taux de financement des positions futures. N\u00e9gatif = les vendeurs \u00e0 d\u00e9couvert paient les acheteurs : le march\u00e9 est pench\u00e9 \u00e0 la baisse. Favorise les rebonds, ne dit rien du niveau final du creux.',
  nupl: 'Net Unrealized Profit/Loss. <0 = le r\u00e9seau est globalement en perte. Zone de capitulation.',
  supply: 'Pourcentage du supply BTC en profit. ~50% = \u00e9quilibre historique des bottoms. >95% = top.',
  asopr: 'Adjusted Spent Output Profit Ratio. <1 = les BTC vendus le sont \u00e0 perte en moyenne.',
  puell: 'Revenu quotidien des mineurs vs moyenne 365j. Aux creux de cycle pass\u00e9s : 0,29 \u00e0 0,39. >4 = top.',
  rsi: 'Relative Strength Index sur 14 jours. <30 = survendu. >70 = surachet\u00e9.',
  rhodl: 'Ratio entre les coins r\u00e9cents et anciens. <2 = accumulation. >50 = distribution.',
  hash: 'Croisement des MAs du hashrate. SMA30 < SMA60 = "Down" = capitulation mineurs (signal d\'achat).',
  sth: 'Prix moyen d\'achat des holders r\u00e9cents (<155j). Prix sous STH RP = capitulation.',
  composite: 'Score agr\u00e9g\u00e9 combinant On-Chain (25%), Structure march\u00e9 (25%), Miners (25%) et D\u00e9riv\u00e9s (25%).',
  picycle: 'Le Pi Cycle Top compare le 111 DMA au 350 DMA\u00d72. Croisement = signal de top historique.',
  rainbow: 'R\u00e9gression log du prix BTC depuis 2009. 9 bandes indiquent les zones de sous/survaluation.',
  etf: 'BTC total dans les ETF Spot US + flux net quotidien. Inflows = bullish. Outflows (-) = bearish.',
  backtest: 'Simulation : acheter 10K$ quand le score tombe sous le seuil bas, vendre quand il d\u00e9passe le seuil haut.'
};
