import { C, f, l, type Dessin, type Encre } from './outils';
const COQUE = 'M50 8C66 8 80 38 80 60C80 80 67 92 50 92C33 92 20 80 20 60C20 38 34 8 50 8Z';
const FOND: Encre[] = ['ciel', 'soleil', 'rose', 'menthe'];
const DECOR: ((c: Encre) => Dessin)[] = [
  (c) => [f(c, 'M20.6 53L30 45L40 54L50 45L60 54L70 45L79.4 53L79.6 66L70 58L60 67L50 58L40 67L30 58L20.4 66Z'), l('M20.6 53L30 45L40 54L50 45L60 54L70 45L79.4 53M20.4 66L30 58L40 67L50 58L60 67L70 58L79.6 66')],
  (c) => ([[38, 34, 6], [60, 38, 7], [32, 56, 7], [51, 56, 6], [70, 60, 6], [40, 76, 7], [61, 78, 6]] as const).flatMap(([x, y, r]) => [f(c, C(x, y, r)), l(C(x, y, r))]),
  (c) => [f(c, 'M30 28H70L75.5 40H24.5ZM20 56H80L79 69H21Z'), l('M30 28H70M75.5 40H24.5M20 56H80M79 69H21')],
];
const ACCENT: Record<string, Encre> = { ciel: 'tomate', soleil: 'papier', rose: 'soleil', menthe: 'tomate' };
/** Douze œufs différents : quatre couleurs, trois décors. Deux enfants voisins ne partagent ni l'un ni l'autre. */
export const oeufDe = (i: number): Dessin => {
  const fond = FOND[i % 4];
  return [f(fond, COQUE), ...DECOR[(i + Math.floor(i / 12)) % 3](ACCENT[fond]), l(COQUE, 3.4)];
};
