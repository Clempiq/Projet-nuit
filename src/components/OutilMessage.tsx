import { useCallback, useState } from 'react';
import type { UniversId } from '../contenu/types';
import { creerAlea } from '../moteur/alea';
import { creerCesar, creerMorse, creerSymboles, type Enigme } from '../moteur/casse-tetes';
import { lettres } from '../moteur/texte';
import { Champ, Choix, ChoixUnivers, Etabli, graineNeuve } from './Reglages';

type Code = 'symboles' | 'cesar' | 'morse' | 'miroir';
export default function OutilMessage() {
  const [message, setMessage] = useState('Le trésor est sous l’escalier');
  const [code, setCode] = useState<Code>('symboles');
  const [univers, setUnivers] = useState<UniversId>('detectives');
  const [graine, setGraine] = useState(3);
  const max = code === 'morse' ? 34 : 56;
  const texte = message.trim().slice(0, max);
  const vide = lettres(texte).length < 2, chiffres = /\d/.test(texte) && code !== 'miroir';
  const fabriquer = useCallback(async () => {
    const r = creerAlea(graine);
    const e: Enigme = code === 'symboles' ? creerSymboles(r, texte) : code === 'cesar' ? creerCesar(r, texte) : code === 'morse' ? creerMorse(texte) : { type: 'miroir', texte: texte.toUpperCase() };
    return (await import('../pdf/fabriquer-outils')).messageCode({ e, clair: texte, univers });
  }, [texte, code, univers, graine]);
  return (
    <Etabli fabriquer={vide ? null : fabriquer} nom="message-code" message="Écrivez votre message pour le voir codé.">
      <Champ id="mc-m" nom="Votre message" valeur={message} onChange={setMessage} max={max} aide={chiffres ? 'Les chiffres disparaissent dans ce code : écrivez-les en lettres.' : `${max} caractères au plus. Les accents sont retirés par le code.`} />
      <Choix titre="Type de code" valeur={code} onChange={setCode} options={[['symboles', 'Alphabet secret'], ['cesar', 'Code de César'], ['morse', 'Morse'], ['miroir', 'Écriture miroir']]} />
      <ChoixUnivers valeur={univers} onChange={setUnivers} />
      {(code === 'symboles' || code === 'cesar') && <div><button type="button" className="bouton clair court" onClick={() => setGraine(graineNeuve())}>Changer la clé</button></div>}
    </Etabli>
  );
}
