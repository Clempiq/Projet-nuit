import { useState } from 'react';
import { parId } from '../contenu/cachettes';
import type { Niveau } from '../contenu/types';
import { DessinSvg } from '../dessins/Dessin';
import { OBJETS } from '../dessins/objets';
import { typo } from '../moteur/texte';
import './maison.css';

const PIECES = [
  { id: 'chambre', nom: 'Chambre', objets: ['armoire', 'lit', 'doudou'] },
  { id: 'bain', nom: 'Salle de bain', objets: ['baignoire', 'serviette'] },
  { id: 'cuisine', nom: 'Cuisine', objets: ['frigo', 'table', 'poubelle'] },
  { id: 'salon', nom: 'Salon', objets: ['canape', 'lampe'] },
  { id: 'entree', nom: 'Entrée', objets: ['manteau', 'parapluie'] },
];
const DEHORS = ['arbre', 'balancoire', 'lettres'];
export const AGES: { id: Niveau; nom: string }[] = [
  { id: 'petits', nom: '4-6 ans' }, { id: 'moyens', nom: '7-9 ans' }, { id: 'grands', nom: '10-12 ans' },
];

export default function Maison() {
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
      <div className="maison" role="group" aria-label="Touchez un objet pour lire son énigme">
        <svg className="toit" viewBox="0 0 600 110" preserveAspectRatio="none" aria-hidden="true">
          <path d="M306 10L598 110H18Z" fill="var(--tomate)" />
          <path d="M300 5L592 108H8Z" fill="none" stroke="var(--encre)" strokeWidth="3" vectorEffect="non-scaling-stroke" strokeLinejoin="round" />
        </svg>
        <div className="etages">
          {PIECES.map((p) => (
            <div key={p.id} className={`piece ${p.id}`}><span className="nom">{p.nom}</span><div className="rangee">{p.objets.map(objet)}</div></div>
          ))}
        </div>
        <div className="jardin">{DEHORS.map(objet)}</div>
      </div>
      <div className="enigme">
        <div className="ages" role="group" aria-label="Âge des enfants">
          {AGES.map((a) => <button key={a.id} type="button" aria-pressed={a.id === age} onClick={() => setAge(a.id)}>{a.nom}</button>)}
        </div>
        <div aria-live="polite">
          <p className="vers">{c.enigmes[age].map((l, i) => <span key={i}>{typo(l)}</span>)}</p>
          <p className="reponse">
            {vue ? <span>Réponse : <strong>{c.nom}</strong></span> : <button type="button" className="lien" onClick={() => setVue(true)}>Voir la réponse</button>}
          </p>
        </div>
      </div>
    </div>
  );
}
