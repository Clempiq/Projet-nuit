import { useCallback, useEffect, useMemo, useRef, useState, type FormEvent, type RefObject } from 'react';
import { PAIEMENT_ACTIF, SITE } from '../config';
import { cachettesDe, NOMS_PIECES, PIECES } from '../contenu/cachettes';
import { universDe } from '../contenu/univers';
import type { Langue, Piece } from '../contenu/types';
import { DessinSvg } from '../dessins/Dessin';
import { CADRE_MASCOTTE, mascotte } from '../dessins/mascotte';
import { OBJETS } from '../dessins/objets';
import {
  assainir, cachetteDe, creerChasse, depuisLien, LIMITES, reglagesParDefaut, suggerer, versLien, type Carte, type Photo, type Reglages,
} from '../moteur/chasse';
import { capitales, lettres, typoDe } from '../moteur/texte';
import { TEXTES } from '../textes';
import { lireAcces } from './acces';
import Lecteur from './Lecteur';
import './maison.css';
import './createur.css';

const CLE = 'farfouillo.chasse';
const IDEES_TRESOR = ['jouets', 'machine', 'armoire', 'lit', 'baignoire', 'valise', 'frigo', 'canape', 'lavevaisselle', 'cartable', 'cabane', 'voiture', 'casserole', 'linge'];

/** Réduit la photo sur l'appareil avant de l'utiliser */
async function lirePhoto(f: File): Promise<Photo> {
  const img = await createImageBitmap(f, { imageOrientation: 'from-image' });
  const k = Math.min(1, 900 / Math.max(img.width, img.height));
  const c = document.createElement('canvas');
  c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
  c.getContext('2d')!.drawImage(img, 0, 0, c.width, c.height);
  img.close();
  return { image: c.toDataURL('image/jpeg', 0.78), ratio: c.width / c.height };
}
const graineNeuve = () => 1 + Math.floor(Math.random() * 1e8);
const sansArticle = (n: string) => { const x = n.replace(/^(l’|le |la |les |un |une |ton |the |a |your )/, ''); return x.charAt(0).toUpperCase() + x.slice(1); };

type Textes = (typeof TEXTES)['fr']['ui'];
type Props = { r: Reglages; maj: (p: Partial<Reglages>) => void; titre: RefObject<HTMLHeadingElement | null>; acces: boolean };

export default function Createur({ langue = 'fr' }: { langue?: Langue }) {
  const T = TEXTES[langue].ui;
  const [r, setR] = useState<Reglages>(() => reglagesParDefaut(langue));
  const [etape, setEtape] = useState(0);
  const [pret, setPret] = useState(false);
  const [acces, setAcces] = useState(false);
  const [erreur, setErreur] = useState('');
  const titre = useRef<HTMLHeadingElement>(null);
  const maj = useCallback((p: Partial<Reglages>) => { setErreur(''); setR((x) => ({ ...x, ...p })); }, []);

  // Point de départ : lien partagé, sinon dernière chasse de ce navigateur, puis ?theme= et ?age=
  useEffect(() => {
    const lien = depuisLien(location.hash.slice(1));
    let base = lien;
    if (!base) try { base = assainir(JSON.parse(localStorage.getItem(CLE) ?? 'null')); } catch { /* stockage indisponible */ }
    const q = new URLSearchParams(location.search);
    const voulu = assainir({
      ...(base ?? { ...reglagesParDefaut(), graine: graineNeuve() }), langue,
      ...(q.has('theme') ? { univers: q.get('theme') } : {}), ...(q.has('age') ? { niveau: q.get('age') } : {}),
    })!;
    const ouvert = !PAIEMENT_ACTIF || lireAcces();
    const max = LIMITES[ouvert ? 'grande' : 'petite'].max - 1;
    setAcces(ouvert);
    setR(ouvert ? { ...voulu, formule: 'grande' }
      : { ...voulu, formule: 'petite', equipes: 1, cachettes: voulu.cachettes.filter((id) => !id.startsWith('perso-')).slice(0, max) });
    if (lien?.tresor && lien.cachettes.length >= 2) setEtape(3);
    if (location.hash || location.search) history.replaceState(null, '', location.pathname);
    setPret(true);
  }, []);
  useEffect(() => {
    if (!pret) return;
    try { localStorage.setItem(CLE, JSON.stringify(r)); } catch { /* la page reste utilisable sans */ }
  }, [r, pret]);

  // Le trésor est la dernière étape : n cachettes + 1
  const max = LIMITES[r.formule].max - 1, min = LIMITES[r.formule].min - 1;

  const aller = (n: number) => {
    let but = n, message = '';
    if (n > 1 && r.cachettes.length < min) { but = 1; message = T.manqueCachettes(min); }
    else if (n > 2 && !cachetteDe(r, r.tresor)) { but = 2; message = T.manqueTresor; }
    setEtape(but); setErreur(message);
    if (but !== etape) requestAnimationFrame(() => { scrollTo({ top: 0, behavior: 'instant' }); titre.current?.focus({ preventScroll: true }); });
  };

  if (!pret) return <div className="cadre createur"><p>{T.attente}</p></div>;
  const props: Props = { r, maj, titre, acces };
  return (
    <div className="cadre createur">
      <ol className="etapes">
        {T.etapes.map((n, i) => (
          <li key={n}><button type="button" data-fait={i < etape ? 1 : 0} aria-current={i === etape ? 'step' : undefined} onClick={() => aller(i)}>{n}</button></li>
        ))}
      </ol>
      {etape === 0 && <Aventure {...props} />}
      {etape === 1 && <Cachettes {...props} max={max} min={min} />}
      {etape === 2 && <Tresor {...props} />}
      {etape === 3 && <Imprimer {...props} />}
      {erreur && <p className="alerte" role="alert">{erreur}</p>}
      <div className="actions">
        {etape > 0 && <button type="button" className="bouton clair" onClick={() => aller(etape - 1)}>{T.retour}</button>}
        {etape < 3 && <button type="button" className="bouton" onClick={() => aller(etape + 1)}>{T.suite[etape]}</button>}
      </div>
    </div>
  );
}

