# Farfouillo

Des chasses au trésor à imprimer, écrites pour les cachettes de votre maison.

Le parent choisit l'âge, l'univers et ses vraies cachettes. Le site compose l'histoire, les énigmes et un livret PDF prêt à couper : affiche, lettre, carnet des réponses, cartes, diplômes, invitations. Tout se passe dans le navigateur, sans compte ni base de données.

## Ce qu'il y a dedans

- 63 cachettes, chacune avec une devinette par niveau d’âge (189 par langue)
- 9 univers : pirates, dinosaures, licornes, espace, détectives, chevaliers, Pâques, Halloween, Noël
- 14 sortes d'énigmes, dont une fabriquée avec une photo de la vraie cachette
- 1 ou 2 équipes, avec des parcours qui ne se croisent pas
- 6 outils gratuits : invitations, mots mêlés, labyrinthes, messages codés, cartes au trésor, devinettes
- 54 PDF gratuits (27 par langue) régénérés à chaque build
- Français et anglais (`/en`)

## Lancer le projet

```bash
npm install
npm run dev      # http://localhost:4321
npm test         # moteur, contenu, paiement
npm run build    # PDF gratuits, puis site statique dans dist/
```

`npm run images` et `npm run vignettes` refont les icônes et les aperçus (demandent Chrome et poppler). Leur résultat est déjà dans `public/images`.

## Où trouver quoi

| Dossier | Rôle |
| --- | --- |
| `src/contenu` | Cachettes, devinettes, univers, textes des pages |
| `src/moteur` | Tirage reproductible, casse-têtes, solveur, ordre des étapes |
| `src/dessins` | Mascotte, objets, emblèmes : un seul tracé pour l'écran et le PDF |
| `src/pdf` | Livret et feuilles des outils (`@react-pdf/renderer`) |
| `src/components` | Créateur, outils, lecteur de PDF |
| `src/pages` | Pages du site (Astro) |
| `api/acces.js` | Vérification d'un paiement Stripe |
| `src/config.ts` | Prix, lien de paiement, référencement |

## Ce que les tests garantissent

- La réponse n'apparaît jamais dans une devinette.
- Chaque casse-tête généré est résolu par un solveur, qui doit retrouver la bonne cachette.
- La chaîne de cartes mène toujours au trésor, pour une ou deux équipes.
- Les cachettes du jardin restent groupées.

Mise en ligne, paiement et lancement : voir [LANCEMENT.md](LANCEMENT.md).
