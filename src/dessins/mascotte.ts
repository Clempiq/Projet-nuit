import type { UniversId } from '../contenu/types';
import { b, C, E, f, l, R, type Dessin } from './outils';

/** Farfouillo : cadre 0 -26 100 140. */
export const CADRE_MASCOTTE = '0 -26 104 140';

const queue: Dessin = [
  b('ciel', 'M70 98Q96 104 97 80Q98 62 88 56Q78 54 78 66Q80 82 66 84Z'),
  f('encre', 'M77 60Q86 52 94 66L96 70Q86 64 78 70ZM79 77Q88 73 97 80L96 87Q87 82 76 85Z'),
  l('M70 98Q96 104 97 80Q98 62 88 56Q78 54 78 66Q80 82 66 84Z'),
];
const corps: Dessin = [
  b('encre', E(36, 108, 11, 5)), b('encre', E(62, 108, 11, 5)),
  b('ciel', 'M26 74Q18 106 34 107H64Q80 106 73 74Z'),
  b('papier', E(50, 93, 14, 13)),
];
const besace: Dessin = [l('M30 74L68 98', 3.2), b('soleil', R(60, 88, 20, 15, 4)), l('M60 94Q70 99 80 94'), b('papier', C(70, 97, 1.8))];
const foulard: Dessin = [b('tomate', 'M22 70Q50 84 78 70L76 80Q50 92 24 80Z'), b('tomate', 'M34 80L24 98L36 95L42 84Z')];
const oreilles: Dessin = [
  b('ciel', 'M18 34Q8 8 18 6Q32 6 40 20Z'), b('ciel', 'M82 34Q92 8 82 6Q68 6 60 20Z'),
  f('encre', 'M21 26Q15 12 20 11Q28 12 33 20Z'), f('encre', 'M79 26Q85 12 80 11Q72 12 67 20Z'),
];
const tete: Dessin = [
  b('ciel', 'M50 14Q78 14 86 38Q96 48 88 52Q84 72 50 74Q16 72 12 52Q4 48 14 38Q22 14 50 14Z'),
  f('papier', 'M18 36Q26 26 40 32L46 40Q30 34 17 44ZM82 36Q74 26 60 32L54 40Q70 34 83 44Z'),
  f('encre', 'M15 47Q28 34 45 42Q46 56 32 61Q18 60 15 47ZM85 47Q72 34 55 42Q54 56 68 61Q82 60 85 47Z'),
  f('encre', 'M46 18Q50 30 54 18Q50 15 46 18Z'),
  b('papier', E(50, 60, 15, 11)),
  f('encre', 'M43 54Q50 50 57 54Q56 61 50 62Q44 61 43 54Z'),
  l('M50 62V65M43 65Q47 69 50 65Q53 69 57 65'),
  f('papier', C(35, 49, 6)), f('encre', C(36.5, 49, 3.4)), f('papier', C(37.8, 47.6, 1.2)),
];
const loupe: Dessin = [
  l('M78 63L88 80', 7),
  b('papier', C(68, 48, 16), 5),
  f('ciel', C(68, 48, 12.5)), f('papier', C(68, 49, 10)), f('encre', C(67, 49, 6)), f('papier', C(69.5, 46.5, 2.1)),
  b('ciel', E(86, 77, 7, 6)), l('M83 73V77M88 73V77', 2),
];
const bras: Dessin = [b('ciel', 'M26 80Q12 84 14 96Q18 102 26 96L32 88Z')];