function Aventure({ r, maj, titre }: Props) {
  const T = TEXTES[r.langue].ui;
  return (
    <>
      <h1 ref={titre} tabIndex={-1}>{T.qui}</h1>
      <div className="champ" style={{ marginTop: '1.2rem' }}>
        <label htmlFor="prenom">{T.prenom}</label>
        <input id="prenom" value={r.prenom} maxLength={24} autoComplete="off" aria-describedby="prenom-aide" onChange={(e) => maj({ prenom: e.target.value })} placeholder={T.exemplePrenom} />
        <span id="prenom-aide" className="doux petit">{T.prenomAide}</span>
      </div>
      <h2 id="t-age">{T.age}</h2>
      <div className="choix-ages" role="group" aria-labelledby="t-age">
        {T.ages.map(([id, nom, detail]) => (
          <button key={id} type="button" className="carte-choix" aria-pressed={r.niveau === id} onClick={() => maj({ niveau: id, retouches: {} })}>
            <strong>{nom}</strong><span>{detail}</span>
          </button>
        ))}
      </div>
      <h2 id="t-univers">{T.univers}</h2>
      <div className="choix-univers" role="group" aria-labelledby="t-univers">
        {universDe(r.langue).map((u) => (
          <button key={u.id} type="button" className="carte-choix" aria-pressed={r.univers === u.id} onClick={() => maj({ univers: u.id })}>
            <DessinSvg dessin={mascotte(u.id)} cadre={CADRE_MASCOTTE} /><strong>{u.nom}</strong><span>{u.accroche}</span>
          </button>
        ))}
      </div>
    </>
  );
}

function Tuile({ id, nom, actif, tresor, disabled, onClick }: { id: string; nom: string; actif: boolean; tresor?: boolean; disabled?: boolean; onClick: () => void }) {
  return (
    <button type="button" className={tresor ? 'tuile tresor' : 'tuile'} aria-pressed={actif} disabled={disabled} onClick={onClick}>
      {actif && <span className="coche" aria-hidden="true">✓</span>}
      {OBJETS[id] && <DessinSvg dessin={OBJETS[id]} />}{nom}
    </button>
  );
}

