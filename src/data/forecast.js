// FICHIER GÉNÉRÉ par btc-cycles/code/m16_site_data.py à partir des prévisions figées le 6 décembre 2026.
// Ne pas modifier à la main : ces chiffres sont notés aux échéances contre les prix réalisés.

export const FORECAST_META = {
  "frozenAt": "2026-12-06T10:41Z",
  "startDate": "2026-12-06",
  "startPrice": 44700.0,
  "sha256": [
    "e8c6f6fc2758",
    "136b2d48b39d"
  ],
  "scoring": [
    "2026-12-31",
    "2027-03-07",
    "2027-06-06",
    "2027-12-06",
    "2028-12-05",
    "2029-12-05"
  ]
};

// Mélange 50 % loi de puissance + 50 % tirage sans dérive. Quantiles 5, 10, 25, 50, 75, 90, 95 % du prix à l'échéance.
export const FORECAST_FAN = [{"days": 25, "q": [34556, 37325, 41351, 46021, 51742, 59078, 65078]}, {"days": 91, "q": [31561, 34956, 41431, 50481, 62313, 75853, 85836]}, {"days": 182, "q": [28876, 33236, 42525, 57391, 77240, 98882, 113546]}, {"days": 365, "q": [24627, 30208, 44208, 73459, 112467, 150373, 176132]}, {"days": 730, "q": [19226, 25876, 44797, 112108, 198670, 275875, 326543]}, {"days": 1095, "q": [15939, 22787, 45001, 156413, 303366, 423264, 504899]}];

// Probabilité de toucher le niveau (en clôture) avant l'échéance, même mélange.
export const FORECAST_TOUCH = {"25": {"<20K": 0.003, "<25K": 0.009, "<30K": 0.031, "<35K": 0.108, "<40K": 0.363, ">100K": 0.002, ">126.198K": 0.001, ">52K": 0.352, ">68.5K": 0.049}, "91": {"<20K": 0.007, "<25K": 0.025, "<30K": 0.09, "<35K": 0.253, "<40K": 0.54, ">100K": 0.027, ">126.198K": 0.006, ">52K": 0.635, ">68.5K": 0.223}, "182": {"<20K": 0.014, "<25K": 0.057, "<30K": 0.16, "<35K": 0.343, "<40K": 0.606, ">100K": 0.129, ">126.198K": 0.039, ">52K": 0.77, ">68.5K": 0.443}, "365": {"<20K": 0.046, "<25K": 0.122, "<30K": 0.244, "<35K": 0.421, "<40K": 0.653, ">100K": 0.4, ">126.198K": 0.244, ">52K": 0.855, ">68.5K": 0.647}, "730": {"<20K": 0.113, "<25K": 0.204, "<30K": 0.323, "<35K": 0.481, "<40K": 0.685, ">100K": 0.601, ">126.198K": 0.529, ">52K": 0.9, ">68.5K": 0.75}, "1095": {"<20K": 0.161, "<25K": 0.253, "<30K": 0.362, "<35K": 0.508, "<40K": 0.7, ">100K": 0.654, ">126.198K": 0.595, ">52K": 0.918, ">68.5K": 0.791}};

// Par modèle : médiane à 12 mois, probabilités de toucher à 12 mois, nouvel ATH sous 36 mois.
export const FORECAST_MODELS = [
  {
    "id": "MIX50",
    "name": "Mélange 50/50 (lecture centrale)",
    "median12": 73459,
    "lt40": 0.653,
    "lt35": 0.421,
    "lt30": 0.244,
    "ath36": 0.595
  },
  {
    "id": "pl_r",
    "name": "Loi de puissance",
    "median12": 110083,
    "lt40": 0.526,
    "lt35": 0.27,
    "lt30": 0.119,
    "ath36": 0.998
  },
  {
    "id": "plq_r",
    "name": "Tendance quadratique",
    "median12": 96394,
    "lt40": 0.554,
    "lt35": 0.297,
    "lt30": 0.139,
    "ath36": 0.986
  },
  {
    "id": "plw_r",
    "name": "Tendance sur 8 ans",
    "median12": 73287,
    "lt40": 0.648,
    "lt35": 0.406,
    "lt30": 0.222,
    "ath36": 0.798
  },
  {
    "id": "plx_r",
    "name": "Tendance pondérée",
    "median12": 106043,
    "lt40": 0.528,
    "lt35": 0.273,
    "lt30": 0.122,
    "ath36": 0.997
  },
  {
    "id": "mv4_r",
    "name": "Retour au MVRV",
    "median12": 70553,
    "lt40": 0.622,
    "lt35": 0.366,
    "lt30": 0.178,
    "ath36": 0.65
  },
  {
    "id": "ENS3",
    "name": "Ensemble à trois",
    "median12": 72052,
    "lt40": 0.643,
    "lt35": 0.403,
    "lt30": 0.222,
    "ath36": 0.613
  },
  {
    "id": "ENS2",
    "name": "Ensemble sans loi de puissance",
    "median12": 57256,
    "lt40": 0.701,
    "lt35": 0.469,
    "lt30": 0.273,
    "ath36": 0.421
  },
  {
    "id": "hs4",
    "name": "Tirage sans dérive",
    "median12": 44905,
    "lt40": 0.781,
    "lt35": 0.572,
    "lt30": 0.369,
    "ath36": 0.192
  }
];

// Synthèse de jugement à 12 mois (pas une sortie de modèle), avec sa fourchette.
export const FORECAST_SYNTHESIS = [
  {
    "event": "Sous 40 K$",
    "p": 0.7,
    "range": "55–85 %"
  },
  {
    "event": "Sous 35 K$",
    "p": 0.475,
    "label": "45–50 %",
    "range": "30–70 %"
  },
  {
    "event": "Sous 30 K$",
    "p": 0.25,
    "range": "12–45 %"
  },
  {
    "event": "Sous 25 K$",
    "p": 0.12,
    "range": "5–30 %"
  },
  {
    "event": "Retour au-dessus de 52 K$",
    "p": 0.85,
    "range": "65–95 %"
  },
  {
    "event": "Nouvel ATH avant fin 2029",
    "p": 0.45,
    "range": "20–65 %"
  }
];
