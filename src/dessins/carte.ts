import { b, C, f, l, R, type Dessin } from './outils';
export const REPERES: Record<string, Dessin> = {
  palmier: [l('M48 92Q42 66 54 40', 8), b('menthe', 'M54 40Q30 22 10 40Q32 34 54 40ZM54 40Q74 18 94 36Q72 32 54 40ZM54 40Q50 14 28 10Q42 22 54 40ZM54 40Q64 14 84 12Q66 22 54 40Z'), b('tomate', C(50, 46, 4)), b('tomate', C(60, 45, 4))],
  montagne: [b('ciel', 'M4 88L38 20L62 62L72 46L96 88Z'), b('papier', 'M38 20L50 42L42 40L36 48L29 39Z'), l('M62 62L54 78')],
  volcan: [b('tomate', 'M8 90L38 34H62L92 90Z'), f('soleil', 'M38 34H62L68 46L60 56L52 46L44 58L33 46Z'), l('M44 24Q40 16 46 10M56 24Q62 14 54 6'), l('M8 90L38 34H62L92 90')],
  grotte: [b('ciel', 'M6 88Q8 30 50 26Q92 30 94 88Z'), b('encre', 'M32 88Q30 52 50 50Q70 52 68 88Z'), l('M20 60L30 56M74 50L82 58')],
  navire: [b('papier', 'M48 16Q78 26 74 58H48Z'), b('tomate', 'M44 22Q22 34 24 58H44Z'), l('M46 10V68', 4), b('soleil', 'M10 66H90L78 88H24Z'), b('encre', C(38, 76, 3)), b('encre', C(52, 76, 3)), b('encre', C(66, 76, 3)), b('tomate', 'M46 10L62 5L46 2Z')],
  serpent: [b('menthe', 'M8 86Q8 62 22 62Q36 62 36 86ZM42 86Q42 56 56 56Q70 56 70 86ZM74 86V44Q74 26 88 28Q98 32 92 42L84 46V86Z'), f('encre', C(86, 36, 2.4)), l('M2 88H98', 3)],
  pont: [b('soleil', R(8, 46, 84, 10, 2)), l('M8 46Q50 22 92 46M22 46V38M36 46V33M50 46V32M64 46V33M78 46V38M20 56V78M80 56V78', 3)],
  rocher: [b('ciel', 'M10 86Q12 52 34 50Q46 24 66 44Q90 46 92 86Z'), l('M34 50Q40 60 36 70M66 44Q60 56 66 66')],
};
