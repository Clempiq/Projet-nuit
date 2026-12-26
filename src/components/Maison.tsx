import { useState } from 'react';
import { NOMS_PIECES, parIdDe } from '../contenu/cachettes';
import type { Langue, Niveau } from '../contenu/types';
import { DessinSvg } from '../dessins/Dessin';
import { OBJETS } from '../dessins/objets';
import { typoDe } from '../moteur/texte';
import './maison.css';

const PIECES = [
  { id: 'chambre', objets: ['armoire', 'lit', 'doudou'] },
  { id: 'bain', objets: ['baignoire', 'serviette'] },
  { id: 'cuisine', objets: ['frigo', 'table', 'poubelle'] },
  { id: 'salon', objets: ['canape', 'lampe'] },
  { id: 'entree', objets: ['manteau', 'parapluie'] },
];
const DEHORS = ['arbre', 'balancoire', 'lettres'];
const AGES: [Niveau, string][] = [['petits', '4-6'], ['moyens', '7-9'], ['grands', '10-12']];
const MOTS = {
  fr: { touche: 'Touchez un objet pour lire son énigme', age: 'Âge des enfants', nomAge: (a: string) => `${a} ans`, reponse: 'Réponse : ', voir: 'Voir la réponse' },
  en: { touche: 'Tap an object to read its riddle', age: 'Children’s age', nomAge: (a: string) => `Ages ${a}`, reponse: 'Answer: ', voir: 'Show the answer' },
};

export default function Maison({ langue = 'fr' }: { langue?: Langue }) {
  const T = MOTS[langue], parId = parIdDe(langue), typo = typoDe(langue), noms = NOMS_PIECES[langue] as Record<string, string>;
  const [id, setId] = useState('frigo');
  const [age, setAge] = useState<Niveau>('moyens');
  const [vue, setVue] = useState(false);
  const c = parId.get(id)!;
  const objet = (o: string) => (
    <button key={o} type="button" className="objet" aria-pressed={o === id} onClick={() => { setId(o); setVue(false); }}>
      <DessinSvg dessin={OBJETS[o]} /><span className="invisible">{parId.get(o)!.nom}</span>
    </button>
  );
  return (
    <div className="demo">
      <div className="maison" role="group" aria-label={T.touche}>
        <svg className="toit" viewBox="0 0 600 110" preserveAspectRatio="none" aria-hidden="true">
          <path d="M306 10L598 110H18Z" fill="var(--tomate)" />
          <path d="M300 5L592 108H8Z" fill="none" stroke="var(--encre)" strokeWidth="3" vectorEffect="non-scaling-stroke" strokeLinejoin="round" />
        </svg>
        <div className="etages">
          {PIECES.map((p) => (
            <div key={p.id} className={`piece ${p.id}`}><span className="nom">{noms[p.id]}</span><div className="rangee">{p.objets.map(objet)}</div></div>
          ))}
        </div>
        <div className="jardin">{DEHORS.map(objet)}</div>
      </div>
      <div className="enigme">
        <div className="ages" role="group" aria-label={T.age}>
          {AGES.map(([a, n]) => <button key={a} type="button" aria-pressed={a === age} onClick={() => setAge(a)}>{T.nomAge(n)}</button>)}
        </div>
        <div aria-live="polite">
          <p className="vers">{c.enigmes[age].map((l, i) => <span key={i}>{typo(l)}</span>)}</p>
          <p className="reponse">
            {vue ? <span>{typo(T.reponse)}<strong>{c.nom}</strong></span> : <button type="button" className="lien" onClick={() => setVue(true)}>{T.voir}</button>}
          </p>
        </div>
      </div>
    </div>
  );
}
