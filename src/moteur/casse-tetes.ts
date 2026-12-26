import { type Alea, choix, entier, melanger } from './alea';
import { propre } from './grille';
import { capitales, lettres } from './texte';

/* ------------------------------------------------------------------ */
/* Types                                                               */
/* ------------------------------------------------------------------ */

export type Enigme =
  | { type: 'devinette'; lignes: string[] }
  | { type: 'libre'; lignes: string[] }
  | { type: 'morceaux'; dessin: string; cols: number; rangs: number; ordre: number[] }
  | { type: 'ombre'; dessin: string }
  | { type: 'photo'; image: string; ratio: number; cols: number; rangs: number; ordre: number[] }
  | { type: 'labyrinthe'; laby: Labyrinthe; sorties: { id: string; nom: string }[]; bonne: number }
  | { type: 'symboles'; code: number[][]; table: { lettre: string; symbole: number }[] }
  | { type: 'anagramme'; groupes: string[] }
  | { type: 'miroir'; texte: string }
  | { type: 'voyelles'; mots: string[] }
  | { type: 'motsmeles'; grille: string[][]; mots: string[]; longueurs: number[] }
  | { type: 'calcul'; operations: string[]; coupures: number[]; table: { lettre: string; valeur: number }[] }
  | { type: 'bataille'; grille: string[][]; coordonnees: string[]; coupures: number[] }
  | { type: 'cesar'; texte: string; decalage: number }
  | { type: 'morse'; mots: string[][] };

export type TypeEnigme = Enigme['type'];

/** Cellule = masque des murs : 1 haut, 2 droite, 4 bas, 8 gauche */
export interface Labyrinthe {
  cols: number;
  rangs: number;
  murs: number[];
  /** Colonne d'entrée (en haut) et colonnes de sortie (en bas) */
  entree: number;
  sorties: number[];
}

const A = 65;

/* ------------------------------------------------------------------ */
/* Labyrinthe à plusieurs sorties, une seule accessible                 */
/* ------------------------------------------------------------------ */

const DIRS = [
  { dx: 0, dy: -1, mur: 1, oppose: 4 },
  { dx: 1, dy: 0, mur: 2, oppose: 8 },
  { dx: 0, dy: 1, mur: 4, oppose: 1 },
  { dx: -1, dy: 0, mur: 8, oppose: 2 },
];

export function atteignables(l: Labyrinthe, depuis: number): Set<number> {
  const vus = new Set([depuis]);
  const file = [depuis];
  while (file.length) {
    const c = file.pop()!;
    const x = c % l.cols, y = Math.floor(c / l.cols);
    for (const d of DIRS) {
      if (l.murs[c] & d.mur) continue;
      const nx = x + d.dx, ny = y + d.dy;
      if (nx < 0 || ny < 0 || nx >= l.cols || ny >= l.rangs) continue;
      const n = ny * l.cols + nx;
      if (!vus.has(n)) { vus.add(n); file.push(n); }
    }
  }
  return vus;
}

export function chemin(l: Labyrinthe, a: number, b: number): number[] | null {
  const parent = new Map<number, number>([[a, -1]]);
  const file = [a];
  for (let i = 0; i < file.length; i++) {
    const c = file[i];
    if (c === b) {
      const p: number[] = [];
      for (let k = b; k !== -1; k = parent.get(k)!) p.push(k);
      return p.reverse();
    }
    const x = c % l.cols, y = Math.floor(c / l.cols);
    for (const d of DIRS) {
      if (l.murs[c] & d.mur) continue;
      const nx = x + d.dx, ny = y + d.dy;
      if (nx < 0 || ny < 0 || nx >= l.cols || ny >= l.rangs) continue;
      const n = ny * l.cols + nx;
      if (!parent.has(n)) { parent.set(n, c); file.push(n); }
    }
  }
  return null;
}

