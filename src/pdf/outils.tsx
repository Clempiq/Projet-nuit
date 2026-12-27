import { Document, G, Line, Page, Path, Rect, Svg, Text, View } from '@react-pdf/renderer';
import type { UniversId } from '../contenu/types';
import { REPERES } from '../dessins/carte';
import { CADRE_MASCOTTE, EMBLEMES, mascotte } from '../dessins/mascotte';
import { OBJETS } from '../dessins/objets';
import { oeufDe } from '../dessins/oeufs';
import { DECALAGE, type Dessin } from '../dessins/outils';
import { creerAlea } from '../moteur/alea';
import { chemin, creerLabyrinthe, type Enigme, type Labyrinthe } from '../moteur/casse-tetes';
import type { GrilleLibre } from '../moteur/grille';
import type { Ile } from '../moteur/ile';
import { typo } from '../moteur/texte';
import { A4, Ciseaux, DEMI, DessinPdf, K, s, TEINTES } from './base';
import { EnigmePdf } from './enigmes';

const Pied = ({ children = 'Fait avec Farfouillo' }: { children?: string }) => <Text style={s.pied} fixed>{children}</Text>;

/* ---------------------------------------------------------------- Mots mêlés */
export function MotsMeles({ titre, g, solution, univers }: { titre: string; g: GrilleLibre; solution: boolean; univers: UniversId }) {
  const n = g.grille.length, W = A4.l - 84, c = Math.min(38, W / n), cote = c * n;
  const Page1 = ({ corrige }: { corrige: boolean }) => (
    <Page size="A4" style={[s.page, s.marge]}>
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
        <Text style={[s.titre, { fontSize: 28, maxWidth: 420, lineHeight: 1.12 }]}>{typo(corrige ? `${titre} : la solution` : titre)}</Text>
        <DessinPdf dessin={mascotte(univers)} cadre={CADRE_MASCOTTE} taille={58} hauteur={78} />
      </View>
      <View style={{ alignSelf: 'center', width: cote, height: cote }}>
        {corrige ? (
          <Svg viewBox={`0 0 ${n} ${n}`} style={{ position: 'absolute', top: 0, left: 0, width: cote, height: cote }}>
            {g.cases.map((m, i) => { const a = m[0], z = m[m.length - 1]; return <Line key={i} x1={a[0] + 0.5} y1={a[1] + 0.5} x2={z[0] + 0.501} y2={z[1] + 0.5} stroke={[K.soleil, K.menthe, K.rose, K.ciel][i % 4]} strokeWidth={0.78} strokeLinecap="round" />; })}
          </Svg>
        ) : null}
        <Svg viewBox={`0 0 ${n} ${n}`} style={{ position: 'absolute', top: 0, left: 0, width: cote, height: cote }}><Rect x={0} y={0} width={n} height={n} stroke={K.encre} strokeWidth={0.09} fill="none" /></Svg>
        {g.grille.map((l, y) => (
          <View key={y} style={{ flexDirection: 'row' }}>
            {l.map((x, i) => <View key={i} style={{ width: c, height: c, alignItems: 'center', justifyContent: 'center' }}><Text style={{ fontSize: c * 0.6, fontWeight: 700, lineHeight: 1 }}>{x}</Text></View>)}
          </View>
        ))}
      </View>
      {!corrige ? (
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', marginTop: 22 }}>
          {[...g.mots].sort().map((m) => (
            <View key={m} style={{ width: '25%', flexDirection: 'row', alignItems: 'center', marginBottom: 7 }}>
              <View style={{ width: 10, height: 10, borderWidth: 1.2, borderColor: K.encre, borderRadius: 2, marginRight: 6 }} />
              <Text style={{ fontSize: m.length > 11 ? 10 : 12, lineHeight: 1.2 }}>{m}</Text>
            </View>
          ))}
        </View>
      ) : null}
      <Pied />
    </Page>
  );
  return <Document title={titre} language="fr"><Page1 corrige={false} />{solution ? <Page1 corrige /> : null}</Document>;
}

/* ---------------------------------------------------------------- Labyrinthes */
export const TAILLES = { facile: [10, 12], moyen: [18, 22], difficile: [28, 34], expert: [40, 49] } as const;
export type TailleLaby = keyof typeof TAILLES;

