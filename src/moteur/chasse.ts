import { parId, parIdDe } from '../contenu/cachettes';
import { universParId, universParIdDe } from '../contenu/univers';
import type { Cachette, Langue, Niveau, UniversId } from '../contenu/types';
import { TEXTES } from '../textes';
import { creerAlea, choix, hacher, melanger, type Alea } from './alea';
import {
  creerAnagramme, creerBataille, creerCalcul, creerCesar, creerLabyrinthe, creerMorse, creerMotsMeles,
  creerSymboles, creerVoyelles, type Enigme, type TypeEnigme,
} from './casse-tetes';
import { lettres, typoDe } from './texte';

export interface CachettePerso { id: string; nom: string; ou: string }
export interface Photo { image: string; ratio: number }
/** Une photo (JPEG réduit) reste sur l'appareil : elle ne voyage jamais dans le lien de partage. */
export interface Retouche { tour?: number; texte?: string; photo?: Photo }

export interface Reglages {
  langue: Langue;
  prenom: string;
  niveau: Niveau;
  univers: UniversId;
  cachettes: string[];
  perso: CachettePerso[];
  tresor: string;
  equipes: 1 | 2;
  graine: number;
  formule: 'petite' | 'grande';
  invites: string[];
  fete: { date: string; heure: string; lieu: string; reponse: string };
  retouches: Record<string, Retouche>;
  /** Aplats blancs pour ménager l'imprimante */
  eco: boolean;
}

export interface Carte {
  cle: string;
  numero: number;
  total: number;
  /** Où le parent cache cette carte. null : on la donne en main propre. */
  pose: Cachette | null;
  /** Où mène l'énigme */
  cible: Cachette;
  narration: string;
  enigme: Enigme;
  defi: string | null;
  coupDePouce: string;
}

export interface Parcours { nom: string; indice: 0 | 1; cartes: Carte[] }

export interface Chasse { reglages: Reglages; parcours: Parcours[]; duree: number }

/** Sans prénom, on laisse des pointillés : l'adulte dit le prénom en lisant, ou l'écrit. */
export const POINTILLES = '.................';

export const LIMITES = {
  petite: { min: 3, max: 5 },
  grande: { min: 3, max: 12 },
} as const;

export const reglagesParDefaut = (langue: Langue = 'fr'): Reglages => ({
  langue,
  prenom: '', niveau: 'moyens', univers: 'pirates',
  cachettes: [], perso: [], tresor: '', equipes: 1, graine: 1, formule: 'petite',
  invites: [], fete: { date: '', heure: '', lieu: '', reponse: '' }, retouches: {}, eco: false,
});

const TYPES: Record<Reglages['formule'], Record<Niveau, TypeEnigme[]>> = {
  petite: {
    petits: ['devinette', 'ombre'],
    moyens: ['devinette', 'voyelles'],
    grands: ['devinette', 'cesar'],
  },
  grande: {
    petits: ['devinette', 'morceaux', 'labyrinthe', 'ombre'],
    moyens: ['devinette', 'symboles', 'labyrinthe', 'miroir', 'anagramme', 'calcul', 'motsmeles', 'voyelles'],
    grands: ['devinette', 'cesar', 'motsmeles', 'calcul', 'morse', 'bataille', 'symboles', 'labyrinthe'],
  },
};

