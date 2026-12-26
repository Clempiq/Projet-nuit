import { useCallback, useMemo, useState } from 'react';
import { UNIVERS } from '../contenu/univers';
import type { UniversId } from '../contenu/types';
import { creerAlea } from '../moteur/alea';
import { creerGrille, type Sens } from '../moteur/grille';
import { lettres } from '../moteur/texte';
import { Champ, Choix, ChoixUnivers, Etabli, graineNeuve } from './Reglages';

const depart = UNIVERS[0];
export default function OutilMots() {
  const [titre, setTitre] = useState('Les pirates');
  const [texte, setTexte] = useState(depart.mots.slice(0, 12).join('\n'));
  const [sens, setSens] = useState<Sens>('moyen');
  const [univers, setUnivers] = useState<UniversId>('pirates');
  const [graine, setGraine] = useState(1);
  const { mots, trop } = useMemo(() => {
    const tous = [...new Set(texte.split(/[\n,;]+/).map(lettres).filter((m) => m.length >= 2))];
    const bons = tous.filter((m) => m.length <= 18).slice(0, 30);
    return { mots: bons, trop: tous.length - bons.length };
  }, [texte]);
  const g = useMemo(() => creerGrille(creerAlea(graine), mots, sens), [mots, sens, graine]);
  const fabriquer = useCallback(async () => (await import('../pdf/fabriquer-outils')).motsMeles({ titre: titre.trim() || 'Mots mêlés', g: g!, solution: true, univers }), [titre, g, univers]);
  const prendre = (id: UniversId) => { const u = UNIVERS.find((x) => x.id === id)!; setUnivers(id); setTexte(u.mots.slice(0, 12).join('\n')); setTitre(u.nom); };
  return (
    <Etabli fabriquer={g ? fabriquer : null} nom="mots-meles" message="Écrivez au moins un mot de deux lettres.">
      <Champ id="mm-titre" nom="Titre" valeur={titre} onChange={setTitre} />
      <div className="champ"><label htmlFor="mm-mots">Vos mots, un par ligne</label>
        <textarea id="mm-mots" value={texte} maxLength={800} onChange={(e) => setTexte(e.target.value)} aria-describedby="mm-aide" />
        <span id="mm-aide" className="doux petit" role="status">{mots.length} {mots.length > 1 ? 'mots' : 'mot'} dans la grille. Les accents et les espaces sont retirés.{trop > 0 ? ` ${trop} de côté : 30 mots de 18 lettres au plus.` : ''}</span></div>
      <Choix titre="Difficulté" valeur={sens} onChange={setSens} options={[['facile', 'Facile : → ↓'], ['moyen', 'Moyen : diagonales'], ['difficile', 'Difficile : tous les sens']]} />
      <ChoixUnivers titre="Ou partez d’un thème" valeur={univers} onChange={prendre} />
      <div><button type="button" className="bouton clair court" onClick={() => setGraine(graineNeuve())}>Mélanger la grille</button></div>
    </Etabli>
  );
}
