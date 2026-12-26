/**
 * Dessins façon sérigraphie : chaque forme a un aplat légèrement décalé de son trait,
 * comme une impression où les couleurs n'ont pas été parfaitement calées.
 * Le même tracé sert à l'écran (SVG) et dans le PDF.
 */
export const ENCRES = {
  encre: '#1F2A5A', tomate: '#F2573D', soleil: '#FFC83D', menthe: '#8FD3B6', ciel: '#BFE3F2', rose: '#F9B4C0', papier: '#FFFFFF',
} as const;
export type Encre = keyof typeof ENCRES;

/** m: 'b' aplat + trait, 'f' aplat seul, 'l' trait seul */
export interface Forme { m: 'b' | 'f' | 'l'; c?: Encre; d: string; e?: number }
export type Dessin = Forme[];

export const DECALAGE = 1.7;
export const TRAIT = 2.6;

export const b = (c: Encre, d: string, e?: number): Forme => ({ m: 'b', c, d, e });
export const f = (c: Encre, d: string): Forme => ({ m: 'f', c, d });
export const l = (d: string, e?: number): Forme => ({ m: 'l', d, e });

export const R = (x: number, y: number, w: number, h: number, r = 4) =>
  `M${x + r} ${y}H${x + w - r}Q${x + w} ${y} ${x + w} ${y + r}V${y + h - r}Q${x + w} ${y + h} ${x + w - r} ${y + h}H${x + r}Q${x} ${y + h} ${x} ${y + h - r}V${y + r}Q${x} ${y} ${x + r} ${y}Z`;
export const E = (cx: number, cy: number, rx: number, ry: number) =>
  `M${cx - rx} ${cy}A${rx} ${ry} 0 1 0 ${cx + rx} ${cy}A${rx} ${ry} 0 1 0 ${cx - rx} ${cy}Z`;
export const C = (cx: number, cy: number, r: number) => E(cx, cy, r, r);