function traces(l: Labyrinthe): string {
  let d = '';
  for (let y = 0; y < l.rangs; y++) for (let x = 0; x < l.cols; x++) {
    const m = l.murs[y * l.cols + x];
    if (m & 1 && !(y === 0 && x === l.entree)) d += `M${x} ${y}h1`;
    if (m & 8) d += `M${x} ${y}v1`;
    if (x === l.cols - 1 && m & 2) d += `M${x + 1} ${y}v1`;
    if (y === l.rangs - 1 && !l.sorties.includes(x)) d += `M${x} ${y + 1}h1`;
  }
  return d;
}
export function Labyrinthes({ niveau, nombre, univers, graine }: { niveau: TailleLaby; nombre: number; univers: UniversId; graine: number }) {
  const [cols, rangs] = TAILLES[niveau];
  const liste = Array.from({ length: nombre }, (_, i) => creerLabyrinthe(creerAlea(graine * 101 + i), cols, rangs, 1, 0));
  const c = Math.min(470 / cols, 566 / rangs), trait = { facile: 0.09, moyen: 0.1, difficile: 0.11, expert: 0.12 }[niveau];
  const Laby = ({ l, larg, solution }: { l: Labyrinthe; larg: number; solution?: boolean }) => {
    const p = solution ? chemin(l, l.entree, (rangs - 1) * cols + l.sorties[0])! : null;
    return (
      <Svg viewBox={`-0.2 -0.2 ${cols + 0.4} ${rangs + 0.4}`} style={{ width: larg, height: (larg * (rangs + 0.4)) / (cols + 0.4) }}>
        {p ? <Path d={`M${p.map((q) => `${(q % cols) + 0.5} ${Math.floor(q / cols) + 0.5}`).join('L')}`} stroke={K.tomate} strokeWidth={0.34} strokeLinecap="round" strokeLinejoin="round" fill="none" /> : null}
        <Path d={traces(l)} stroke={K.encre} strokeWidth={trait} strokeLinecap="round" fill="none" />
      </Svg>
    );
  };
  return (
    <Document title="Labyrinthes à imprimer" language="fr">
      {liste.map((l, i) => (
        <Page key={i} size="A4" style={[s.page, { alignItems: 'center', paddingTop: 24 }]}>
          <DessinPdf dessin={mascotte(univers)} cadre={CADRE_MASCOTTE} taille={74} hauteur={100} style={{ marginBottom: 3 }} />
          <Laby l={l} larg={c * cols} />
          <DessinPdf dessin={EMBLEMES[univers].tresor} taille={66} style={{ marginTop: 5 }} />
          <Text style={{ position: 'absolute', top: 40, left: 42, fontFamily: 'Titre', fontSize: 20 }}>{nombre > 1 ? `N° ${i + 1}` : ''}</Text>
          <Pied>Aidez Farfouillo à rejoindre le trésor. Fait avec Farfouillo</Pied>
        </Page>
      ))}
      <Page size="A4" style={[s.page, s.marge]}>
        <Text style={[s.titre, { fontSize: 26, marginBottom: 14 }]}>{nombre > 1 ? 'Les solutions' : 'La solution'}</Text>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 18 }}>
          {liste.map((l, i) => <View key={i} wrap={false} style={{ width: nombre > 1 ? 156 : 380 }}><Text style={{ fontWeight: 700, marginBottom: 3 }}>{`N° ${i + 1}`}</Text><Laby l={l} larg={nombre > 1 ? 156 : 380} solution /></View>)}
        </View>
        <Pied />
      </Page>
    </Document>
  );
}

