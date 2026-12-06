// Lecture du cycle 4 et prévisions — révision du 6 décembre 2026.
// Les probabilités viennent des prévisions figées (src/data/forecast.js) ; les niveaux
// dépendant du prix réalisé sont recalculés chaque jour (cyc = useCycleData).

import { frDate } from './cycle-constants';

const usd = (v) => '$' + Math.round(v).toLocaleString('en-US');
const k = (v) => (v / 1000).toFixed(1).replace('.', ',') + ' K$';

export const READING_DATE = '6 déc. 2026';

// Ce qui a été corrigé par rapport à l'ancienne page (affiché en clair, pour mémoire)
export const REVISION_NOTES = [
  "L'ancien consensus « creux en oct.–nov. 2026 entre 40 et 52 K$ » est caduc : le prix a cassé son prix réalisé le 4 déc. 2026 et marqué 40 782 $ le 5 déc.",
  "L'hypothèse d'un prix réalisé montant vers 67 K$ était fausse : il baisse de 14 à 27 % par an quand le MVRV est sous 1,25. Il est à 52 K$.",
  "La moyenne 200 semaines est à 68 K$ (et non 64 K$) ; elle n'a pas servi de plancher.",
  "Aucune date ni cible n'est plus donnée pour le sommet du cycle 5 : seulement une probabilité.",
];

export function getBottomProjection(cyc) {
  const rp = cyc?.rp || 51799;
  const days = cyc?.daysUnderRP;
  return {
    title: 'Creux du cycle 4',
    consensusLabel: 'ÉTAT — ' + (cyc?.asOf ? 'clôture du ' + frDate(cyc.asOf) : READING_DATE),
    consensus: 'Non confirmé · plus bas $40,782 (5 déc. 2026)',
    consensusDetail: 'Médiane simulée du plus bas des 12 prochains mois : 37 K$. ≈ 70 % de chances de repasser sous 40 K$ (55–85 %).',
    dateTitle: 'Repères de temps',
    priceTitle: 'Repères de niveau',
    dateMethods: [
      { name: 'Jours sous le prix réalisé', desc: '1re clôture dessous le 4 déc. 2026' + (days ? ' ; ' + days + ' clôtures dessous à ce jour' : '') + '. Aux creux passés : 134 à 304 jours (6 en mars 2020)', value: days ? 'J+' + days : '4 déc. 2026' },
      { name: 'Délai jusqu’au creux', desc: 'Cinq épisodes passés : 4 à 149 jours après la 1re clôture sous le prix réalisé, médiane 70', value: '8 déc. 2026 – 2 mai 2027' },
      { name: 'Durée sommet → creux', desc: 'En clôture : 406, 364, 366 jours. Déjà dépassé ; intervalle honnête à 95 % : 261–496 jours', value: 'médiane mi-fév. 2027' },
    ],
    priceMethods: [
      { name: 'MVRV des creux 2018 et 2022', desc: '0,69 à 0,75 fois le prix réalisé (' + usd(rp) + ' aujourd’hui, en baisse)', value: k(rp * 0.70) + ' – ' + k(rp * 0.75) },
      { name: 'MVRV du creux 2015', desc: '0,56 fois le prix réalisé', value: k(rp * 0.56) },
      { name: 'Drawdown de 2022 (−77 %)', desc: 'Chaque cycle a été moins profond jusqu’ici : −93, −85, −84, −77 %', value: '28,7 K$' },
      { name: 'Écart à la tendance', desc: 'Déjà plus bas qu’aux creux de 2018, 2020 et 2022. Sous 35,7 K$, la loi de puissance sort de tout ce qui a été testé', value: '35,7 K$' },
    ],
  };
}

export const ATH_PROJECTION = {
  title: 'Prochain sommet de cycle',
  consensusLabel: 'JUGEMENT',
  consensus: 'Pas de date · ≈ 45 % de nouvel ATH avant fin 2029',
  consensusDetail: 'Fourchette honnête : 20–65 %. Les modèles vont de 19 % (tirage sans dérive) à près de 100 % (loi de puissance).',
  dateTitle: 'Repères de temps',
  priceTitle: 'Tendance de long terme',
  dateMethods: [
    { name: 'Écart entre sommets', desc: '1 473, 1 423, 1 428 jours : la seule régularité de cycle qui résiste au test (p ≤ 0,003, trois intervalles)', value: 'août – oct. 2029' },
    { name: 'Prochain halving', desc: 'Repère de calendrier des sommets, pas un signal d’achat ou de vente', value: '~avr. 2028' },
  ],
  priceMethods: [
    { name: 'Quatre tracés de la tendance', desc: 'Loi de puissance, pondérée, sur 8 ans, quadratique. Le prix est 62 à 69 % dessous : jamais un plancher', value: '116 – 142 K$' },
    { name: 'Même tendance dans 3 ans', desc: 'Les quatre tracés divergent avec l’horizon', value: '246 – 335 K$' },
    { name: 'Médiane simulée à 36 mois', desc: 'Mélange 50/50 ; intervalle 5–95 % : 16 à 505 K$', value: '156 K$' },
    { name: 'Nouvel ATH sous 36 mois', desc: 'Loi de puissance ≈ 100 % · tendance 8 ans 80 % · retour au MVRV 65 % · tirage sans dérive 19 %', value: '60 % (mélange)' },
  ],
};

