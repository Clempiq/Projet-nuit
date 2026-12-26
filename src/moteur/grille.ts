import { type Alea, choix, melanger } from './alea';
import { trouver } from './casse-tetes';

/** Suites de lettres à ne pas laisser apparaître par hasard dans une grille pour enfants */
const INTERDITS = ['CUL', 'CON', 'PUTE', 'MERDE', 'BITE', 'SEXE', 'NAZI', 'CHIE', 'PIPI', 'CACA', 'TUER', 'VIOL', 'ZIZI', 'NICHON', 'SALOP', 'BATARD', 'ENCULE', 'PEDE'];
export const propre = (g: string[][], voulus: string[] = []) =>
  !INTERDITS.some((m) => !voulus.some((v) => v.includes(m)) && trouver(g, m).length > 0);

export type Sens = 'facile' | 'moyen' | 'difficile';
const SENS: Record<Sens, number[][]> = {
  facile: [[1, 0], [0, 1]],
  moyen: [[1, 0], [0, 1], [1, 1], [-1, 1]],
  difficile: [[1, 0], [0, 1], [1, 1], [-1, 1], [-1, 0], [0, -1], [-1, -1], [1, -1]],
};
export interface GrilleLibre { grille: string[][]; mots: string[]; cases: [number, number][][] }

/** Place tous les mots, puis complète avec des lettres courantes. La grille grandit si besoin. */
export function creerGrille(r: Alea, mots: string[], niveau: Sens): GrilleLibre | null {
  const liste = [...new Set(mots)].filter((m) => m.length >= 2);
  if (!liste.length) return null;
  const lettres = liste.reduce((n, m) => n + m.length, 0);
  const depart = Math.max(8, ...liste.map((m) => m.length), Math.ceil(Math.sqrt(lettres * 1.65)));
  for (let n = depart; n <= depart + 6; n++) for (let essai = 0; essai < 40; essai++) {
    const g: (string | null)[][] = Array.from({ length: n }, () => new Array(n).fill(null));
    const cases: [number, number][][] = [];
    let ok = true;
    for (const mot of melanger(r, liste).sort((a, b) => b.length - a.length)) {
      let pose: [number, number][] | null = null;
      for (let k = 0; k < 160 && !pose; k++) {
        const d = choix(r, SENS[niveau]);
        const x = Math.floor(r() * n), y = Math.floor(r() * n);
        const c = [...mot].map((_, i): [number, number] => [x + d[0] * i, y + d[1] * i]);
        if (c.every(([a, b], i) => a >= 0 && b >= 0 && a < n && b < n && (g[b][a] === null || g[b][a] === mot[i]))) pose = c;
      }
      if (!pose) { ok = false; break; }
      pose.forEach(([a, b], i) => { g[b][a] = mot[i]; });
      cases.push(pose);
    }
    if (!ok) continue;
    const mots2 = cases.map((c) => c.map(([a, b]) => g[b][a]).join(''));
    for (let k = 0; k < 40; k++) {
      const pleine = g.map((l) => l.map((c) => c ?? choix(r, [...'EEEEAAAIIOOUUSSSRRRTTTNNNLLLDDMMPPCCBFGHVQJ'])));
      // Un mot de la liste contenu dans un autre apparaît forcément deux fois : on ne compte que les doublons fortuits
      const attendu = (m: string) => mots2.reduce((s, x) => s + (x.split(m).length - 1), 0);
      if (propre(pleine, liste) && mots2.every((m) => m.length < 4 || trouver(pleine, m).length <= attendu(m) * ([...m].reverse().join('') === m ? 2 : 1)))
        return { grille: pleine, mots: mots2, cases };
    }
  }
  return null;
}
