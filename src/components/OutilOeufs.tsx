import { useCallback, useMemo, useState } from 'react';
import { Champ, Choix, Etabli } from './Reglages';

export default function OutilOeufs() {
  const [noms, setNoms] = useState('Léa, Tom, Inès');
  const [n, setN] = useState<'4' | '6' | '8' | '10'>('6');
  const enfants = useMemo(() => noms.split(/[,;\n]+/).map((x) => x.trim().slice(0, 18)).filter((x, i, t) => x && t.findIndex((y) => y.toLowerCase() === x.toLowerCase()) === i).slice(0, 12), [noms]);
  const fabriquer = useCallback(async () => (await import('../pdf/fabriquer-outils')).oeufs({ enfants, parEnfant: +n }), [enfants, n]);
  return (
    <Etabli fabriquer={enfants.length ? fabriquer : null} nom="chasse-aux-oeufs" message="Écrivez au moins un prénom.">
      <Champ id="o-n" nom="Prénoms des enfants" valeur={noms} onChange={setNoms} max={260} aide="Séparés par des virgules, douze au plus. Chacun reçoit un œuf différent." />
      <Choix titre="Œufs par enfant" valeur={n} onChange={setN} options={[['4', '4'], ['6', '6'], ['8', '8'], ['10', '10']]} />
      <div className="info" style={{ margin: 0 }}><p><strong>{enfants.length * +n} œufs à cacher.</strong> Le PDF contient une carte par enfant, les œufs en papier à découper et quatre panneaux.</p></div>
    </Etabli>
  );
}
