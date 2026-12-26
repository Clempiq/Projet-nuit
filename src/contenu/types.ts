export type Langue = 'fr' | 'en';
export type Niveau = 'petits' | 'moyens' | 'grands';

export type Piece = 'cuisine' | 'salon' | 'chambre' | 'bain' | 'entree' | 'garage' | 'jardin' | 'perso';

export interface Cachette {
  id: string;
  /** Nom avec article : « le réfrigérateur » */
  nom: string;
  /** Mot court en capitales, sans accent, utilisé par les casse-têtes */
  mot: string;
  /** Emplacement exact de la carte : « sous le canapé » */
  ou: string;
  /** Consigne pour le parent qui installe la chasse */
  pose: string;
  piece: Piece;
  /** Devinettes par niveau, une chaîne par vers */
  enigmes: Record<Niveau, string[]>;
}

export type UniversId =
  | 'pirates' | 'dinosaures' | 'licornes' | 'espace' | 'detectives'
  | 'chevaliers' | 'paques' | 'halloween' | 'noel';

export interface Univers {
  id: UniversId;
  nom: string;
  accroche: string;
  titre: string;
  tresor: string;
  /** Texte lu à voix haute avant le départ. {prenom} est remplacé. */
  intro: string[];
  /** Petites phrases placées avant l'énigme, une par carte */
  narrations: string[];
  derniere: string;
  fin: string[];
  diplome: string;
  salut: string;
  equipes: [string, string];
  defis: string[];
  /** Mots du thème pour les mots mêlés (capitales sans accent) */
  mots: string[];
}