function Cachettes({ r, maj, titre, max, min, acces }: Props & { max: number; min: number }) {
  const T = TEXTES[r.langue].ui;
  const [nom, setNom] = useState('');
  const [ou, setOu] = useState('');
  const n = r.cachettes.length, plein = n >= max;
  const basculer = (id: string) => {
    if (r.cachettes.includes(id)) maj({ cachettes: r.cachettes.filter((x) => x !== id) });
    else if (!plein) maj({ cachettes: [...r.cachettes, id], tresor: r.tresor === id ? '' : r.tresor });
  };
  const auto = () => {
    const pieces = PIECES.map((p) => p.id as string).filter((p) => p !== 'jardin' && p !== 'garage');
    maj(suggerer(graineNeuve(), Math.min(max, r.niveau === 'petits' ? 5 : 7), pieces));
  };
  const ajouter = (e: FormEvent) => {
    e.preventDefault();
    if (lettres(nom).length < 2 || plein) return;
    const id = `perso-${Date.now().toString(36)}`;
    maj({ perso: [...r.perso, { id, nom: nom.trim(), ou: ou.trim() }], cachettes: [...r.cachettes, id] });
    setNom(''); setOu('');
  };
  return (
    <>
      <h1 ref={titre} tabIndex={-1}>{T.ouCacher}</h1>
      <p className="doux">{T.cochez}</p>
      <div className="compteur">
        <p aria-live="polite">{T.compte(n, max)}{' '}
          <span className="doux" style={{ fontWeight: 500 }}>{n < min ? T.auMoins(min) : plein ? T.maximum : ''}</span></p>
        <div>
          <button type="button" className="bouton clair court" onClick={auto}>{T.auto}</button>
          {n > 0 && <button type="button" className="bouton clair court" onClick={() => maj({ cachettes: [] })}>{T.rien}</button>}
        </div>
      </div>
      {PIECES.map((p) => (
        <section key={p.id}>
          <h2>{NOMS_PIECES[r.langue][p.id as Exclude<Piece, 'perso'>]}</h2>
          <div className="grille-objets">
            {cachettesDe(r.langue).filter((c) => c.piece === p.id).map((c) => {
              const actif = r.cachettes.includes(c.id);
              return <Tuile key={c.id} id={c.id} nom={sansArticle(c.nom)} actif={actif} disabled={!actif && plein} onClick={() => basculer(c.id)} />;
            })}
          </div>
        </section>
      ))}
      <section>
        <h2>{T.perso}</h2>
        {!acces && <p className="doux">{T.persoFerme}</p>}
        {acces && (
          <>
            <p className="doux">{T.persoAide}</p>
            <form className="ligne-perso" onSubmit={ajouter}>
              <label>{T.persoNom}<input value={nom} maxLength={40} onChange={(e) => setNom(e.target.value)} placeholder={T.persoEx1} /></label>
              <label>{T.persoOu}<input value={ou} maxLength={60} onChange={(e) => setOu(e.target.value)} placeholder={T.persoEx2} /></label>
              <button className="bouton court" style={{ minHeight: 50 }} disabled={plein || lettres(nom).length < 2}>{T.ajouter}</button>
            </form>
            {r.perso.length > 0 && (
              <ul className="prenoms">
                {r.perso.map((p) => (
                  <li key={p.id}>{p.nom}
                    <button type="button" aria-label={T.retirer(p.nom)} onClick={() => maj({
                      perso: r.perso.filter((x) => x.id !== p.id), cachettes: r.cachettes.filter((x) => x !== p.id), tresor: r.tresor === p.id ? '' : r.tresor })}>×</button>
                  </li>
                ))}
              </ul>
            )}
          </>
        )}
      </section>
    </>
  );
}

function Tresor({ r, maj, titre, acces }: Props) {
  const T = TEXTES[r.langue].ui;
  const [toutes, setToutes] = useState(false);
  const source = toutes ? cachettesDe(r.langue).map((c) => c.id) : [...new Set([...IDEES_TRESOR, ...(r.tresor ? [r.tresor] : [])])];
  const liste = source.filter((id) => !r.cachettes.includes(id) && cachetteDe(r, id));
  return (
    <>
      <h1 ref={titre} tabIndex={-1}>{T.tresorOu}</h1>
      <p className="doux">{T.tresorAide}</p>
      <div className="grille-objets" role="group" aria-label={T.cachetteTresor}>
        {liste.map((id) => <Tuile key={id} id={id} tresor nom={sansArticle(cachetteDe(r, id)!.nom)} actif={r.tresor === id} onClick={() => maj({ tresor: id })} />)}
      </div>
      <button type="button" className="lien" style={{ marginTop: '.6rem' }} onClick={() => setToutes(!toutes)}>{toutes ? T.idees : T.toutes}</button>
      <h2>{T.equipes}</h2>
      <div className="formules" role="group" aria-label={T.equipes}>
        <button type="button" className="carte-choix" aria-pressed={r.equipes === 1} onClick={() => maj({ equipes: 1 })}><strong>{T.ensemble}</strong><span>{T.ensembleAide}</span></button>
        <button type="button" className="carte-choix" aria-pressed={r.equipes === 2} disabled={!acces} onClick={() => maj({ equipes: 2 })}>
          <strong>{T.deuxEquipes}</strong><span>{acces ? T.deuxAide : T.compris}</span>
        </button>
      </div>
    </>
  );
}