// Scénarios à 12 mois tirés des trajectoires simulées (ensemble ; entre parenthèses : sans loi de puissance)
export const PROJ_SCENARIOS = [
  {
    id: 'holds',
    label: 'Le creux tient',
    color: '#CCFF00',
    depth: 'Le plus bas des 12 prochains mois reste à 38 K$ ou plus',
    bottom: '~$38,000-45,000',
    drawdown: '-70% à -64%',
    assessment: '46 % (40 % sans loi de puissance)',
  },
  {
    id: 'lastleg',
    label: 'Dernière jambe',
    color: '#D4A843',
    depth: 'Plus bas entre 30 et 38 K$ : zone des repères 2018 et 2022 (MVRV 0,69–0,75)',
    bottom: '~$30,000-38,000',
    drawdown: '-76% à -70%',
    assessment: '32 % (33 %)',
  },
  {
    id: 'winter',
    label: 'Hiver profond',
    color: '#E8732A',
    depth: 'Plus bas sous 30 K$ : baisse plus profonde qu’en 2022, la règle « chaque cycle moins profond » casse',
    bottom: '~$15,000-30,000',
    drawdown: 'au-delà de -76%',
    assessment: '22 % (28 %)',
  },
];

// Repère visuel de la jauge : zone des creux 2018/2022 rapportée au prix réalisé du jour
export const GAUGE_MARK = { lo: 36300, hi: 38800, label: 'REPÈRES 2018/2022' };

export const TIMELINE = [
  { date: '6 oct. 2025', event: 'ATH $126,198', detail: 'Plus haute clôture : $124,824', status: 'confirmed', color: '#22C55E' },
  { date: '10 oct. 2025', event: 'Première clôture sous la 111d MA', detail: '', status: 'confirmed', color: '#22C55E' },
  { date: '29 jan. 2026', event: 'Clôture sous la 2Y MA (730 jours)', detail: 'Flash crash à $59,930 le 6 fév. 2026', status: 'confirmed', color: '#22C55E' },
  { date: '5 juin 2026', event: 'Première clôture sous la 200W MA', detail: 'Cinq allers-retours jusqu’en août, puis durablement dessous depuis le 14 nov. 2026', status: 'confirmed', color: '#22C55E' },
  { date: '4 déc. 2026', event: 'Première clôture sous le Realized Price', detail: 'MVRV 0,87 dès le premier jour (0,95 ou plus en 2014, 2018 et 2022)', status: 'confirmed', color: '#22C55E' },
  { date: '5 déc. 2026', event: 'Plus bas à ce jour : $40,782', detail: 'Clôture $42,835 · −66 % depuis l’ATH · creux non confirmé', status: 'current', color: '#FFB800' },
  { date: 'Déc. 2026 – mai 2027', event: 'FENÊTRE DU CREUX (repère de durée)', detail: 'Médiane mi-février 2027 · plus bas simulé médian 37 K$', status: 'future', color: '#7A7F8E' },
  { date: '~Avr. 2028', event: 'Prochain halving', detail: 'Repère de calendrier', status: 'future', color: '#7A7F8E' },
  { date: 'Août – oct. 2029', event: 'Repère de sommet si l’écart entre sommets tient', detail: '≈ 45 % de nouvel ATH avant fin 2029 (20–65 %)', status: 'future', color: '#7A7F8E' },
];

export const DIFFERENTIATORS = {
  reduce: {
    title: 'Ce qui plaide pour un creux proche',
    color: '#22C55E',
    items: [
      'Financement du perpétuel à −23 % par an sur 7 jours (6 déc.) : plus bas que 98,8 % des jours depuis 2019. Sur 9 épisodes comparables, médiane +19 % à 90 jours contre +6 % en temps normal',
      'Les repères des deux derniers creux (MVRV 0,69–0,75) sont à 36–39 K$, soit 13 à 19 % sous le cours du 6 déc.',
      'L’écart à la tendance de long terme est déjà plus grand qu’aux creux de 2018, 2020 et 2022',
      'Hashprice au plus bas historique (19 $/PH/jour, contre 55 $ au creux de 2022)',
    ],
  },
  increase: {
    title: 'Ce qui plaide pour plus bas ou plus long',
    color: '#FF003C',
    items: [
      'Le prix réalisé n’est pas un plancher fixe : il baisse de 14 à 27 % par an dans cette phase',
      'Puell à 0,55 : la capitulation des mineurs n’a pas l’ampleur des creux passés (0,29 à 0,39)',
      'Sur 9 épisodes de financement très négatif, 5 ont d’abord perdu 11 à 21 % de plus',
      'Sorties des ETF spot (−6,2 Md$ en novembre), taux réel à 10 ans au plus haut, volatilité implicite à 91',
      'Risque propre à 2026 : la peur d’une attaque quantique sur les clés ; aucun modèle ne le couvre',
    ],
  },
};

// Ce qui ferait changer de lecture
export const INVALIDATION = [
  { si: 'Une clôture sous 35 700 $', alors: 'La loi de puissance sort de tout ce qui a été testé : médiane à 12 mois ramenée vers 45–57 K$' },
  { si: 'Une clôture sous 28 700 $', alors: 'Baisse plus profonde qu’en 2022 : scénario hiver profond' },
  { si: 'Un retour au-dessus du prix réalisé (≈ 52 K$) qui tient plusieurs semaines', alors: 'Scénario mars 2020. Prudence : en 2011 et 2014, un tel retour a été suivi d’une rechute de 34 et 45 %' },
  { si: 'Le financement redevient positif alors que le prix est plus bas', alors: 'Le carburant des rebonds est épuisé : vente de détenteurs et non plus de spéculateurs' },
  { si: 'La volatilité implicite (DVOL) repasse sous 60', alors: 'La panique n’est plus dans les prix' },
  { si: 'Le Puell passe sous 0,40', alors: 'Capitulation des mineurs comparable aux creux passés' },
  { si: 'Une démonstration publique d’attaque sur une clé', alors: 'Aucun modèle de cette page ne s’applique' },
];