export function creerLabyrinthe(r: Alea, cols: number, rangs: number, nbSorties: number, bonne: number): Labyrinthe {
  for (;;) {
    const murs = new Array(cols * rangs).fill(15);
    const vus = new Set([0]);
    const pile = [0];
    while (pile.length) {
      const c = pile[pile.length - 1];
      const x = c % cols, y = Math.floor(c / cols);
      const libres = DIRS.filter((d) => {
        const nx = x + d.dx, ny = y + d.dy;
        return nx >= 0 && ny >= 0 && nx < cols && ny < rangs && !vus.has(ny * cols + nx);
      });
      if (!libres.length) { pile.pop(); continue; }
      const d = choix(r, libres);
      const n = (y + d.dy) * cols + x + d.dx;
      murs[c] &= ~d.mur;
      murs[n] &= ~d.oppose;
      vus.add(n);
      pile.push(n);
    }
    const sorties = Array.from({ length: nbSorties }, (_, i) => Math.floor(((i + 0.5) * cols) / nbSorties));
    const l: Labyrinthe = { cols, rangs, murs, entree: Math.floor(cols / 2), sorties };
    const bas = (i: number) => (rangs - 1) * cols + sorties[i];

    // On ferme la branche de chaque mauvaise sortie juste après la bifurcation,
    // le plus tard possible, pour que l'impasse reste trompeuse.
    let ok = true;
    for (let i = 0; i < nbSorties && ok; i++) {
      if (i === bonne) continue;
      const bon = new Set(chemin(l, l.entree, bas(bonne))!);
      const faux = chemin(l, l.entree, bas(i));
      if (!faux) continue; // déjà isolée par une coupure précédente
      const bif = faux.findIndex((c) => !bon.has(c));
      if (bif < 1) { ok = false; break; }
      const k = Math.min(faux.length - 1, bif + Math.floor((faux.length - bif) * 0.6));
      const [u, w] = [faux[k - 1], faux[k]];
      const d = DIRS.find((q) => u + q.dy * cols + q.dx === w)!;
      l.murs[u] |= d.mur;
      l.murs[w] |= d.oppose;
    }
    const zone = atteignables(l, l.entree);
    const long = chemin(l, l.entree, bas(bonne))?.length ?? 0;
    if (ok && sorties.every((_, i) => zone.has(bas(i)) === (i === bonne)) && long >= rangs * 1.5) return l;
  }
}

/* ------------------------------------------------------------------ */
/* Mots mêlés : les lettres restantes forment le message                */
/* ------------------------------------------------------------------ */

export function creerMotsMeles(r: Alea, message: string, banque: string[], diagonales: boolean) {
  const reste = lettres(message);
  const sens = diagonales
    ? [[1, 0], [0, 1], [1, 1], [-1, 1], [-1, 0], [0, -1]]
    : [[1, 0], [0, 1]];
  const cotes = reste.length > 13 ? [8, 9, 10] : [7, 8, 9];
  for (let essai = 0; essai < 600; essai++) {
    const n = cotes[Math.floor(essai / 200)];
    const cible = n * n - reste.length;
    const g: (string | null)[][] = Array.from({ length: n }, () => new Array(n).fill(null));
    const places: string[] = [];
    let remplies = 0;
    const candidats = melanger(r, banque.filter((m) => m.length <= n && !lettres(message).includes(m)))
      .sort((a, b) => b.length - a.length + (r() - 0.5) * 4);
    for (const mot of candidats) {
      if (remplies === cible) break;
      const poses: { x: number; y: number; d: number[]; neuves: number }[] = [];
      for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) for (const d of sens) {
        const fx = x + d[0] * (mot.length - 1), fy = y + d[1] * (mot.length - 1);
        if (fx < 0 || fy < 0 || fx >= n || fy >= n) continue;
        let neuves = 0, bon = true;
        for (let k = 0; k < mot.length; k++) {
          const c = g[y + d[1] * k][x + d[0] * k];
          if (c === null) neuves++;
          else if (c !== mot[k]) { bon = false; break; }
        }
        if (bon && neuves > 0 && neuves <= cible - remplies) poses.push({ x, y, d, neuves });
      }
      if (!poses.length) continue;
      const p = choix(r, poses);
      for (let k = 0; k < mot.length; k++) g[p.y + p.d[1] * k][p.x + p.d[0] * k] = mot[k];
      remplies += p.neuves;
      places.push(mot);
    }
    if (remplies !== cible) continue;
    let i = 0;
    const grille = g.map((l) => l.map((c) => c ?? reste[i++]));
    // Un mot de la liste ne doit apparaître qu'une fois, sinon les lettres restantes sont fausses.
    if (places.some((m) => compter(grille, m) !== 1) || !propre(grille, [...places, reste])) continue;
    return { grille, mots: places.sort() };
  }
  return null;
}

