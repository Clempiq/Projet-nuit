import { useCallback, useState } from 'react';
import type { UniversId } from '../contenu/types';
import type { TailleLaby } from '../pdf/outils';
import { Choix, ChoixUnivers, Etabli, graineNeuve } from './Reglages';

export default function OutilLaby() {
  const [niveau, setNiveau] = useState<TailleLaby>('moyen');
  const [nombre, setNombre] = useState<'1' | '3' | '6' | '10'>('3');
  const [univers, setUnivers] = useState<UniversId>('dinosaures');
  const [graine, setGraine] = useState(7);
  const fabriquer = useCallback(async () => (await import('../pdf/fabriquer-outils')).labyrinthes({ niveau, nombre: +nombre, univers, graine }), [niveau, nombre, univers, graine]);
  return (
    <Etabli fabriquer={fabriquer} nom={`labyrinthes-${niveau}`}>
      <Choix titre="Difficulté" valeur={niveau} onChange={setNiveau} options={[['facile', '4-6 ans'], ['moyen', '7-9 ans'], ['difficile', '10 ans et plus'], ['expert', 'Expert']]} />
      <Choix titre="Combien de labyrinthes ?" valeur={nombre} onChange={setNombre} options={[['1', '1'], ['3', '3'], ['6', '6'], ['10', '10']]} />
      <ChoixUnivers valeur={univers} onChange={setUnivers} />
      <div><button type="button" className="bouton clair court" onClick={() => setGraine(graineNeuve())}>D’autres labyrinthes</button></div>
    </Etabli>
  );
}