function Imprimer({ r, maj, titre, acces }: Props) {
  const T = TEXTES[r.langue].ui, typo = typoDe(r.langue);
  const chasse = useMemo(() => creerChasse(r), [r]);
  const [equipe, setEquipe] = useState(0);
  const [edition, setEdition] = useState<string | null>(null);
  const [diplomes, setDiplomes] = useState(true);
  const [invitations, setInvitations] = useState(false);
  const [copie, setCopie] = useState('');
  const [souci, setSouci] = useState<string | null>(null);
  const p = chasse.parcours[Math.min(equipe, chasse.parcours.length - 1)];
  const u = universDe(r.langue).find((x) => x.id === r.univers)!;
  const prenom = r.prenom.trim();

  const [avecDiplomes, avecInvitations] = [acces && diplomes, acces && invitations];
  const fabriquer = useCallback(async () => (await import('../pdf/fabriquer')).fabriquer(chasse, { diplomes: avecDiplomes, invitations: avecInvitations, site: location.origin }), [chasse, avecDiplomes, avecInvitations]);

  const relancer = (c: Carte) => maj({ retouches: { ...r.retouches, [c.cle]: { tour: (r.retouches[c.cle]?.tour ?? 0) + 1 } } });
  const poserPhoto = async (c: Carte, f: File | undefined) => {
    if (!f) return;
    try { const photo = await lirePhoto(f); setSouci(null); maj({ retouches: { ...r.retouches, [c.cle]: { photo } } }); }
    catch { setSouci(c.cle); }
  };
  const partager = async () => {
    const url = `${location.origin}${location.pathname}#${versLien(r)}`;
    try {
      if (navigator.share && matchMedia('(pointer: coarse)').matches) await navigator.share({ title: T.partageTitre, url });
      else { await navigator.clipboard.writeText(url); setCopie(T.copie + (Object.values(r.retouches).some((x) => x.photo) ? T.copiePhotos : '')); }
    } catch (e) { if ((e as Error).name !== 'AbortError') setCopie(T.copieRatee); }
  };

  return (
    <>
      <h1 ref={titre} tabIndex={-1}>{typo(T.prete(prenom))}</h1>
      <p className="doux">{typo(T.resume(u.titre, p.cartes.length, chasse.duree))}</p>
      <div className="atelier">
        <div>
          <h2 style={{ marginTop: 0 }}>{T.ordre}</h2>
          {chasse.parcours.length > 1 && (
            <div className="onglets" role="group" aria-label={T.equipe}>
              {chasse.parcours.map((q, i) => <button key={q.nom} type="button" aria-pressed={i === p.indice} onClick={() => setEquipe(i)}>{q.nom}</button>)}
            </div>
          )}
          <ol className="pile">
            {p.cartes.map((c) => {
              const e = c.enigme, texte = e.type === 'devinette' || e.type === 'libre' ? e.lignes : null;
              return (
                <li key={c.cle} className="pas">
                  <span className={p.indice ? 'num b' : 'num'}>{c.numero}</span>
                  <div>
                    <p className="trajet"><small>{typo(c.pose ? T.cachee(c.pose.ou) : T.donnee)}</small>{typo(`${T.types[e.type]}${T.deuxPoints}${c.cible.nom}`)}{c.numero === c.total ? T.leTresor : ''}</p>
                    {texte && edition !== c.cle && <p className="texte">{texte.map((l, i) => <span key={i}>{l}</span>)}</p>}
                    {edition === c.cle ? (
                      <Retouche T={T} depart={r.retouches[c.cle]?.texte ?? texte?.join('\n') ?? ''} onAnnuler={() => setEdition(null)}
                        onValider={(t) => { maj({ retouches: { ...r.retouches, [c.cle]: { ...r.retouches[c.cle], texte: t || undefined } } }); setEdition(null); }} />
                    ) : (
                      <div className="outils">
                        <button type="button" className="lien" onClick={() => relancer(c)}>{T.changer}</button>
                        <button type="button" className="lien" onClick={() => setEdition(c.cle)}>{T.ecrire}</button>
                        {acces && <label className="lien photo">{e.type === 'photo' ? T.autrePhoto : T.photo}
                          <input type="file" accept="image/*" className="invisible" onChange={(ev) => { void poserPhoto(c, ev.target.files?.[0]); ev.target.value = ''; }} /></label>}
                        {souci === c.cle && <p className="petit" role="alert" style={{ margin: 0, color: 'var(--tomate-texte)', width: '100%' }}>{T.photoRatee}</p>}
                      </div>
                    )}
                  </div>
                </li>
              );
            })}
          </ol>
          <button type="button" className="bouton clair court" style={{ marginTop: '1rem' }} onClick={() => maj({ graine: graineNeuve(), retouches: {} })}>{T.melanger}</button>

          <h2>{T.dansPdf}</h2>
          <p className="doux">{typo(T.dansPdfAide)}</p>
          <label className="bascule"><input type="checkbox" checked={acces && diplomes} disabled={!acces} onChange={(e) => setDiplomes(e.target.checked)} /><span>{T.diplomes}<span>{T.diplomesAide}</span></span></label>
          <label className="bascule"><input type="checkbox" checked={acces && invitations} disabled={!acces} onChange={(e) => setInvitations(e.target.checked)} /><span>{T.invitations}<span>{T.invitationsAide}</span></span></label>
          <label className="bascule"><input type="checkbox" checked={r.eco} onChange={(e) => maj({ eco: e.target.checked })} /><span>{T.eco}<span>{T.ecoAide}</span></span></label>
          {acces && (diplomes || invitations) && <Invites r={r} maj={maj} />}
          {acces && invitations && (
            <div className="fete">
              {T.fete.map(([k, n, ex]) => (
                <div className="champ" key={k}><label htmlFor={`f-${k}`}>{n}</label>
                  <input id={`f-${k}`} value={r.fete[k]} maxLength={k === 'lieu' ? 120 : 40} placeholder={ex} autoComplete="off" onChange={(e) => maj({ fete: { ...r.fete, [k]: e.target.value } })} /></div>
              ))}
            </div>
          )}
          {!acces && (
            <div className="info">
              <p><strong>{typo(T.vraieFete)}</strong>{T.offre(SITE.prix)}</p>
              <p><a className="bouton court" href={SITE.lienPaiement}>{T.debloquer}</a></p>
            </div>
          )}
        </div>
        <div className="cote">
          <Lecteur fabriquer={fabriquer} langue={r.langue} nom={`${T.fichier}-${capitales(prenom).toLowerCase().replace(/ /g, '-') || T.surprise}`} />
          <button type="button" className="lien" style={{ marginTop: '.5rem' }} onClick={partager}>{T.partager}</button>
          <p className="petit doux" role="status" style={{ margin: 0 }}>{copie}</p>
        </div>
      </div>
    </>
  );
}