export const COSTUMES: Record<UniversId | 'aucun', Dessin> = {
  aucun: [],
  pirates: [b('encre', 'M12 22Q16 -2 50 -8Q84 -2 88 22Q70 12 50 13Q30 12 12 22Z'), f('soleil', 'M14 18Q32 8 50 9Q68 8 86 18L88 22Q70 12 50 13Q30 12 12 22Z'), l('M40 5L60 -5M40 -5L60 5', 1.6), b('papier', C(50, 0, 5.2)), f('encre', C(48, -0.6, 1.4)), f('encre', C(52, -0.6, 1.4)), l('M48.5 3H51.5', 1.4)],
  dinosaures: [b('menthe', 'M14 24Q18 2 50 0Q82 2 86 24Q68 14 50 14Q32 14 14 24Z'), b('tomate', 'M30 6L26 -8L42 1Z'), b('tomate', 'M44 1L50 -16L56 1Z'), b('tomate', 'M58 1L74 -8L70 6Z'), f('encre', C(32, 13, 2)), f('encre', C(68, 13, 2))],
  licornes: [b('soleil', 'M43 14L50 -22L57 14Z'), l('M44.5 6L55 2M46 -3L53.5 -7'), b('rose', C(34, 15, 6)), b('tomate', C(44, 13, 5)), b('rose', C(56, 13, 5)), b('menthe', C(66, 15, 6)), f('soleil', C(34, 15, 2)), f('soleil', C(66, 15, 2)), b('menthe', 'M22 24Q16 14 28 16Z'), b('menthe', 'M78 24Q84 14 72 16Z')],
  espace: [l('M50 -4V-16', 3), b('tomate', C(50, -18, 4)), b('papier', 'M8 34Q8 -4 50 -5Q92 -4 92 34L86 38Q82 14 50 14Q18 14 14 38Z'), b('soleil', R(4, 30, 11, 20, 5)), b('soleil', R(85, 30, 11, 20, 5)), f('tomate', 'M42 2H58V7H42Z')],
  detectives: [b('soleil', 'M20 20Q22 -6 50 -8Q78 -6 80 20Q50 6 20 20Z'), b('tomate', 'M14 26Q30 8 50 10Q70 8 86 26Q68 18 50 18Q32 18 14 26Z'), l('M50 -8V10M36 -4Q32 4 32 12M64 -4Q68 4 68 12M26 6Q50 -4 74 6'), b('tomate', C(50, -9, 3.5))],
  chevaliers: [b('tomate', 'M50 -6Q44 -24 60 -23Q78 -20 72 0Q66 -10 50 -6Z'), b('papier', 'M12 34Q10 -4 50 -7Q90 -4 88 34L80 30Q76 16 50 16Q24 16 20 30Z'), l('M50 -7V16'), l('M24 12Q50 0 76 12'), f('encre', C(22, 24, 1.8)), f('encre', C(78, 24, 1.8)), f('encre', C(35, 10, 1.8)), f('encre', C(65, 10, 1.8))],
  paques: [b('papier', 'M34 14Q22 -22 34 -24Q46 -22 45 12Z'), b('papier', 'M66 14Q78 -22 66 -24Q54 -22 55 12Z'), f('rose', 'M36 8Q29 -16 35 -17Q41 -15 41 8Z'), f('rose', 'M64 8Q71 -16 65 -17Q59 -15 59 8Z'), l('M26 17Q50 5 74 17', 4.5)],
  halloween: [b('encre', 'M26 14Q40 -4 44 -22Q58 -18 62 -8L56 -10Q62 6 74 14Z'), b('tomate', 'M27 13Q50 3 73 13L75 18Q50 9 25 18Z'), b('encre', 'M4 24Q26 10 50 11Q74 10 96 24Q74 21 50 21Q26 21 4 24Z'), b('soleil', R(45, 7, 10, 8, 1))],
  noel: [b('tomate', 'M20 18Q26 -14 56 -20Q82 -20 88 4Q74 -8 74 16Z'), b('papier', R(14, 12, 72, 11, 5)), b('papier', C(88, 6, 6))],
};

export const mascotte = (costume: UniversId | 'aucun' = 'aucun'): Dessin => [
  ...queue, ...bras, ...corps, ...besace, ...foulard, ...oreilles, ...tete, ...COSTUMES[costume], ...loupe,
];
export const portrait = (costume: UniversId | 'aucun' = 'aucun'): Dessin => [...oreilles, ...tete, ...COSTUMES[costume], ...loupe.slice(0, 6)];

