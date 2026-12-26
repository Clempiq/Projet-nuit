import { useCallback, useState } from 'react';
import { creerAlea } from '../moteur/alea';
import { creerIle } from '../moteur/ile';
import { Champ, Choix, Etabli, graineNeuve } from './Reglages';

export default function OutilCarte() {
  const [nom, setNom] = useState('L’île au trésor');
  const [style, setStyle] = useState<'pleine' | 'vierge'>('pleine');
  const [graine, setGraine] = useState(1);
  const fabriquer = useCallback(async () => (await import('../pdf/fabriquer-outils')).carte({ ile: creerIle(creerAlea(graine)), nom: nom.trim() || 'L’île au trésor', vierge: style === 'vierge' }), [nom, style, graine]);
  return (
    <Etabli fabriquer={fabriquer} nom="carte-au-tresor" paysage>
      <Champ id="c-n" nom="Nom de l’île" valeur={nom} onChange={setNom} exemple="L’île de Léa" />
      <Choix titre="Quelle carte ?" valeur={style} onChange={setStyle} options={[['pleine', 'Avec le chemin et la croix'], ['vierge', 'Vierge, à dessiner']]} />
      <div><button type="button" className="bouton" onClick={() => setGraine(graineNeuve())}>Découvrir une autre île</button></div>
      <p className="doux petit" style={{ margin: 0 }}>Chaque île est dessinée au hasard : la vôtre n’existe nulle part ailleurs.</p>
    </Etabli>
  );
}
