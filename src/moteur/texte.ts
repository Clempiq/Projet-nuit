/** « Sous l’évier » devient « SOUS L EVIER » : capitales A-Z et espaces simples. */
export const capitales = (s: string) =>
  s.replace(/œ/gi, 'oe').replace(/æ/gi, 'ae').normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .toUpperCase().replace(/[^A-Z]+/g, ' ').trim();

export const lettres = (s: string) => capitales(s).replace(/ /g, '');

export const typoDe = (l: 'fr' | 'en') => (l === 'en' ? (s: string) => s.replace(/'/g, '’') : typo);

/** Espaces insécables français devant ! ? : ; » et après « */
export const typo = (s: string) =>
  s.replace(/'/g, '’').replace(/ ([!?:;»])/g, '\u00a0$1').replace(/« /g, '«\u00a0');