/* ---------------------------------------------------------------- Message codé */
export function MessageCode({ e, clair, univers }: { e: Enigme; clair: string; univers: UniversId }) {
  const [t1, t2] = TEINTES[univers];
  return (
    <Document title="Message codé" language="fr">
      <Page size="A4" style={s.page}>
        <View style={{ height: DEMI, padding: 16 }}>
          <View style={{ flex: 1, borderWidth: 2, borderColor: K.encre, borderRadius: 14, overflow: 'hidden' }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', backgroundColor: K[t1], paddingHorizontal: 16, paddingVertical: 8, borderBottomWidth: 2, borderBottomColor: K.encre }}>
              <Text style={[s.titre, { fontSize: 24, flex: 1 }]}>Message secret</Text>
              <DessinPdf dessin={EMBLEMES[univers].motifs[0]} taille={42} />
            </View>
            <View style={{ flex: 1, justifyContent: 'center', paddingHorizontal: 18 }}><EnigmePdf e={e} niveau="moyens" teinte={t1} /></View>
          </View>
        </View>
        <Ciseaux y={DEMI} />
        <View style={{ height: DEMI, padding: 16 }}>
          <View style={{ flex: 1, borderWidth: 2, borderColor: K.encre, borderRadius: 14, backgroundColor: K[t2], alignItems: 'center', justifyContent: 'center', padding: 30 }}>
            <Text style={{ fontWeight: 700, fontSize: 13, marginBottom: 14 }}>La réponse, à garder pour vous</Text>
            <Text style={[s.titre, { fontSize: clair.length > 34 ? 25 : 32, textAlign: 'center', lineHeight: 1.2 }]}>{typo(clair)}</Text>
          </View>
        </View>
      </Page>
    </Document>
  );
}

/* ---------------------------------------------------------------- Invitations */
export interface Invite { prenom: string; age: string; invites: string[]; date: string; heure: string; lieu: string; reponse: string; univers: UniversId; texte: string }
export function Invitations({ i }: { i: Invite }) {
  const E = EMBLEMES[i.univers], [t1, t2] = TEINTES[i.univers];
  const noms = i.invites.length ? i.invites : ['', '', '', ''];
  const lots = Array.from({ length: Math.ceil(noms.length / 4) }, (_, k) => [0, 1, 2, 3].map((j) => noms[k * 4 + j] ?? ''));
  return (
    <Document title={`Invitations d’anniversaire${i.prenom ? ` de ${i.prenom}` : ''}`} language="fr">
      {lots.map((lot, k) => (
        <Page key={k} size="A4" wrap={false} style={[s.page, { flexDirection: 'row', flexWrap: 'wrap', alignContent: 'flex-start' }]}>
          {lot.map((nom, j) => (
            <View key={j} style={{ width: A4.l / 2, height: DEMI, padding: 14 }}>
              <View style={{ flex: 1, borderWidth: 2, borderColor: K.encre, borderRadius: 14, overflow: 'hidden' }}>
                <View style={{ height: 160, backgroundColor: K[j % 3 ? t2 : t1], borderBottomWidth: 2, borderBottomColor: K.encre, alignItems: 'center', justifyContent: 'flex-end' }}>
                  <DessinPdf dessin={E.motifs[0]} taille={38} style={{ position: 'absolute', left: 14, top: 22 }} />
                  <DessinPdf dessin={E.motifs[1]} taille={38} style={{ position: 'absolute', right: 14, top: 22 }} />
                  <DessinPdf dessin={mascotte(i.univers)} cadre={CADRE_MASCOTTE} taille={112} hauteur={151} />
                </View>
                <View style={{ flex: 1, paddingHorizontal: 18, paddingTop: 11 }}>
                  <Text style={{ fontSize: 11.5, textAlign: 'center', lineHeight: 1.3 }}>{typo(nom ? `${nom}, tu viens ?` : 'Tu viens ?')}</Text>
                  <Text style={[s.titre, { fontSize: i.prenom.length > 10 ? 18 : 21, textAlign: 'center', lineHeight: 1.12, marginTop: 3 }]}>
                    {typo(`${i.prenom || '..................'} fête ses ${i.age || '......'} ans !`)}
                  </Text>
                  {i.texte ? <Text style={{ fontSize: 10, textAlign: 'center', marginTop: 5, lineHeight: 1.3 }}>{typo(i.texte)}</Text> : null}
                  {([['Quand', i.date], ['Heure', i.heure], ['Où', i.lieu], ['Réponse', i.reponse]] as const).map(([q, v]) => (
                    <View key={q} style={{ flexDirection: 'row', marginTop: i.texte ? 7 : 10, alignItems: 'flex-end' }}>
                      <Text style={{ fontWeight: 700, fontSize: 10.5, width: 52, lineHeight: 1.3 }}>{q}</Text>
                      {v ? <Text style={{ flex: 1, fontSize: 10.5, lineHeight: 1.3 }}>{typo(v)}</Text> : <View style={{ flex: 1, height: 13, borderBottomWidth: 0.9, borderBottomColor: K.encre }} />}
                    </View>
                  ))}
                </View>
              </View>
            </View>
          ))}
          <Ciseaux y={DEMI} />
          <View style={{ position: 'absolute', left: A4.l / 2, top: 0, bottom: 0, borderLeftWidth: 0.8, borderLeftColor: '#9AA3C2', borderStyle: 'dashed' }} />
        </Page>
      ))}
    </Document>
  );
}

/* ---------------------------------------------------------------- Carte au trésor */
const Incruste = ({ d, x, y, t }: { d: Dessin; x: number; y: number; t: number }) => (
  <G transform={`translate(${x - t / 2}, ${y - t / 2}) scale(${t / 100})`}>
    {d.map((q, i) => (
      <G key={i}>
        {q.m === 'b' ? <Path d={q.d} fill={K.papier} /> : null}
        {q.m === 'b' ? <G transform={`translate(${DECALAGE}, ${DECALAGE})`}><Path d={q.d} fill={K[q.c!]} /></G> : null}
        {q.m === 'f' ? <Path d={q.d} fill={K[q.c!]} /> : null}
        {q.m !== 'f' ? <Path d={q.d} fill="none" stroke={K.encre} strokeWidth={q.e ?? 2.6} strokeLinecap="round" strokeLinejoin="round" /> : null}
      </G>
    ))}
  </G>
);
export function CarteTresor({ ile, nom, vierge }: { ile: Ile; nom: string; vierge: boolean }) {
  const W = 742, H = (W * 660) / 1000;
  return (
    <Document title={`Carte au trésor : ${nom}`} language="fr">
      <Page size="A4" orientation="landscape" style={[s.page, { paddingTop: 16, alignItems: 'center' }]}>
        <Text style={[s.titre, { fontSize: 25, textAlign: 'center', marginBottom: 7 }]}>{typo(nom)}</Text>
        <Svg viewBox="0 0 1000 660" style={{ width: W, height: H }}>
          <Rect x={3} y={3} width={994} height={654} rx={18} fill={vierge ? '#fff' : K.ciel} stroke={K.encre} strokeWidth={5} />
          {ile.vagues.map((v, i) => <Path key={i} d={`M${v.x - 26} ${v.y}q6.5 -11 13 0t13 0t13 0t13 0`} stroke={K.encre} strokeWidth={2.4} fill="none" strokeLinecap="round" />)}
          <Path d={ile.ilot} fill={vierge ? '#fff' : K.soleil} stroke={K.encre} strokeWidth={4} />
          <Path d={ile.contour} fill={vierge ? '#fff' : K.soleil} stroke={K.encre} strokeWidth={6} />
          <Path d={ile.plage} fill={vierge ? 'none' : '#C9E9DA'} stroke={vierge ? '#9AA3C2' : 'none'} strokeWidth={1.6} strokeDasharray="4 8" />
          {vierge ? null : ile.reperes.map((p, i) => <Incruste key={i} d={REPERES[p.id] ?? OBJETS.cabane} x={p.x} y={p.y} t={p.t} />)}
          {vierge ? null : <Path d={ile.sentier} stroke={K.encre} strokeWidth={5} strokeDasharray="13 13" strokeLinecap="round" fill="none" />}
          {vierge ? null : <Path d={`M${ile.croix.x - 24} ${ile.croix.y - 24}l48 48m0 -48l-48 48`} stroke={K.encre} strokeWidth={21} strokeLinecap="round" />}
          {vierge ? null : <Path d={`M${ile.croix.x - 24} ${ile.croix.y - 24}l48 48m0 -48l-48 48`} stroke={K.tomate} strokeWidth={13} strokeLinecap="round" />}
          <Incruste d={EMBLEMES.pirates.motifs[1]} x={925} y={200} t={104} />
          <Incruste d={vierge ? EMBLEMES.pirates.motifs[0] : REPERES.navire} x={ile.navire.x + 52} y={ile.navire.y + 44} t={100} />
        </Svg>
        {vierge ? <Text style={{ fontSize: 10.5, textAlign: 'center', marginTop: 4 }}>Dessinez vos montagnes, vos forêts, le chemin… et la croix rouge.</Text> : null}
      </Page>
    </Document>
  );
}

/* ---------------------------------------------------------------- Chasse aux œufs */
export function KitOeufs({ enfants, parEnfant }: { enfants: string[]; parEnfant: number }) {
  const panneaux: [string, 'g' | 'd' | null][] = [['Par ici les œufs', 'd'], ['Par là aussi !', 'g'], ['Zone de chasse', null], ['Parents gourmands interdits', null]];
  const oeufs = enfants.flatMap((_, i) => Array.from({ length: parEnfant }, () => i));
  const pages = Array.from({ length: Math.ceil(oeufs.length / 12) }, (_, k) => oeufs.slice(k * 12, k * 12 + 12));
  const cartes = Array.from({ length: Math.ceil(enfants.length / 2) }, (_, k) => [k * 2, k * 2 + 1].filter((i) => i < enfants.length));
  return (
    <Document title="Kit de chasse aux œufs" language="fr">
      {cartes.map((duo, k) => (
        <Page key={`c${k}`} size="A4" style={s.page}>
          {duo.map((i) => (
            <View key={i} style={{ height: DEMI, padding: 16 }}>
              <View style={{ flex: 1, borderWidth: 2, borderColor: K.encre, borderRadius: 14, flexDirection: 'row', alignItems: 'center', padding: 22 }}>
                <DessinPdf dessin={oeufDe(i)} taille={210} />
                <View style={{ flex: 1, paddingLeft: 12 }}>
                  <Text style={{ fontSize: 14 }}>{typo('Voici l’œuf de')}</Text>
                  <Text style={[s.titre, { fontSize: enfants[i].length > 9 ? 32 : 44, color: K.tomate, marginVertical: 6 }]}>{enfants[i]}</Text>
                  <Text style={{ fontSize: 14, lineHeight: 1.45 }}>{typo(`Il y en a ${parEnfant} pareils, bien cachés. Trouve-les tous, et laisse les autres à leurs propriétaires !`)}</Text>
                  <View style={{ flexDirection: 'row', flexWrap: 'wrap', marginTop: 12, gap: 6 }}>{Array.from({ length: parEnfant }, (_, n) => <View key={n} style={{ width: 22, height: 27, borderRadius: 11, borderWidth: 1.6, borderColor: K.encre }} />)}</View>
                </View>
              </View>
            </View>
          ))}
          <Ciseaux y={DEMI} />
        </Page>
      ))}
      {pages.map((lot, k) => (
        <Page key={`o${k}`} size="A4" style={[s.page, { paddingHorizontal: 30, paddingTop: 20 }]}>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
            {lot.map((i, n) => <View key={n} style={{ width: 178, height: 192, alignItems: 'center' }}><DessinPdf dessin={oeufDe(i)} taille={164} /><Text style={{ fontSize: 10, lineHeight: 1.2, marginTop: 2 }}>{enfants[i]}</Text></View>)}
          </View>
          <Pied>Découpez les œufs, puis cachez-les. Fait avec Farfouillo</Pied>
        </Page>
      ))}
      {[0, 2].map((d) => (
        <Page key={d} size="A4" style={s.page}>
          {panneaux.slice(d, d + 2).map(([t, fleche], j) => (
            <View key={t} style={{ height: DEMI, padding: 16 }}>
              <View style={{ flex: 1, borderWidth: 5, borderColor: K.encre, borderRadius: 22, backgroundColor: K[(['soleil', 'menthe', 'rose', 'ciel'] as const)[d + j]], alignItems: 'center', justifyContent: 'center', padding: 24 }}>
                <Text style={[s.titre, { fontSize: 50, textAlign: 'center', lineHeight: 1.1 }]}>{typo(t)}</Text>
                {fleche
                  ? <Svg viewBox="0 0 200 80" style={{ width: 260, height: 104, marginTop: 20 }}><Path d={fleche === 'd' ? 'M12 28H128V8L190 40L128 72V52H12Z' : 'M188 28H72V8L10 40L72 72V52H188Z'} fill={K.tomate} stroke={K.encre} strokeWidth={6} strokeLinejoin="round" /></Svg>
                  : <DessinPdf dessin={d + j === 2 ? EMBLEMES.paques.tresor : mascotte('paques')} cadre={d + j === 2 ? undefined : CADRE_MASCOTTE} taille={d + j === 2 ? 170 : 132} hauteur={d + j === 2 ? 170 : 178} style={{ marginTop: 14 }} />}
              </View>
            </View>
          ))}
          <Ciseaux y={DEMI} />
        </Page>
      ))}
    </Document>
  );
}
