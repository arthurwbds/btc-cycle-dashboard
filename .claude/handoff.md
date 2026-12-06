# Handoff — BTC Cycle Dashboard

## Date : 6 déc 2026 — mise à jour « cycles »

### Branche : `claude/maj-cycles-2026-12-06` → mergée dans `master`

### Ce qui a changé
- Nouveau hook `useCycleData` : prix réalisé, MVRV, NUPL, Puell, moyennes 111/200/730/1 400 j recalculés chaque jour (Coin Metrics), financement 7 jours (Deribit)
- Onglet Prévisions réécrit : état du creux, éventail des prévisions figées le 6 déc. 2026, trois scénarios à 12 mois, repères d'invalidation, chronologie réelle
- Onglet Projections : l'ancienne simulation « Monte Carlo » (dérive fixe −30 %/an) est remplacée par l'éventail figé
- Scénarios, Zones, Raw Data, On-Chain, Miners, Dérivés, Dashboard : chiffres et dates recalculés, niveaux factices retirés
- `src/data/forecast.js` est généré depuis les registres de prévisions (ne pas éditer à la main)

### Problèmes connus, non corrigés
- Worker : le KV n'est plus rafraîchi depuis le 29 nov. 2026 (bitcoin-data.com renvoie 429, palier gratuit passé à 10 req/h et séries différées de 7 jours). SOPR, RHODL, STH-RP datent donc du 22 nov. ; la date est affichée sur le site
- Flux « terminal price » cassé → CVDD et Balanced Price figés à leur valeur de fév. 2026 (affiché comme tel)
- `/oi` sous-compte quand une bourse ne répond pas → le site prend la plus grande des deux mesures
- Phases d'exhaustion : appréciation qualitative de fév. 2026, non mesurée (affiché comme tel)
- Compteur ETF du flux partiel ; coût de minage fixe
- `montecarlo.js`, `MonteCarloChart.jsx`, `CountdownBadge.jsx` ne sont plus utilisés (laissés en place)

### Déploiement
- Mis en ligne le 6 déc. 2026 (build `index-C1MQnWqa.js`), vérifié dans un navigateur neuf sur https://cryptoquant.fr/cycle/
- Depuis la box : compte FTP limité à `public_html/cycle`, script `~/btc-cycles/deploy-cycle.sh` (accès hors dépôt). Les fichiers envoyés doivent être en 644, sinon le serveur renvoie 403

### Prochaines échéances
- Notation des prévisions : 31 déc. 2026, 7 mars 2027, 6 juin 2027, 6 déc. 2027, 5 déc. 2028, 5 déc. 2029

---

## Historique (fév. 2026)

## Date : 15 fév 2026

## Branche active : `master` (prod)

## URL prod : https://cryptoquant.fr (Hostinger, copie manuelle de dist/)

## Worker URL : https://bg-proxy.sv9ch954y9.workers.dev

## Derniers commits (master)

- `7634166` docs: update CLAUDE.md and handoff with deploy info + rules
- `a916236` Merge remote-tracking branch 'origin/claude/locate-realized-price-kRPmF'
- `7f0336c` Merge branch 'claude/check-open-interest-hardcoded-JasCQ'
- `d7cfa95` fix(worker): improve OI aggregation with more exchanges + KV ID
- `ca46e36` feat: show data value changes (deltas) since last fetch
- `9383925` redesign(xotc-v2): panel images, hover effects, sidebar contrast boost

## État actuel

### Frontend
- Toutes les views ont des section banners avec images réelles (panel2-10.png)
- Hero dashboard avec panel2.png (brightness 0.35)
- Hover effects : satoshiramen.png (composite card) + pi.png (rainbow chart)
- Sidebar : image cycle.png, label "MIKE BRANT", contraste amélioré (gradient bg, accent logo, section dividers)
- Stat values responsive avec clamp() pour éviter overflow
- Deltas (↑↓ badges) sur toutes les StatCard/SignalCard/FearGreedCard
- 10 onglets : dashboard, onchain, price, rainbow, picycle, miners, derivatives, scenarios, connectors, tradingview

### Worker Cloudflare
- `/all` : 17 endpoints bitcoin-data.com en 2 batches (rotation 1h, 8 req/h free tier)
- `/oi` : OI agrégé depuis 9 sources (Binance USDT+coin, OKX×2, Bybit, Bitget, Deribit, Gate, Kraken)
- `/debug` : état du KV et test endpoint
- `terminal-price` ajouté au batch 1 pour dériver CVDD
- KV ID configuré : `95c1071197dc4afba419cd12fc6e8350`
- Cron trigger : toutes les heures (`0 * * * *`)
- Note : Bitget/Deribit retournent parfois 0 depuis CF Workers (géo-block). Total OI ~$11-16B (exclut CME ~$10-15B).

### Constantes hardcodées (`src/config/constants.js`)
- ATH = $126,198 (6 oct 2025)
- RP = $55,182 | CVDD = $46,261 | W200 = $57,926 | MC = $58,096
- STHRP = $72,000 | LTHRP = $38,000
- MA111 = $90,000 | MA2Y = $75,000
- SUPPLYTOTAL = 19,800,000 BTC

## Branches

| Branche | Statut |
|---|---|
| `master` | Branche prod active |
| `redesign` | Mergée dans master, en retard de 5 commits |
| `claude/check-open-interest-hardcoded-JasCQ` | Mergée dans master |
| `claude/show-data-value-changes-O9wEi` | Mergée dans master |
| `claude/locate-realized-price-kRPmF` | Mergée dans master |
| `agent-redesign` | NON mergée — ancien essai de thème light "Cool Studio", obsolète |

## Problèmes connus

1. **OI sous-estimé** : ~$11-16B au lieu de ~$30-40B réels (CME absent, Bitget/Deribit parfois bloqués depuis CF Workers)
2. **ImagePlaceholder bug** : `position: 'relative'` inline override CSS pour card-bg variant
3. **Constantes hardcodées** : les valeurs dans constants.js ne se mettent pas à jour automatiquement
4. **Worker auth** : `npx wrangler deploy` doit être lancé depuis le terminal local (pas depuis Claude Code, pas de CLOUDFLARE_API_TOKEN configuré)
5. **Branche redesign en retard** : doit être sync avec master avant d'y travailler

## Deploy checklist

### Frontend
1. `npm run build`
2. Copier `dist/*` vers Hostinger (cryptoquant.fr)

### Worker
1. `cd worker && npx wrangler deploy` (depuis terminal local authentifié)