function Retouche({ T, depart, onValider, onAnnuler }: { T: Textes; depart: string; onValider: (t: string) => void; onAnnuler: () => void }) {
  const [t, setT] = useState(depart);
  return (
    <div className="retouche">
      <textarea aria-label={T.votreEnigme} value={t} maxLength={400} autoFocus onChange={(e) => setT(e.target.value)} placeholder={T.votreEnigmeEx} />
      <div className="outils">
        <button type="button" className="bouton court" onClick={() => onValider(t.split('\n').map((l) => l.trim()).filter(Boolean).slice(0, 6).join('\n'))}>{T.garder}</button>
        <button type="button" className="lien" onClick={onAnnuler}>{T.annuler}</button>
      </div>
    </div>
  );
}

function Invites({ r, maj }: Pick<Props, 'r' | 'maj'>) {
  const T = TEXTES[r.langue].ui;
  const [nom, setNom] = useState('');
  const ajouter = (e: FormEvent) => {
    e.preventDefault();
    const neufs = [...new Set(nom.split(/[,;\n]+/).map((x) => x.trim().slice(0, 24)))].filter((x) => x && !r.invites.includes(x));
    if (neufs.length) maj({ invites: [...r.invites, ...neufs].slice(0, 20) });
    setNom('');
  };
  return (
    <div style={{ marginTop: '1rem' }}>
      <form onSubmit={ajouter} style={{ display: 'flex', gap: '.6rem', alignItems: 'end', flexWrap: 'wrap' }}>
        <div className="champ" style={{ flex: '1 1 240px' }}><label htmlFor="invites">{T.invites}</label><input id="invites" value={nom} onChange={(e) => setNom(e.target.value)} placeholder={T.invitesEx} autoComplete="off" /></div>
        <button className="bouton clair court" style={{ minHeight: 50 }}>{T.ajouter}</button>
      </form>
      {r.invites.length > 0 && (
        <ul className="prenoms">{r.invites.map((n) => <li key={n}>{n}<button type="button" aria-label={T.retirer(n)} onClick={() => maj({ invites: r.invites.filter((x) => x !== n) })}>×</button></li>)}</ul>
      )}
    </div>
  );
}
