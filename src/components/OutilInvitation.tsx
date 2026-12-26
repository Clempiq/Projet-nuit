import { useCallback, useEffect, useState } from 'react';
import type { UniversId } from '../contenu/types';
import { universParId } from '../contenu/univers';
import { Champ, Choix, ChoixUnivers, Etabli } from './Reglages';

const IDEES = {
  chasse: 'Une chasse au trésor nous attend. Prépare-toi !',
  gouter: 'Au programme : des jeux, des copains et un énorme goûter.',
  deguise: 'Viens avec ton plus beau déguisement !',
  rien: '',
} as const;
export default function OutilInvitation() {
  const [univers, setUnivers] = useState<UniversId>('pirates');
  const [f, setF] = useState({ prenom: '', age: '', date: '', heure: '', lieu: '', reponse: '' });
  const [invites, setInvites] = useState('');
  const [idee, setIdee] = useState<keyof typeof IDEES>('chasse');
  const maj = (k: keyof typeof f) => (v: string) => setF((x) => ({ ...x, [k]: v }));
  useEffect(() => { const t = new URLSearchParams(location.search).get('theme'); if (t && universParId.has(t as UniversId)) setUnivers(t as UniversId); }, []);
  const fabriquer = useCallback(async () => (await import('../pdf/fabriquer-outils')).invitations({ i: {
    ...f, univers, texte: IDEES[idee], invites: [...new Set(invites.split(/[,;\n]+/).map((x) => x.trim().slice(0, 24)).filter(Boolean))].slice(0, 24) } }), [f, univers, invites, idee]);
  return (
    <Etabli fabriquer={fabriquer} nom="invitations-anniversaire">
      <ChoixUnivers titre="Thème" valeur={univers} onChange={setUnivers} />
      <div className="deux-champs">
        <Champ id="i-p" nom="Prénom" valeur={f.prenom} onChange={maj('prenom')} exemple="Marius" max={18} />
        <Champ id="i-a" nom="Âge fêté" valeur={f.age} onChange={maj('age')} exemple="7" max={2} />
        <Champ id="i-d" nom="Date" valeur={f.date} onChange={maj('date')} exemple="Samedi 16 janvier" />
        <Champ id="i-h" nom="Horaires" valeur={f.heure} onChange={maj('heure')} exemple="De 14 h 30 à 17 h" />
        <Champ id="i-l" nom="Adresse" valeur={f.lieu} onChange={maj('lieu')} exemple="12 rue des Lilas" max={80} />
        <Champ id="i-r" nom="Réponse" valeur={f.reponse} onChange={maj('reponse')} exemple="Par SMS avant le 10" />
      </div>
      <Choix titre="Un petit mot" valeur={idee} onChange={setIdee} options={[['chasse', 'Chasse au trésor'], ['gouter', 'Jeux et goûter'], ['deguise', 'Déguisement'], ['rien', 'Aucun']]} />
      <Champ id="i-i" nom="Prénoms des invités (facultatif)" valeur={invites} onChange={setInvites} exemple="Ana, Tom, Inès" max={400} aide="Une carte par prénom, quatre par feuille. Ce que vous laissez vide devient une ligne à remplir à la main." />
    </Etabli>
  );
}
