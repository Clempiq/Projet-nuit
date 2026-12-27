# Lancer Farfouillo

## 1. Mettre en ligne (2 minutes)

1. Ouvrir <https://vercel.com/new/import?s=https://github.com/Clempiq/Projet-nuit>
2. Nommer le projet `farfouillo`, laisser le reste tel quel (Astro est détecté), puis Deploy.

Le site démarre en mode lancement : tout est offert, et Google n'est pas invité à le référencer.

Le dépôt GitHub est public. Il ne contient aucun secret, mais tout le code et ce document y sont lisibles. Pour le passer en privé : <https://github.com/Clempiq/Projet-nuit/settings>, tout en bas.

## 2. Vérifier avant d'ouvrir (30 minutes)

- Imprimer une chasse pour de vrai, couper, jouer avec au moins un enfant. Noter ce qui bloque.
- Relire les devinettes du niveau visé. Elles sont dans `src/contenu/cachettes.ts`.
- Regarder combien de temps dure vraiment une partie : le site annonce une estimation.

## 3. Le domaine

`farfouillo.fr` et `farfouillo.com` étaient libres le 27/12/2026. Le nom n'a pas été cherché dans la base des marques : à vérifier sur <https://data.inpi.fr> avant d'acheter.

Une fois le domaine branché, ajouter dans Vercel (Settings, Environment Variables) :

| Variable | Valeur |
| --- | --- |
| `PUBLIC_SITE` | `https://farfouillo.fr` |
| `PUBLIC_INDEXABLE` | `oui` |
| `PUBLIC_CONTACT` | une adresse e-mail |

Redéployer, puis déclarer le site et `sitemap-index.xml` dans la Search Console.

## 4. Faire payer

Avant d'encaisser le premier euro :

- **Hébergement.** L'offre gratuite de Vercel est réservée à un usage non commercial. Passer à l'offre Pro, ou héberger ailleurs. Le site est statique, seule `api/acces.js` serait à adapter.
- **Pages légales.** Les compléter : identité, adresse et SIRET de la micro-entreprise, conditions de vente, rétractation pour un contenu numérique livré aussitôt, médiateur de la consommation. Les pages actuelles ne couvrent que le mode gratuit.
- **Stripe.** Créer un lien de paiement (7,90 €, paiement unique). Page après paiement : `https://farfouillo.fr/merci?session_id={CHECKOUT_SESSION_ID}`
- **Variables.** `PUBLIC_LIEN_PAIEMENT` avec l'adresse du lien, `STRIPE_SECRET_KEY` avec une clé restreinte en lecture seule sur les Checkout Sessions.
- **Essai réel.** Le parcours a été testé avec un paiement simulé, jamais avec Stripe. Faire un achat en mode test, puis un vrai de 7,90 € à se rembourser.

Dès que `PUBLIC_LIEN_PAIEMENT` est rempli, la petite chasse reste gratuite (5 étapes) et la grande devient payante.

Limite connue : le déverrouillage est gardé dans le navigateur. Quelqu'un de technique peut le contourner. À ce prix, c'est un choix raisonnable pour démarrer sans compte ni base de données.

## 5. Trouver les premiers parents

Recherches mensuelles en France et difficulté sur 100 (Semrush, 27/12/2026) :

| Recherche | Volume | Difficulté | Page |
| --- | --- | --- | --- |
| devinette enfant | 6 600 | 14 | `/devinettes-enfants` |
| invitation anniversaire à imprimer | 4 400 | 31 | `/invitation-anniversaire-a-imprimer` |
| chasse aux œufs | 4 400 | 24 | `/chasse-aux-oeufs` |
| code césar | 3 600 | 25 | `/message-code-secret` |
| blague enfant | 2 400 | 23 | `/blagues-enfants` |
| charade enfant | 1 900 | 18 | `/charades-enfants` |
| chasse au trésor gratuite à imprimer pdf | 1 600 | 21 | `/chasse-au-tresor-gratuite-a-imprimer` |
| générateur de mots mêlés | 1 000 | 8 | `/generateur-mots-meles` |
| labyrinthe à imprimer | 1 000 | 19 | `/labyrinthe-a-imprimer` |
| énigme chasse au trésor à imprimer gratuit | 880 | 15 | `/enigmes-chasse-au-tresor` |
| carte au trésor à imprimer | 590 | 9 | `/carte-au-tresor-a-imprimer` |
| chasse au trésor anniversaire | 590 | 19 | `/chasse-au-tresor-anniversaire` |
| chasse au trésor gratuite à imprimer pdf 10 ans | 480 | 7 | `/chasse-au-tresor-10-ans` |

Un site neuf met souvent plusieurs mois à remonter. Le premier vrai rendez-vous est **Pâques, le 28 mars 2027** : être en ligne et référencé avant fin janvier.

En attendant Google :

1. Pinterest, où l'on cherche des idées d'anniversaire. Neuf épingles prêtes à publier sont dans `marketing/pins` (une par univers).
2. Une vidéo courte par univers : on cache les cartes, les enfants courent, on ouvre le trésor. Demander l'accord des parents, ou filmer sans visage.
3. Les maîtresses et les centres de loisirs, avec les outils gratuits.

Etsy a été écarté : depuis octobre 2026, la plateforme refuse les guides générés par IA et demande une vraie photo du produit.

## 6. Ce que ça peut rapporter

Ordre de grandeur, pas une prévision. Pour 1 000 visiteurs par mois, avec 1 à 2 % d'acheteurs (hypothèse à vérifier), cela fait 10 à 20 ventes, soit 79 à 158 € avant frais et cotisations. Le chiffre à surveiller d'abord : combien de visiteurs téléchargent un PDF.

## 7. Idées pour la suite

- Faire relire la version anglaise par un anglophone, puis l'étendre (pages par âge, outils). Volumes américains : « christmas scavenger hunt » 2 400 (45), « halloween scavenger hunt » 1 900 (24), « scavenger hunt clues » 1 900 (27), « easter scavenger hunt » 1 300 (21), « treasure hunt clues » 1 300 (12).
- Des illustrations faites avec Codex. L'outil image n'était plus disponible sur le compte relié au Vivobook le 27/12/2026.
- Un vrai niveau adulte dans le créateur : la page `/chasse-au-tresor-adulte` existe (« chasse au trésor adulte », 480 recherches, difficulté 9), mais le créateur s'arrête à 12 ans.
- Une formule école, avec plusieurs classes et des notions à réviser dans les énigmes.
