import { type Alea, choix, entier, melanger } from './alea';

export interface Ile {
  /** Contour lissé, dans un cadre de 1000 × 660 */
  contour: string; plage: string; ilot: string;
  reperes: { id: string; x: number; y: number; t: number }[];
  sentier: string; croix: { x: number; y: number }; vagues: { x: number; y: number }[]; navire: { x: number; y: number };
}
type P = { x: number; y: number };

/** Courbe fermée passant par les points (Catmull-Rom vers Bézier) */
const boucle = (p: P[]) => {
  const n = p.length, at = (i: number) => p[(i + n) % n], q = (v: number) => v.toFixed(1);
  let d = `M${q(p[0].x)} ${q(p[0].y)}`;
  for (let i = 0; i < n; i++) {
    const [a, b, c, e] = [at(i - 1), at(i), at(i + 1), at(i + 2)];
    d += `C${q(b.x + (c.x - a.x) / 6)} ${q(b.y + (c.y - a.y) / 6)} ${q(c.x - (e.x - b.x) / 6)} ${q(c.y - (e.y - b.y) / 6)} ${q(c.x)} ${q(c.y)}`;
  }
  return `${d}Z`;
};
const blob = (r: Alea, cx: number, cy: number, rx: number, ry: number, n: number, creux: number) =>
  Array.from({ length: n }, (_, i) => {
    const a = (i / n) * Math.PI * 2, k = 1 - r() * creux;
    return { x: cx + Math.cos(a) * rx * k, y: cy + Math.sin(a) * ry * k, a, k };
  });

export function creerIle(r: Alea): Ile {
  const cx = 470, cy = 335, rx = 400, ry = 272;
  const pts = blob(r, cx, cy, rx, ry, 13, 0.3);
  const reduit = (p: { a: number; k: number }, m: number) => ({ x: cx + Math.cos(p.a) * rx * p.k * m, y: cy + Math.sin(p.a) * ry * p.k * m });
  // Repères : un par secteur, dans un anneau intérieur, assez éloignés les uns des autres
  const ids = melanger(r, ['palmier', 'montagne', 'volcan', 'grotte', 'pont', 'rocher', 'cabane', 'palmier']);
  const reperes: Ile['reperes'] = [];
  const secteurs = 7, tour = r() * Math.PI * 2;
  for (let i = 0; i < secteurs; i++) {
    const a = tour + (i / secteurs) * Math.PI * 2, k = 0.5 + r() * 0.06;
    reperes.push({ id: ids[i], x: cx + Math.cos(a) * rx * k, y: cy + Math.sin(a) * ry * k, t: entier(r, 88, 104) });
  }
  const etapes = reperes.slice(0, 5);
  const centre = { x: cx + entier(r, -30, 30), y: cy + entier(r, -14, 20) };
  // Le sentier longe quatre repères puis plonge vers la croix, au centre
  const passe: P[] = [reduit(pts[Math.floor(r() * pts.length)], 0.97)];
  const dep = etapes.reduce((m, e, i) => (Math.hypot(e.x - passe[0].x, e.y - passe[0].y) < Math.hypot(etapes[m].x - passe[0].x, etapes[m].y - passe[0].y) ? i : m), 0);
  const rang = [...etapes.slice(dep), ...etapes.slice(0, dep)].slice(0, 4);
  rang.forEach((e, i) => { const m = 0.72; passe.push({ x: cx + (e.x - cx) * m + (i % 2 ? 14 : -14), y: cy + (e.y - cy) * m + 26 }); });
  passe.push(centre);
  let sentier = `M${passe[0].x.toFixed(1)} ${passe[0].y.toFixed(1)}`;
  for (let i = 1; i < passe.length; i++) {
    const [a, b] = [passe[i - 1], passe[i]], s = i % 2 ? 26 : -26;
    sentier += `Q${((a.x + b.x) / 2 + s).toFixed(1)} ${((a.y + b.y) / 2 - s).toFixed(1)} ${b.x.toFixed(1)} ${b.y.toFixed(1)}`;
  }
  const coin = choix(r, [{ x: 40, y: 540 }, { x: 40, y: 36 }]);
  const vagues = [[900, 60], [945, 330], [90, 90], [70, 300], [120, 600], [520, 30], [660, 640], [300, 640]]
    .map(([x, y]) => ({ x: x + entier(r, -14, 14), y: y + entier(r, -8, 8) })).filter((v) => Math.hypot(v.x - coin.x - 60, v.y - coin.y - 40) > 110);
  return {
    contour: boucle(pts), plage: boucle(pts.map((p) => reduit(p, 0.88))), ilot: boucle(blob(r, 900, 560, 52, 34, 7, 0.25)),
    reperes, sentier, croix: centre, vagues, navire: coin,
  };
}
