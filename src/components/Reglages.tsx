import type { ReactNode } from 'react';
import { UNIVERS } from '../contenu/univers';
import type { UniversId } from '../contenu/types';
import { DessinSvg } from '../dessins/Dessin';
import { portrait } from '../dessins/mascotte';
import Lecteur from './Lecteur';
import './maison.css';
import './createur.css';
import './outils.css';

export const graineNeuve = () => 1 + Math.floor(Math.random() * 1e6);

export function Etabli({ children, fabriquer, nom, paysage, message }: { children: ReactNode; fabriquer: (() => Promise<Blob>) | null; nom: string; paysage?: boolean; message?: string }) {
  return (
    <div className="outil">
      <div className="reglages">{children}</div>
      <div className="cote">
        {fabriquer ? <Lecteur fabriquer={fabriquer} nom={nom} paysage={paysage} />
          : <div className="lecteur"><div className="feuille" style={{ padding: '1.5rem', textAlign: 'center', aspectRatio: paysage ? '297 / 210' : undefined }}><p style={{ margin: 0 }}>{message}</p></div></div>}
      </div>
    </div>
  );
}
export function Choix<T extends string>({ titre, valeur, options, onChange }: { titre: string; valeur: T; options: readonly (readonly [T, string])[]; onChange: (v: T) => void }) {
  return (
    <fieldset><legend>{titre}</legend>
      <div className="puces">{options.map(([v, n]) => <button key={v} type="button" aria-pressed={v === valeur} onClick={() => onChange(v)}>{n}</button>)}</div>
    </fieldset>
  );
}
export function ChoixUnivers({ valeur, onChange, titre = 'Décor' }: { valeur: UniversId; onChange: (v: UniversId) => void; titre?: string }) {
  return (
    <fieldset><legend>{titre}</legend>
      <div className="trombines">{UNIVERS.map((u) => (
        <button key={u.id} type="button" aria-pressed={u.id === valeur} onClick={() => onChange(u.id)}><DessinSvg dessin={portrait(u.id)} cadre="0 -26 100 106" />{u.nom}</button>
      ))}</div>
    </fieldset>
  );
}
export function Champ({ id, nom, valeur, onChange, exemple, max = 40, aide }: { id: string; nom: string; valeur: string; onChange: (v: string) => void; exemple?: string; max?: number; aide?: string }) {
  return (
    <div className="champ"><label htmlFor={id}>{nom}</label>
      <input id={id} value={valeur} maxLength={max} placeholder={exemple} autoComplete="off" aria-describedby={aide ? `${id}-a` : undefined} onChange={(e) => onChange(e.target.value)} />
      {aide && <span id={`${id}-a`} className="doux petit">{aide}</span>}
    </div>
  );
}
