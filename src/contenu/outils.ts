export interface FicheOutil { url: string; nom: string; accroche: string; dessin: 'mots' | 'laby' | 'code' | 'invitation' | 'carte' | 'devinettes' | 'charades' | 'blagues' | 'oeufs' }
export const OUTILS: FicheOutil[] = [
  { url: 'invitation-anniversaire-a-imprimer', nom: 'Invitations d’anniversaire', accroche: 'Neuf thèmes, au prénom de chaque invité, quatre par feuille.', dessin: 'invitation' },
  { url: 'generateur-mots-meles', nom: 'Générateur de mots mêlés', accroche: 'Vos mots, votre grille, la solution avec.', dessin: 'mots' },
  { url: 'labyrinthe-a-imprimer', nom: 'Labyrinthes', accroche: 'Quatre niveaux, de quatre ans à expert, solutions comprises.', dessin: 'laby' },
  { url: 'message-code-secret', nom: 'Messages codés', accroche: 'Code de César, morse, miroir ou alphabet secret.', dessin: 'code' },
  { url: 'carte-au-tresor-a-imprimer', nom: 'Cartes au trésor', accroche: 'Une île différente à chaque fois, ou une carte vierge à dessiner.', dessin: 'carte' },
  { url: 'devinettes-enfants', nom: 'Devinettes', accroche: 'Cinquante-deux « qui suis-je ? » à lire dans la voiture ou à table.', dessin: 'devinettes' },
  { url: 'charades-enfants', nom: 'Charades', accroche: 'Trente-neuf charades de 6 à 12 ans, syllabes expliquées.', dessin: 'charades' },
  { url: 'blagues-enfants', nom: 'Blagues', accroche: 'Courtes, propres et parfois très mauvaises.', dessin: 'blagues' },
  { url: 'chasse-aux-oeufs', nom: 'Kit chasse aux œufs', accroche: 'Une couleur par enfant, des panneaux et des œufs en papier.', dessin: 'oeufs' },
];
