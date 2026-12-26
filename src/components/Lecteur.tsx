import { useEffect, useRef, useState } from 'react';
import type { PDFDocumentProxy } from 'pdfjs-dist';
import type { Langue } from '../contenu/types';
import { TEXTES } from '../textes';

/** « fabriquer » doit être mémoïsé : chaque nouvelle fonction relance l'impression.
 *  Fabrique le PDF dans le navigateur et le montre page par page : l'aperçu est exactement le fichier imprimé. */
export default function Lecteur({ fabriquer, nom, paysage = false, langue = 'fr' }: { fabriquer: () => Promise<Blob>; nom: string; paysage?: boolean; langue?: Langue }) {
  const T = TEXTES[langue].lecteur;
  const [blob, setBlob] = useState<Blob | null>(null);
  const [doc, setDoc] = useState<PDFDocumentProxy | null>(null);
  const [page, setPage] = useState(1);
  const [etat, setEtat] = useState<'travail' | 'pret' | 'erreur'>('travail');
  const [essai, setEssai] = useState(0);
  const toile = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    let vivant = true;
    setEtat('travail');
    const t = setTimeout(async () => {
      try {
        const [b, { ouvrir }] = await Promise.all([fabriquer(), import('./pdfjs')]);
        if (!vivant) return;
        const d = await ouvrir(await b.arrayBuffer());
        if (!vivant) { void d.loadingTask.destroy(); return; }
        setBlob(b);
        setDoc((ancien) => { void ancien?.loadingTask.destroy(); return d; });
        setPage((n) => Math.min(n, d.numPages));
        setEtat('pret');
      } catch (e) { console.error(e); if (vivant) setEtat('erreur'); }
    }, 350);
    return () => { vivant = false; clearTimeout(t); };
  }, [fabriquer, essai]);

  useEffect(() => {
    if (!doc) return;
    let annuler = () => {}, vivant = true;
    (async () => {
      const p = await doc.getPage(Math.min(page, doc.numPages));
      const c = toile.current;
      if (!vivant || !c) return;
      const larg = (c.parentElement?.clientWidth || 380) * Math.min(2, devicePixelRatio || 1);
      const viewport = p.getViewport({ scale: larg / p.getViewport({ scale: 1 }).width });
      // Rendu hors écran, puis copie : pas de page blanche entre deux aperçus
      const canvas = document.createElement('canvas');
      canvas.width = viewport.width; canvas.height = viewport.height;
      const rendu = p.render({ canvas, viewport });
      annuler = () => rendu.cancel();
      await rendu.promise;
      if (!vivant) return;
      c.width = canvas.width; c.height = canvas.height;
      c.getContext('2d')!.drawImage(canvas, 0, 0);
    })().catch(() => { /* rendu annulé */ });
    return () => { vivant = false; annuler(); };
  }, [doc, page]);

  const telecharger = () => {
    if (!blob) return;
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `${nom}.pdf`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 30000);
  };
  const n = doc?.numPages ?? 0;

  return (
    <>
      <div className="lecteur" aria-busy={etat === 'travail'}>
        <div className="feuille" style={paysage ? { aspectRatio: '297 / 210' } : undefined}>
          {!doc && etat === 'travail' && <p style={{ margin: 0 }}>{T.impression}</p>}
          {etat === 'erreur' && <div style={{ textAlign: 'center', padding: '1rem' }}><p>{T.rate}</p><button type="button" className="bouton clair court" onClick={() => setEssai(essai + 1)}>{T.reessayer}</button></div>}
          <canvas ref={toile} role="img" aria-label={T.apercu(page, n)} hidden={!doc || etat === 'erreur'} style={{ opacity: etat === 'travail' ? 0.5 : 1 }} />
        </div>
        <div className="nav">
          <button type="button" className="rond" aria-label={T.avant} disabled={page <= 1} onClick={() => setPage(page - 1)}>‹</button>
          <span>{n ? T.page(page, n) : ''}</span>
          <button type="button" className="rond" aria-label={T.apres} disabled={page >= n} onClick={() => setPage(page + 1)}>›</button>
        </div>
      </div>
      <button type="button" className="bouton telecharger" disabled={etat !== 'pret'} onClick={telecharger}>
        {etat === 'pret' ? T.telecharger : etat === 'erreur' ? T.indisponible : T.preparation}
      </button>
    </>
  );
}