const TOUS_SENS = [[1, 0], [0, 1], [1, 1], [-1, 1], [-1, 0], [0, -1], [-1, -1], [1, -1]];

export function trouver(grille: string[][], mot: string): [number, number][][] {
  const n = grille.length, sorties: [number, number][][] = [];
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) for (const d of TOUS_SENS) {
    const cases: [number, number][] = [];
    for (let k = 0; k < mot.length; k++) {
      const cx = x + d[0] * k, cy = y + d[1] * k;
      if (grille[cy]?.[cx] !== mot[k]) break;
      cases.push([cx, cy]);
    }
    if (cases.length === mot.length) sorties.push(cases);
  }
  return sorties;
}
const compter = (g: string[][], m: string) => trouver(g, m).length;

/* ------------------------------------------------------------------ */
/* Codes                                                                */
/* ------------------------------------------------------------------ */

export const NB_SYMBOLES = 26;

export function creerSymboles(r: Alea, message: string): Enigme {
  const mots = capitales(message).split(' ');
  const utiles = [...new Set(mots.join(''))];
  const leurres = melanger(r, [...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'].filter((c) => !utiles.includes(c)))
    .slice(0, Math.max(2, 12 - utiles.length));
  const symboles = melanger(r, Array.from({ length: NB_SYMBOLES }, (_, i) => i));
  const table = [...utiles, ...leurres].sort().map((lettre, i) => ({ lettre, symbole: symboles[i] }));
  const sym = new Map(table.map((t) => [t.lettre, t.symbole]));
  return { type: 'symboles', code: mots.map((m) => [...m].map((c) => sym.get(c)!)), table };
}

export function creerAnagramme(r: Alea, message: string): Enigme {
  const groupes = capitales(message).split(' ').map((m) => {
    if (m.length < 4) return m;
    for (let i = 0; i < 50; i++) {
      const s = melanger(r, [...m]).join('');
      if (s !== m && s[0] !== m[0]) return s;
    }
    return [...m].reverse().join('');
  });
  return { type: 'anagramme', groupes };
}

export const creerVoyelles = (message: string): Enigme => ({
  type: 'voyelles',
  mots: capitales(message).split(' ').map((m) => m.replace(/[AEIOUY]/g, '_')),
});

export function creerCalcul(r: Alea, message: string, dur: boolean): Enigme {
  const mots = capitales(message).split(' ');
  const ls = mots.join('');
  const utiles = [...new Set(ls)];
  const leurres = melanger(r, [...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'].filter((c) => !utiles.includes(c))).slice(0, 3);
  const valeurs = dur
    ? melanger(r, [12, 14, 15, 16, 18, 20, 21, 24, 25, 27, 28, 30, 32, 35, 36, 40, 42, 45, 48, 49, 54, 56])
    : melanger(r, Array.from({ length: 16 }, (_, i) => i + 4));
  const table = [...utiles, ...leurres].sort().map((lettre, i) => ({ lettre, valeur: valeurs[i] }));
  const val = new Map(table.map((t) => [t.lettre, t.valeur]));
  const operations = [...ls].map((c) => {
    const n = val.get(c)!;
    if (dur) {
      const f = [2, 3, 4, 5, 6, 7, 8, 9].filter((d) => n % d === 0 && n / d >= 2 && n / d <= 9);
      if (f.length && r() < 0.75) { const d = choix(r, f); return `${d} × ${n / d}`; }
      const b = entier(r, 5, 19);
      return r() < 0.5 ? `${n + b} − ${b}` : `${n - Math.min(b, n - 2)} + ${Math.min(b, n - 2)}`;
    }
    if (r() < 0.6) { const a = entier(r, 1, n - 1); return `${a} + ${n - a}`; }
    const b = entier(r, 1, 6);
    return `${n + b} − ${b}`;
  });
  return { type: 'calcul', operations, coupures: coupures(mots), table };
}

const coupures = (mots: string[]) => {
  let n = 0;
  return mots.slice(0, -1).map((m) => (n += m.length));
};

export function creerBataille(r: Alea, message: string): Enigme {
  const mots = capitales(message).split(' ');
  const cote = 6;
  const utiles = [...new Set(mots.join(''))];
  const courantes = 'EEEAAAIIOOUUSSRRTTNNLLDMPCBFGHV';
  const cases = melanger(r, [
    ...utiles,
    ...Array.from({ length: cote * cote - utiles.length }, () => choix(r, [...courantes])),
  ]);
  const grille = Array.from({ length: cote }, (_, y) => cases.slice(y * cote, (y + 1) * cote));
  const coordonnees = [...mots.join('')].map((c) => {
    const possibles: string[] = [];
    grille.forEach((l, y) => l.forEach((x, i) => { if (x === c) possibles.push(`${String.fromCharCode(A + i)}${y + 1}`); }));
    return choix(r, possibles);
  });
  return { type: 'bataille', grille, coordonnees, coupures: coupures(mots) };
}

export function creerCesar(r: Alea, message: string): Enigme {
  const decalage = entier(r, 1, 5);
  const texte = [...capitales(message)]
    .map((c) => (c === ' ' ? ' ' : String.fromCharCode(((c.charCodeAt(0) - A + decalage) % 26) + A))).join('');
  return { type: 'cesar', texte, decalage };
}

export const MORSE: Record<string, string> = {
  A: '.-', B: '-...', C: '-.-.', D: '-..', E: '.', F: '..-.', G: '--.', H: '....', I: '..', J: '.---', K: '-.-',
  L: '.-..', M: '--', N: '-.', O: '---', P: '.--.', Q: '--.-', R: '.-.', S: '...', T: '-', U: '..-', V: '...-',
  W: '.--', X: '-..-', Y: '-.--', Z: '--..',
};
export const creerMorse = (message: string): Enigme => ({
  type: 'morse', mots: capitales(message).split(' ').map((m) => [...m].map((c) => MORSE[c])),
});

/* ------------------------------------------------------------------ */
/* Solveur : rejoue chaque casse-tête comme le ferait un enfant         */
/* ------------------------------------------------------------------ */

/** Renvoie les lettres de la réponse, ou l'identifiant de cachette pour les énigmes en images. */
export function resoudre(e: Enigme): string | null {
  switch (e.type) {
    case 'devinette': case 'libre': case 'photo': return null;
    case 'morceaux': case 'ombre': return e.dessin;
    case 'labyrinthe': {
      const z = atteignables(e.laby, e.laby.entree);
      const ok = e.laby.sorties.map((s, i) => (z.has((e.laby.rangs - 1) * e.laby.cols + s) ? i : -1)).filter((i) => i >= 0);
      return ok.length === 1 ? e.sorties[ok[0]].id : null;
    }
    case 'symboles': return e.code.flat().map((s) => e.table.find((t) => t.symbole === s)!.lettre).join('');
    case 'anagramme': return e.groupes.join('');
    case 'miroir': return lettres(e.texte);
    case 'voyelles': return e.mots.join('');
    case 'motsmeles': {
      const pris = new Set(e.mots.flatMap((m) => trouver(e.grille, m)[0].map(([x, y]) => `${x},${y}`)));
      return e.grille.flatMap((l, y) => l.filter((_, x) => !pris.has(`${x},${y}`))).join('');
    }
    case 'calcul': return e.operations.map((o) => {
      const [a, op, b] = o.split(' ');
      const n = op === '+' ? +a + +b : op === '×' ? +a * +b : +a - +b;
      return e.table.find((t) => t.valeur === n)?.lettre ?? '?';
    }).join('');
    case 'bataille': return e.coordonnees.map((c) => e.grille[+c.slice(1) - 1][c.charCodeAt(0) - A]).join('');
    case 'cesar': return [...e.texte].filter((c) => c !== ' ')
      .map((c) => String.fromCharCode(((c.charCodeAt(0) - A - e.decalage + 26) % 26) + A)).join('');
    case 'morse': return e.mots.flat().map((m) => Object.keys(MORSE).find((k) => MORSE[k] === m)!).join('');
  }
}
