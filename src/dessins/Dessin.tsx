import { DECALAGE, ENCRES, TRAIT, type Dessin } from './outils';

export function DessinSvg({ dessin, ombre = false, taille, className, titre, cadre = '0 0 100 100' }: {
  dessin: Dessin; ombre?: boolean; taille?: number; className?: string; titre?: string; cadre?: string;
}) {
  return (
    <svg viewBox={cadre} width={taille} height={taille} className={className} role={titre ? 'img' : undefined}
      aria-label={titre} aria-hidden={titre ? undefined : true}>
      {ombre
        ? dessin.map((s, i) => <path key={i} d={s.d} fill={s.m === 'l' && !s.d.includes('Z') ? 'none' : ENCRES.encre} stroke={ENCRES.encre} strokeWidth={s.e ?? TRAIT} strokeLinecap="round" strokeLinejoin="round" />)
        : dessin.map((s, i) => (
          <g key={i}>
            {s.m === 'b' && <path d={s.d} fill={ENCRES.papier} />}
            {s.m !== 'l' && <path d={s.d} fill={ENCRES[s.c!]} transform={s.m === 'b' ? `translate(${DECALAGE} ${DECALAGE})` : undefined} />}
            {s.m !== 'f' && <path d={s.d} fill="none" stroke={ENCRES.encre} strokeWidth={s.e ?? TRAIT} strokeLinecap="round" strokeLinejoin="round" />}
          </g>
        ))}
    </svg>
  );
}
