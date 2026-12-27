# Projet de la nuit : Farfouillo

Générateur de chasses au trésor à imprimer, adaptées aux cachettes de la maison.
Le parent choisit âge, thème et cachettes, le site fabrique un PDF complet. Tout se passe dans le navigateur.

Pourquoi : « chasse au trésor gratuite à imprimer pdf » 1600 recherches/mois (KD 21), variantes par âge 260 à 480 (KD 7 à 26),
« énigme chasse au trésor à imprimer gratuit » 880 (KD 15). Concurrents : kits figés à 15 €, aucun n'adapte les cachettes.

Pile : Astro + React + TypeScript, PDF avec @react-pdf/renderer, déploiement Vercel. Pas de base de données.
Images : Codex sur le Vivobook, dossier ~/farfouillo (récupérées en base64 via _save_result_to_file).

- [x] Accès vérifiés
- [x] Étude des pistes et choix
- [x] Illustrations vectorielles (Codex indisponible : le compte ChatGPT du Vivobook n’a plus l’outil image)
- [x] Contenu : cachettes, énigmes 3 niveaux, 6 univers
- [x] Moteur : casse-têtes générés + tests
- [x] PDF
- [x] Interface du créateur
- [x] Pages SEO + PDF gratuits prêts à télécharger
- [x] Paiement prêt à brancher (Stripe) + pages légales
- [x] Contrôles visuels, mobile, accessibilité (axe : 0 défaut)
- [x] En ligne sur https://farfouillo.vercel.app (importé par Clem le 27/12 à 8 h), toujours en noindex
- [x] README + LANCEMENT.md

## Phase 2 : outils gratuits pour attirer du trafic (volumes FR/mois, difficulté)
- [x] /devinettes-enfants : « devinette enfant » 6600 (14)
- [x] /invitation-anniversaire-a-imprimer : 4400 (31) + gratuite 1000 (26)
- [x] /message-code-secret : « code césar » 3600 (25), « message codé » 880, « alphabet codé » 590
- [x] /generateur-mots-meles : 1000 (8) + 1000 (17)
- [x] /labyrinthe-a-imprimer : 1000 (19)
- [x] /carte-au-tresor-a-imprimer : 590 (9)
Etsy écarté : depuis oct. 2026, guides générés par IA interdits et vraie photo exigée.
Vercel : la création de projet est refusée au connecteur (403), Clem doit importer le dépôt lui-même.

## Phase 3
- [x] Puzzle à partir d’une photo, économie d’encre, étiquettes du trésor
- [x] Version anglaise (/en)
- [x] Relecture complète des devinettes françaises
- [x] /chasse-aux-oeufs (4400/mois, 24), /charades-enfants (1900, 18), /blagues-enfants (2400, 23)
- [x] Neuf pages de thèmes en anglais (/en/easter-scavenger-hunt 1300, /en/halloween-scavenger-hunt 1900, /en/christmas-scavenger-hunt 2400…)
- Le dépôt GitHub est PUBLIC (constaté le 27/12 vers 1 h) : aucun secret dedans. Passage en privé : à Clem de décider.
- [x] /chasse-au-tresor-adulte, /en/riddles-for-kids, neuf épingles Pinterest (marketing/pins)
- [x] Essai de 440 chasses tirées au hasard : un chevauchement de texte trouvé et corrigé
