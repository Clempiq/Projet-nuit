import { DECALAGE, ENCRES, TRAIT, type Dessin } from './outils';

export function DessinSvg({ dessin, ombre = false, taille, className, titre }: {
  dessin: Dessin; ombre?: boolean; taille?: number; className?: string; titre?: string;
}) {
  return (
    <svg viewBox="0 0 100 100" width={taille} height={taille} className={className} role={titre ? 'img' : undefined}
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