export function cachetteDe(r: Reglages, id: string): Cachette | undefined {
  const c = parIdDe(r.langue).get(id);
  if (c) return c;
  const p = r.perso.find((x) => x.id === id);
  if (!p) return undefined;
  return {
    id: p.id, nom: p.nom, ou: p.ou || p.nom, mot: lettres(p.nom.replace(r.langue === 'en' ? /^(the |a |an |my |our )/i : /^(l’|l'|la |le |les |un |une |des |mon |ma |mes )/i, '')),
    pose: TEXTES[r.langue].pouce.poseLibre(p.ou || p.nom), piece: 'perso',
    enigmes: { petits: [], moyens: [], grands: [] },
  };
}

/** Ordre de visite : le jardin d'un seul tenant (on ne remet pas ses chaussures trois fois) et pas deux fois la même pièce de suite. */
export function ordonner(r: Alea, cachettes: Cachette[], tresorDehors: boolean): Cachette[] {
  const dedans = cachettes.filter((c) => c.piece !== 'jardin');
  const dehors = melanger(r, cachettes.filter((c) => c.piece === 'jardin'));
  let meilleur = melanger(r, dedans), score = Infinity;
  for (let i = 0; i < 60 && score > 0; i++) {
    const essai = melanger(r, dedans);
    const s = essai.reduce((n, c, k) => n + (k > 0 && c.piece === essai[k - 1].piece ? 1 : 0), 0);
    if (s < score) { score = s; meilleur = essai; }
  }
  if (tresorDehors) return [...meilleur, ...dehors];
  const coupe = Math.floor(meilleur.length / 2);
  return [...meilleur.slice(0, coupe), ...dehors, ...meilleur.slice(coupe)];
}

function possible(t: TypeEnigme, c: Cachette, niveau: Niveau): boolean {
  const perso = c.piece === 'perso';
  const n = lettres(c.mot).length;
  switch (t) {
    case 'devinette': return !perso;
    case 'morceaux': case 'ombre': return !perso;
    case 'anagramme': return n >= 4 && n <= 10;
    case 'motsmeles': return n >= 3 && n <= 16;
    case 'miroir': case 'voyelles': return lettres(c.ou).length >= 5;
    case 'calcul': return lettres(c.mot).length <= (niveau === 'moyens' ? 10 : 13);
    default: return n >= 2;
  }
}

/** Photo d'une vraie cachette, coupée en six et mélangée */
export function creerPhoto(r: Alea, p: Photo): Enigme {
  const [cols, rangs] = p.ratio >= 1 ? [3, 2] : [2, 3];
  let ordre = melanger(r, [0, 1, 2, 3, 4, 5]);
  while (ordre.filter((v, i) => v === i).length > 1) ordre = melanger(r, ordre);
  return { type: 'photo', image: p.image, ratio: p.ratio, cols, rangs, ordre };
}

const initiale = (nom: string) => lettres(nom.replace(/^(l’|le |la |les |un |une |ton |the |a |your )/, ''))[0];
const court = (c: Cachette, max: number) => (lettres(c.ou).length <= max ? c.ou : c.mot);

export function creerEnigme(t: TypeEnigme, c: Cachette, r: Alea, reg: Reglages, leurres: Cachette[]): Enigme | null {
  const dur = reg.niveau === 'grands';
  switch (t) {
    case 'devinette': return { type: 'devinette', lignes: c.enigmes[reg.niveau].map(typoDe(reg.langue)) };
    case 'ombre': return { type: 'ombre', dessin: c.id };
    case 'morceaux': {
      const [cols, rangs] = [3, 2];
      let ordre = melanger(r, [0, 1, 2, 3, 4, 5]);
      while (ordre.filter((v, i) => v === i).length > 1) ordre = melanger(r, ordre);
      return { type: 'morceaux', dessin: c.id, cols, rangs, ordre };
    }
    case 'labyrinthe': {
      const nb = 3;
      const bonne = Math.floor(r() * nb);
      const autres = melanger(r, leurres.filter((x) => x.id !== c.id)).slice(0, nb - 1);
      if (autres.length < nb - 1) return null;
      const s = [...autres];
      s.splice(bonne, 0, c);
      const [w, h] = reg.niveau === 'petits' ? [12, 6] : reg.niveau === 'moyens' ? [20, 9] : [28, 12];
      return { type: 'labyrinthe', laby: creerLabyrinthe(r, w, h, nb, bonne), sorties: s.map(({ id, nom }) => ({ id, nom })), bonne };
    }
    case 'symboles': return creerSymboles(r, dur ? court(c, 22) : court(c, 14));
    case 'anagramme': return creerAnagramme(r, c.mot);
    case 'miroir': return { type: 'miroir', texte: c.ou.toUpperCase() };
    case 'voyelles': return creerVoyelles(court(c, 24));
    case 'motsmeles': {
      const message = dur ? court(c, 16) : c.mot;
      const g = creerMotsMeles(r, message, universParIdDe(reg.langue).get(reg.univers)!.mots, dur);
      return g && { type: 'motsmeles', ...g, longueurs: longueurs(message) };
    }
    case 'calcul': return creerCalcul(r, c.mot, dur);
    case 'bataille': return creerBataille(r, court(c, 18));
    case 'cesar': return creerCesar(r, court(c, 24));
    case 'morse': return creerMorse(court(c, 14));
    default: return null;
  }
}
const longueurs = (m: string) => m.split(/[\s’']+/).map((x) => lettres(x).length).filter(Boolean);

export function creerChasse(reglages: Reglages): Chasse {
  const u = universParIdDe(reglages.langue).get(reglages.univers)!;
  const typo = typoDe(reglages.langue), pouce = TEXTES[reglages.langue].pouce;
  const prenom = reglages.prenom.trim() || POINTILLES;
  const remplir = (s: string) => typo(s.replaceAll('{prenom}', prenom));
  const tresor = cachetteDe(reglages, reglages.tresor);
  if (!tresor) throw new Error('tresor');
  const cachettes = [...new Set(reglages.cachettes)].filter((id) => id !== reglages.tresor)
    .map((id) => cachetteDe(reglages, id)).filter((c): c is Cachette => !!c);
  const tous = [...cachettes, tresor];
  // Leurres des labyrinthes : d'abord des cachettes du catalogue, faciles à dessiner
  const leurres = [...parIdDe(reglages.langue).values()].filter((c) => !['jardin', 'garage'].includes(c.piece) || tous.some((t) => t.piece === c.piece));

  const parcours: Parcours[] = [];
  for (let e = 0; e < reglages.equipes; e++) {
    const r = creerAlea(hacher(`${reglages.graine}/${e}`));
    let ordre = ordonner(r, cachettes, tresor.piece === 'jardin');
    // La deuxième équipe ne doit jamais être au même endroit au même moment
    if (e === 1) {
      const un = parcours[0].cartes.map((c) => c.cible.id);
      let mieux = ordre, conflits = Infinity;
      for (let i = 0; i < 200 && conflits > 0; i++) {
        const essai = ordonner(r, cachettes, tresor.piece === 'jardin');
        const n = essai.filter((c, k) => c.id === un[k]).length;
        if (n < conflits) { conflits = n; mieux = essai; }
      }
      ordre = mieux;
    }
    const cibles = [...ordre, tresor];
    const narrations = melanger(r, u.narrations);
    const defis = melanger(r, u.defis);
    const types = TYPES[reglages.formule][reglages.niveau];
    const compte = new Map<TypeEnigme, number>();
    let precedent: TypeEnigme | null = null;

    const cartes = cibles.map((cible, i): Carte => {
      const cle = `${e}-${cible.id}`;
      const ret = reglages.retouches[cle] ?? {};
      const tour = ret.tour ?? 0;
      const ra = creerAlea(hacher(`${reglages.graine}/${cle}/${tour}`));
      // On privilégie les types les moins vus, la devinette comptant pour moitié : elle revient donc plus souvent.
      const permis = types.filter((t) => possible(t, cible, reglages.niveau));
      const base = melanger(creerAlea(hacher(`${reglages.graine}/${cle}`)), permis.length ? permis : (['labyrinthe'] as TypeEnigme[]))
        .sort((a, b) => poids(a) - poids(b));
      function poids(t: TypeEnigme) {
        return (compte.get(t) ?? 0) * (t === 'devinette' ? 0.5 : 1) + (t === precedent ? 3 : 0) + (i === 0 && t !== 'devinette' ? 1 : 0);
      }
      let enigme: Enigme | null = null;
      if (ret.texte?.trim()) enigme = { type: 'libre', lignes: ret.texte.trim().split('\n').map(typo) };
      else if (ret.photo) enigme = creerPhoto(ra, ret.photo);
      for (let k = 0; k < base.length && !enigme; k++) enigme = creerEnigme(base[(tour + k) % base.length], cible, ra, reglages, leurres);
      enigme ??= creerEnigme('labyrinthe', cible, ra, reglages, leurres)!;
      precedent = enigme.type;
      compte.set(enigme.type, (compte.get(enigme.type) ?? 0) + 1);
      const derniere = i === cibles.length - 1;
      return {
        cle, numero: i + 1, total: cibles.length,
        pose: i === 0 ? null : cibles[i - 1], cible,
        narration: remplir(derniere ? u.derniere : narrations[i % narrations.length]),
        enigme,
        defi: !derniere && i % 2 === 1 ? typo(defis[Math.floor(i / 2) % defis.length]) : null,
        coupDePouce: typo(cible.piece === 'perso'
          ? pouce.sans(cible.mot[0] ?? '?')
          // On ne souffle la lettre que si le nom courant et le mot codé commencent pareil
          : pouce.avec(pouce.pieces[cible.piece], initiale(cible.nom) === cible.mot[0] ? cible.mot[0] : '')),
      };
    });
    parcours.push({ nom: reglages.equipes === 2 ? u.equipes[e] : '', indice: e as 0 | 1, cartes });
  }
  const parCarte = { petits: 3, moyens: 4, grands: 5 }[reglages.niveau];
  return { reglages, parcours, duree: Math.round(((tous.length) * parCarte + 5) / 5) * 5 };
}

/* Partage par lien : les réglages voyagent dans l'adresse, jamais sur un serveur. */
export function versLien(r: Reglages): string {
  const octets = new TextEncoder().encode(JSON.stringify({ ...r, retouches: Object.fromEntries(Object.entries(r.retouches).map(([k, { photo: _, ...v }]) => [k, v])) }));
  let s = '';
  octets.forEach((o) => (s += String.fromCharCode(o)));
  return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

export function depuisLien(s: string): Reglages | null {
  try {
    const bin = atob(s.replace(/-/g, '+').replace(/_/g, '/'));
    return assainir(JSON.parse(new TextDecoder().decode(Uint8Array.from(bin, (c) => c.charCodeAt(0)))));
  } catch { return null; }
}

/** Ne garde que des champs connus et bien formés (lien ou stockage local abîmés). */
export function assainir(x: unknown): Reglages | null {
  if (!x || typeof x !== 'object') return null;
  const o = x as Record<string, unknown>;
  const d = reglagesParDefaut();
  const txt = (v: unknown, n: number) => (typeof v === 'string' ? v.slice(0, n) : '');
  const perso = (Array.isArray(o.perso) ? o.perso : []).slice(0, 12)
    .map((p) => ({ id: txt(p?.id, 20), nom: txt(p?.nom, 40), ou: txt(p?.ou, 60) }))
    .filter((p) => /^perso-\w+$/.test(p.id) && lettres(p.nom).length >= 2);
  const connu = (id: unknown): id is string => typeof id === 'string' && (parId.has(id) || perso.some((p) => p.id === id));
  const fete = (o.fete ?? {}) as Record<string, unknown>;
  const retouches: Record<string, Retouche> = {};
  if (o.retouches && typeof o.retouches === 'object')
    for (const [k, v] of Object.entries(o.retouches as Record<string, Retouche>).slice(0, 40))
      if (/^[01]-[\w-]+$/.test(k) && v) retouches[k] = {
        tour: Number.isInteger(v.tour) ? Math.min(999, Math.max(0, v.tour!)) : 0, texte: txt(v.texte, 400) || undefined,
        ...(photoValide(v.photo) ? { photo: { image: v.photo.image, ratio: v.photo.ratio } } : {}) };
  return {
    langue: o.langue === 'en' ? 'en' : 'fr',
    prenom: txt(o.prenom, 24),
    niveau: ['petits', 'moyens', 'grands'].includes(o.niveau as string) ? (o.niveau as Niveau) : d.niveau,
    univers: universParId.has(o.univers as UniversId) ? (o.univers as UniversId) : d.univers,
    cachettes: (Array.isArray(o.cachettes) ? o.cachettes : []).filter(connu).slice(0, 12),
    perso, tresor: connu(o.tresor) ? o.tresor : '',
    equipes: o.equipes === 2 ? 2 : 1,
    graine: Number.isInteger(o.graine) ? Math.abs(o.graine as number) % 1e9 : d.graine,
    formule: o.formule === 'grande' ? 'grande' : 'petite',
    invites: (Array.isArray(o.invites) ? o.invites : []).map((i) => txt(i, 24)).filter(Boolean).slice(0, 20),
    fete: { date: txt(fete.date, 40), heure: txt(fete.heure, 40), lieu: txt(fete.lieu, 120), reponse: txt(fete.reponse, 80) },
    retouches, eco: o.eco === true,
  };
}

const photoValide = (p: unknown): p is Photo => !!p && typeof p === 'object'
  && typeof (p as Photo).image === 'string' && /^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test((p as Photo).image) && (p as Photo).image.length < 600_000
  && Number.isFinite((p as Photo).ratio) && (p as Photo).ratio > 0.2 && (p as Photo).ratio < 5;

/** Sélection équilibrée pour démarrer sans réfléchir */
export function suggerer(graine: number, n: number, pieces: string[]): { cachettes: string[]; tresor: string } {
  const r = creerAlea(hacher(`suggestion/${graine}`));
  const faciles = ['frigo', 'table', 'canape', 'coussin', 'rideau', 'bibliotheque', 'plante', 'lit', 'oreiller', 'doudou',
    'armoire', 'baignoire', 'serviette', 'linge', 'chaussures', 'manteau', 'machine', 'lampe', 'miroir', 'chaise',
    'lettres', 'arbre', 'fleurs', 'cartable', 'jeux', 'porte'];
  const dispo = melanger(r, faciles.map((id) => parId.get(id)!).filter((c) => pieces.includes(c.piece)));
  const vues = new Map<string, number>();
  const pris: Cachette[] = [];
  while (pris.length < Math.min(n, dispo.length - 1)) {
    const reste = dispo.filter((c) => !pris.includes(c));
    const min = Math.min(...reste.map((c) => vues.get(c.piece) ?? 0));
    const c = reste.find((x) => (vues.get(x.piece) ?? 0) === min)!;
    vues.set(c.piece, (vues.get(c.piece) ?? 0) + 1);
    pris.push(c);
  }
  const tresors = ['jouets', 'machine', 'lit', 'armoire', 'baignoire', 'valise', 'cabane', 'canape'].filter((id) => {
    const c = parId.get(id)!;
    return pieces.includes(c.piece) && !pris.some((p) => p.id === id);
  });
  return { cachettes: pris.map((c) => c.id), tresor: tresors.length ? choix(r, tresors) : dispo.find((c) => !pris.includes(c))?.id ?? '' };
}
