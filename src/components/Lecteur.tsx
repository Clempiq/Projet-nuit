import { useEffect, useRef, useState } from 'react';
import type { PDFDocumentProxy } from 'pdfjs-dist';
import type { Chasse } from '../moteur/chasse';
import { capitales } from '../moteur/texte';

/** Fabrique le PDF dans le navigateur et le montre page par page : l'aperçu est exactement le fichier imprimé. */
export default function Lecteur({ chasse, diplomes, invitations }: { chasse: Chasse; diplomes: boolean; invitations: boolean }) {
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
        const [{ fabriquer }, { ouvrir }] = await Promise.all([import('../pdf/fabriquer'), import('./pdfjs')]);
        const b = await fabriquer(chasse, { diplomes, invitations, site: location.origin });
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
  }, [chasse, diplomes, invitations, essai]);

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
    a.download = `chasse-au-tresor-${capitales(chasse.reglages.prenom).toLowerCase().replace(/ /g, '-') || 'surprise'}.pdf`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 30000);
  };
  const n = doc?.numPages ?? 0;

  return (
    <>
      <div className="lecteur" aria-busy={etat === 'travail'}>
        <div className="feuille">
          {!doc && etat === 'travail' && <p style={{ margin: 0 }}>Impression en cours…</p>}
          {etat === 'erreur' && <div style={{ textAlign: 'center', padding: '1rem' }}><p>Le PDF n’a pas pu se fabriquer.</p><button type="button" className="bouton clair court" onClick={() => setEssai(essai + 1)}>Réessayer</button></div>}
          <canvas ref={toile} role="img" aria-label={`Aperçu de la page ${page} sur ${n}`} hidden={!doc || etat === 'erreur'} style={{ opacity: etat === 'travail' ? 0.5 : 1 }} />
        </div>
        <div className="nav">
          <button type="button" className="rond" aria-label="Page précédente" disabled={page <= 1} onClick={() => setPage(page - 1)}>‹</button>
          <span>{n ? `Page ${page} sur ${n}` : ''}</span>
          <button type="button" className="rond" aria-label="Page suivante" disabled={page >= n} onClick={() => setPage(page + 1)}>›</button>
        </div>
      </div>
      <button type="button" className="bouton telecharger" disabled={etat !== 'pret'} onClick={telecharger}>
        {etat === 'pret' ? 'Télécharger le PDF' : etat === 'erreur' ? 'PDF indisponible' : 'Préparation du PDF…'}
      </button>
    </>
  );
}