/** Emblèmes : un trésor et deux petits motifs par univers */
export const EMBLEMES: Record<UniversId, { tresor: Dessin; motifs: [Dessin, Dessin] }> = {
  pirates: {
    tresor: [b('soleil', C(34, 38, 7)), b('soleil', C(48, 34, 8)), b('soleil', C(63, 38, 7)), b('tomate', 'M14 34Q14 12 34 12H66Q86 12 86 34V38Q70 20 50 24Q30 20 14 38Z'), b('soleil', R(10, 44, 80, 42, 4)), b('tomate', R(18, 52, 64, 26, 2)), b('soleil', R(42, 42, 16, 20, 3)), f('encre', C(50, 50, 3)), l('M50 50V56', 3)],
    motifs: [
      [l('M50 22V84', 6), b('soleil', C(50, 16, 8)), l('M32 34H68', 6), l('M14 58Q18 86 50 88Q82 86 86 58', 6), l('M8 66L14 56L24 62M92 66L86 56L76 62', 5)],
      [b('papier', C(50, 50, 36)), b('ciel', C(50, 50, 27)), b('tomate', 'M50 26L57 50H43Z'), b('papier', 'M50 74L43 50H57Z')],
    ],
  },
  dinosaures: {
    tresor: [b('menthe', 'M50 10Q78 26 78 58Q78 84 50 84Q22 84 22 58Q22 26 50 10Z'), f('tomate', C(40, 40, 6)), f('tomate', C(62, 52, 8)), f('tomate', C(40, 66, 5)), f('tomate', C(56, 28, 4)), l('M24 50L34 56L42 48L52 57L62 49L70 56L77 50'), b('soleil', 'M10 78Q20 70 30 77Q40 70 50 77Q60 70 70 77Q80 70 90 78Q84 94 50 94Q16 94 10 78Z'), l('M22 84L40 90M44 82L60 90M66 84L80 88')],
    motifs: [
      [b('menthe', 'M50 92Q30 86 34 64L12 38Q26 36 40 48L50 8L60 48Q74 36 88 38L66 64Q70 86 50 92Z')],
      [b('papier', 'M22 30Q10 20 20 14Q28 10 32 20Q42 14 42 24Q42 30 36 34L64 62Q70 56 76 58Q86 58 80 68Q90 72 86 80Q80 90 70 78Q58 82 58 72Q58 66 62 64L34 36Q30 42 22 30Z')],
    ],
  },
  licornes: {
    tresor: [b('tomate', 'M8 70Q8 22 50 20Q92 22 92 70H80Q80 34 50 32Q20 34 20 70Z'), b('soleil', 'M20 70Q20 34 50 32Q80 34 80 70H69Q69 44 50 43Q31 44 31 70Z'), b('menthe', 'M31 70Q31 44 50 43Q69 44 69 70H59Q59 54 50 53Q41 54 41 70Z'), b('papier', 'M4 80Q2 66 14 66Q20 58 28 64Q38 62 38 74Q38 84 26 84H12Q4 86 4 80Z'), b('papier', 'M62 80Q60 66 72 66Q78 58 86 64Q96 62 96 74Q96 84 84 84H70Q62 86 62 80Z')],
    motifs: [
      [b('soleil', 'M50 10L60 38L90 40L66 58L75 87L50 70L25 87L34 58L10 40L40 38Z')],
      [b('rose', 'M50 82Q14 58 16 34Q24 14 42 24Q50 30 50 36Q50 30 58 24Q76 14 84 34Q86 58 50 82Z')],
    ],
  },
  espace: {
    tresor: [b('soleil', 'M40 74Q42 90 50 97Q58 90 60 74Z'), b('tomate', 'M34 50L16 72L34 74ZM66 50L84 72L66 74Z'), b('papier', 'M50 4Q74 26 68 76H32Q26 26 50 4Z'), f('tomate', 'M50 4Q60 14 65 27H35Q40 14 50 4Z'), l('M50 4Q74 26 68 76H32Q26 26 50 4ZM35 27H65'), b('ciel', C(50, 44, 10)), b('soleil', R(38, 74, 24, 6, 2))],
    motifs: [
      [b('soleil', C(50, 50, 25)), f('tomate', 'M28 42Q50 50 74 42L75 50Q50 58 26 50Z'), l('M27 40Q0 60 10 68Q30 74 60 58Q96 38 90 30Q84 26 72 38', 4)],
      [b('papier', 'M62 12Q30 14 28 50Q30 86 62 88Q14 100 10 50Q14 0 62 12Z'), f('ciel', C(24, 40, 4)), f('ciel', C(20, 58, 3)), b('soleil', 'M74 34L78 46L90 50L78 54L74 66L70 54L58 50L70 46Z')],
    ],
  },
  detectives: {
    tresor: [b('ciel', E(50, 84, 42, 8)), b('soleil', 'M18 52H82V82H18Z'), f('papier', 'M18 60H82V66H18Z'), b('rose', 'M16 40H84V52Q78 62 72 54Q66 64 60 54Q54 64 48 54Q42 64 36 54Q30 64 24 54Q18 60 16 52Z'), l('M18 54V82H82V54'), l('M36 40V24M50 40V20M64 40V24', 5), b('tomate', 'M36 10Q42 18 36 23Q30 18 36 10ZM50 6Q56 14 50 19Q44 14 50 6ZM64 10Q70 18 64 23Q58 18 64 10Z')],
    motifs: [
      [l('M62 62L88 88', 9), b('ciel', C(42, 42, 28), 5), l('M28 40Q30 28 42 27')],
      [b('encre', E(50, 62, 20, 17)), b('encre', E(24, 42, 8, 11)), b('encre', E(42, 26, 8, 12)), b('encre', E(62, 27, 8, 12)), b('encre', E(78, 44, 8, 11))],
    ],
  },
  chevaliers: {
    tresor: [b('soleil', 'M12 28L32 50L50 16L68 50L88 28L82 78H18Z'), b('tomate', C(12, 26, 6)), b('tomate', C(50, 14, 6)), b('tomate', C(88, 26, 6)), b('menthe', 'M50 46L58 56L50 67L42 56Z'), b('soleil', R(16, 74, 68, 13, 4)), f('encre', C(30, 80, 2.4)), f('encre', C(50, 80, 2.4)), f('encre', C(70, 80, 2.4))],
    motifs: [
      [b('tomate', 'M16 14H84V48Q82 76 50 92Q18 76 16 48Z'), f('soleil', 'M44 14H56V89Q50 92 44 89ZM16 38H84V50H16Z'), l('M16 14H84V48Q82 76 50 92Q18 76 16 48Z')],
      [b('ciel', 'M46 8L54 8L57 58H43Z', 2.6), b('soleil', R(28, 58, 44, 8, 4)), b('tomate', R(45, 66, 10, 20, 2)), b('soleil', C(50, 90, 6))],
    ],
  },
  paques: {
    tresor: [l('M16 54Q18 6 50 6Q82 6 84 54', 5), b('tomate', 'M34 26Q46 34 46 54H20Q20 34 34 26Z'), b('menthe', 'M52 20Q66 32 66 54H38Q38 32 52 20Z'), b('ciel', 'M70 28Q82 36 80 54H58Q58 36 70 28Z'), l('M39 42L45 38L52 43L59 38L65 42'), b('soleil', 'M8 52H92L82 90H18Z'), l('M12 64H88M16 77H84M32 54L36 90M50 54V90M68 54L64 90')],
    motifs: [
      [b('ciel', 'M50 10Q76 34 76 60Q76 88 50 88Q24 88 24 60Q24 34 50 10Z'), f('tomate', 'M25 50L34 42L42 50L50 42L58 50L66 42L75 50L75 58L66 50L58 58L50 50L42 58L34 50L25 58Z'), f('soleil', C(38, 72, 4)), f('soleil', C(50, 74, 4)), f('soleil', C(62, 72, 4)), l('M50 10Q76 34 76 60Q76 88 50 88Q24 88 24 60Q24 34 50 10Z')],
      [l('M50 60V94'), b('menthe', 'M50 88Q32 86 28 72Q46 72 50 88Z'), b('tomate', 'M28 24L40 38L50 18L60 38L72 24Q80 62 50 64Q20 62 28 24Z')],
    ],
  },
  halloween: {
    tresor: [b('menthe', C(34, 26, 7)), b('menthe', C(56, 18, 9)), b('menthe', C(70, 32, 5)), b('tomate', 'M36 40L24 26L44 32Z'), b('soleil', C(54, 36, 10)), b('encre', 'M14 46H86Q94 86 50 88Q6 86 14 46Z'), b('encre', R(8, 38, 84, 10, 5)), f('menthe', 'M18 44Q34 38 50 44Q66 38 82 44Q82 50 76 52Q72 62 68 52Q50 50 40 53Q36 64 32 53Q20 52 18 44Z'), l('M26 84L20 94M74 84L80 94', 5)],
    motifs: [
      [l('M50 26Q48 14 58 8', 6), b('tomate', E(28, 56, 20, 28)), b('tomate', E(72, 56, 20, 28)), b('tomate', E(50, 56, 22, 31)), f('encre', 'M32 50L42 40L46 54ZM68 50L58 40L54 54ZM28 62Q50 72 72 62Q66 80 50 80Q34 80 28 62Z'), f('tomate', 'M42 66H49V72H42ZM54 72H60V79H54Z')],
      [b('papier', 'M20 90V46Q20 12 50 12Q80 12 80 46V90L70 80L60 90L50 80L40 90L30 80Z'), f('encre', E(40, 42, 5, 7)), f('encre', E(60, 42, 5, 7)), f('encre', E(50, 60, 5, 6)), f('rose', C(31, 54, 4)), f('rose', C(69, 54, 4))],
    ],
  },
  noel: {
    tresor: [b('tomate', R(16, 42, 68, 46, 3)), b('tomate', R(10, 30, 80, 16, 3)), f('soleil', 'M43 30H57V88H43Z'), l('M43 46V88M57 46V88M43 30V46M57 30V46'), b('soleil', 'M50 30Q24 30 26 14Q32 4 50 30ZM50 30Q76 30 74 14Q68 4 50 30Z'), b('soleil', C(50, 28, 5))],
    motifs: [
      [b('soleil', R(44, 78, 12, 14, 1)), b('menthe', 'M50 34L82 80H18Z'), b('menthe', 'M50 14L74 52H26Z'), f('tomate', C(42, 44, 3.6)), f('soleil', C(56, 38, 3.6)), f('tomate', C(58, 66, 4)), f('soleil', C(38, 70, 4)), b('soleil', 'M50 4L53 11L60 12L55 17L56 24L50 20L44 24L45 17L40 12L47 11Z', 2)],
      [l('M50 10V90M15 30L85 70M15 70L85 30M38 16L50 26L62 16M38 84L50 74L62 84M14 44L27 37L26 22M86 56L73 63L74 78M14 56L27 63L26 78M86 44L73 37L74 22', 4)],
    ],
  },
};
