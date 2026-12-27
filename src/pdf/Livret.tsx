import { Document, Page, Text, View } from '@react-pdf/renderer';
import type { ReactNode } from 'react';
import { universParIdDe } from '../contenu/univers';
import { TEXTES } from '../textes';
import type { Encre } from '../dessins/outils';
import { OBJETS } from '../dessins/objets';
import { CADRE_MASCOTTE, EMBLEMES, mascotte } from '../dessins/mascotte';
import { POINTILLES, type Carte, type Chasse, type Parcours } from '../moteur/chasse';
import { typoDe } from '../moteur/texte';
import { A4, Ciseaux, DEMI, DessinPdf, K, Pastille, s, TEINTES } from './base';
import { EnigmePdf } from './enigmes';

export interface OptionsLivret { site: string; invitations: boolean; diplomes: boolean }

const parPaquets = <T,>(l: T[], n: number) => Array.from({ length: Math.ceil(l.length / n) }, (_, i) => l.slice(i * n, (i + 1) * n));
export function Livret({ chasse, options }: { chasse: Chasse; options: OptionsLivret }) {
  const { reglages: r, parcours } = chasse;
  const u = universParIdDe(r.langue).get(r.univers)!, T = TEXTES[r.langue].pdf, typo = typoDe(r.langue);
  const majuscule = (x: string) => typo(x.charAt(0).toUpperCase() + x.slice(1));
  const [t1, t2]: [Encre, Encre] = r.eco ? ['papier', 'papier'] : TEINTES[r.univers];
  const prenom = r.prenom.trim() || POINTILLES;
  const t = (x: string) => typo(x.replaceAll('{prenom}', prenom));
  const cartes: { p: Parcours; c: Carte }[] = parcours.flatMap((p) => p.cartes.map((c) => ({ p, c })));
  const teinte = (p: Parcours): Encre => (p.indice === 0 ? t1 : t2);
  const site = options.site.replace(/^https?:\/\//, '').replace(/\/$/, '');
  const blocs: ReactNode[] = [
    ...cartes.map(({ p, c }) => <CartePdf key={c.cle} c={c} p={p} teinte={teinte(p)} chasse={chasse} />),
    <CarteFinale key="fin" lignes={u.fin.map(t)} teinte={t1} chasse={chasse} />,
  ];
  // Une demi-page libre devient une planche d'étiquettes pour le trésor
  if (blocs.length % 2) blocs.push(<Etiquettes key="etiquettes" chasse={chasse} teintes={[t1, t2]} />);
  const E = EMBLEMES[r.univers];

  return (
    <Document title={typo(T.titreDoc(u.titre, r.prenom.trim()))} author="Farfouillo" language={r.langue} creator="Farfouillo" producer="Farfouillo">
      {/* Affiche à scotcher sur la porte */}
      <Page size="A4" style={s.page}>
        <View style={{ margin: 22, flex: 1, borderWidth: 3, borderColor: K.encre, borderRadius: 18, overflow: 'hidden' }}>
          <View style={{ height: 452, backgroundColor: K[t1], alignItems: 'center', justifyContent: 'flex-end', borderBottomWidth: 3, borderBottomColor: K.encre }}>
            {([[34, 34, 0], [452, 40, 1], [26, 190, 1], [462, 196, 0], [62, 330, 0], [430, 340, 1]] as const).map(([x, y, m], i) => (
              <DessinPdf key={i} dessin={E.motifs[m]} taille={i < 2 ? 66 : 54} style={{ position: 'absolute', left: x, top: y }} />
            ))}
            <DessinPdf dessin={mascotte(r.univers)} cadre={CADRE_MASCOTTE} taille={306} hauteur={412} style={{ marginBottom: -4 }} />
          </View>
          <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 34 }}>
            <Text style={{ fontSize: 15, fontWeight: 700, marginBottom: 8 }}>{T.grande}</Text>
            {r.prenom.trim()
              ? <Text style={[s.titre, { fontSize: prenom.length > 11 ? 48 : 66, color: K.tomate, textAlign: 'center' }]}>{prenom}</Text>
              : <View style={{ width: 330, height: 62, borderBottomWidth: 2, borderBottomColor: K.encre }} />}
            <Text style={[s.titre, { fontSize: 25, textAlign: 'center', marginTop: 12, lineHeight: 1.2 }]}>{typo(u.titre)}</Text>
            <Text style={{ fontSize: 13, marginTop: 14 }}>{typo(u.salut)}</Text>
          </View>
        </View>
      </Page>

      {/* Carnet des parents */}
      {parcours.map((p) => (
        <Page key={p.indice} size="A4" style={[s.page, s.marge, { paddingVertical: 30 }]}>
          <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 10 }}>
            <View style={{ flex: 1 }}>
              <Text style={[s.titre, { fontSize: 27 }]}>{T.carnet}</Text>
              <Text style={{ fontSize: 11.5, marginTop: 5, color: K.tomate, fontWeight: 700 }}>
                {typo(p.nom ? T.parcours(p.nom) : T.cachez)}
              </Text>
            </View>
            <DessinPdf dessin={E.tresor} taille={58} />
          </View>
          {p.indice === 0 ? (
            <View style={{ backgroundColor: K[t1], borderRadius: 10, padding: 11, marginBottom: 12 }}>
              <Text style={{ fontSize: 10.5 }}><Text style={{ fontWeight: 700 }}>{typo(T.duree)}</Text>{T.environ(chasse.duree)}<Text style={{ fontWeight: 700 }}>{typo(T.materiel)}</Text>{typo(`${T.materiels[r.niveau]}.`)}</Text>
              <Text style={{ fontSize: 10.5, marginTop: 3 }}><Text style={{ fontWeight: 700 }}>{typo(T.conseil)}</Text>{typo(T.conseils[r.niveau])}</Text>
              <Text style={{ fontSize: 10.5, marginTop: 3 }}><Text style={{ fontWeight: 700 }}>{typo(T.securite)}</Text>{T.adulte}</Text>
            </View>
          ) : null}
          <View style={{ flexDirection: 'row', borderBottomWidth: 1.6, borderBottomColor: K.encre, paddingBottom: 3 }}>
            {[40, 236, 235].map((w, i) => <Text key={w} style={{ width: w, fontWeight: 700, fontSize: 10.5 }}>{T.colonnes[i]}</Text>)}
          </View>
          {p.cartes.map((c) => (
            <View key={c.cle} wrap={false} style={{ flexDirection: 'row', borderBottomWidth: 0.6, borderBottomColor: '#B9C0D8', paddingVertical: p.cartes.length > 10 ? 3 : 4.5 }}>
              <Text style={{ width: 40, fontFamily: 'Titre', fontSize: 15, color: K.tomate, lineHeight: 1.2 }}>{c.numero}</Text>
              <View style={{ width: 236, paddingRight: 12 }}>
                <Text style={{ fontWeight: 700, fontSize: 10.5, lineHeight: 1.25 }}>{c.pose ? majuscule(c.pose.ou) : T.main}</Text>
                <Text style={{ fontSize: 9, lineHeight: 1.3 }}>{typo(c.pose ? c.pose.pose : T.lettre)}</Text>
              </View>
              <View style={{ width: 235 }}>
                <Text style={{ fontWeight: 700, fontSize: 10.5, lineHeight: 1.25 }}>{majuscule(c.cible.nom)}{c.numero === c.total ? typo(T.tresor) : ''}</Text>
                <Text style={{ fontSize: 9, lineHeight: 1.3 }}>{typo(T.pouce)}{c.coupDePouce}</Text>
              </View>
            </View>
          ))}
          <Text style={{ fontSize: 10, marginTop: 9 }}>
            {typo(T.fin(parcours[0].cartes.at(-1)!.cible.ou))}
            {parcours.length === 2 ? T.deux : ''}
          </Text>
          <Text style={s.pied}>{typo(T.cree(site))}</Text>
        </Page>
      ))}

      {/* Lettre de départ */}
      <Page size="A4" style={s.page}>
        <View style={{ height: A4.h - 80, margin: 40, borderWidth: 2, borderColor: K.encre, borderRadius: 16, padding: 42, justifyContent: 'center' }}>
          <View style={{ alignItems: 'center', marginBottom: 26 }}><DessinPdf dessin={E.motifs[0]} taille={74} /></View>
          <Text style={[s.titre, { fontSize: 31, textAlign: 'center', marginBottom: 26, lineHeight: 1.15 }]}>{typo(u.titre)}</Text>
          {u.intro.map((x, i) => <Text key={i} style={{ fontSize: 16, lineHeight: 1.6, marginBottom: 14 }}>{t(x)}</Text>)}
          <Text style={[s.titre, { fontSize: 22, textAlign: 'center', marginTop: 18, color: K.tomate }]}>{typo(u.salut)}</Text>
          <View style={{ alignItems: 'center', marginTop: 24 }}><DessinPdf dessin={mascotte(r.univers)} cadre={CADRE_MASCOTTE} taille={112} hauteur={150} /></View>
        </View>
        <Text style={s.pied}>{r.prenom.trim() ? T.lire : T.pointilles}</Text>
      </Page>

      {parPaquets(blocs, 2).map((duo, i) => (
        <Page key={`c${i}`} size="A4" style={s.page} wrap={false}>
          {[duo[0], duo[1] ?? null].map((x, k) => <View key={k} style={{ height: DEMI, padding: 16 }}>{x}</View>)}
          <Ciseaux y={DEMI} />
        </Page>
      ))}

      {options.diplomes ? parPaquets(r.invites.length ? [prenom, ...r.invites.filter((x) => x !== prenom)].map((x) => (x === POINTILLES ? '' : x)) : [r.prenom.trim(), ''], 2).map((duo, i) => (
        <Page key={`d${i}`} size="A4" style={s.page} wrap={false}>
          {[duo[0], duo[1] ?? ''].map((nom, k) => <View key={k} style={{ height: DEMI, padding: 16 }}><Diplome nom={nom} chasse={chasse} teinte={k % 2 ? t2 : t1} /></View>)}
          <Ciseaux y={DEMI} />
        </Page>
      )) : null}

      {options.invitations ? parPaquets(r.invites.length ? r.invites : ['', '', '', ''], 4).map((lot, i) => (
        <Page key={`i${i}`} size="A4" style={[s.page, { flexDirection: 'row', flexWrap: 'wrap', alignContent: 'flex-start' }]} wrap={false}>
          {[0, 1, 2, 3].map((k) => lot[k] ?? '').map((nom, k) => (
            <View key={k} style={{ width: A4.l / 2, height: DEMI, padding: 14 }}><Invitation nom={nom} chasse={chasse} teinte={k % 3 ? t2 : t1} /></View>
          ))}
          <Ciseaux y={DEMI} />
          <View style={{ position: 'absolute', left: A4.l / 2, top: 0, bottom: 0, borderLeftWidth: 0.8, borderLeftColor: '#9AA3C2', borderStyle: 'dashed' }} />
        </Page>
      )) : null}
    </Document>
  );
}

function CartePdf({ c, p, teinte, chasse }: { c: Carte; p: Parcours; teinte: Encre; chasse: Chasse }) {
  const r = chasse.reglages, T = TEXTES[r.langue].pdf, typo = typoDe(r.langue);
  const E = EMBLEMES[r.univers];
  return (
    <View style={{ flex: 1, borderWidth: 2, borderColor: K.encre, borderRadius: 14, overflow: 'hidden' }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', backgroundColor: K[teinte], paddingHorizontal: 14, paddingVertical: 8, borderBottomWidth: 2, borderBottomColor: K.encre }}>
        <Pastille n={c.numero} fond="papier" />
        <View style={{ flex: 1, paddingHorizontal: 14 }}>
          {p.nom ? <Text style={{ fontSize: 9.5, fontWeight: 700, lineHeight: 1.2 }}>{p.nom}</Text> : null}
          <Text style={{ fontSize: 13, lineHeight: 1.3 }}>{c.narration}</Text>
        </View>
        <DessinPdf dessin={E.motifs[c.numero % 2]} taille={42} />
      </View>
      <View style={{ flex: 1, justifyContent: 'center', paddingHorizontal: 18, paddingVertical: 6 }}>
        <EnigmePdf e={c.enigme} niveau={r.niveau} teinte={teinte} langue={r.langue} />
      </View>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 16, paddingBottom: 8, minHeight: 26 }}>
        {c.defi ? <Text style={{ fontSize: 10.5, flex: 1, paddingRight: 14, lineHeight: 1.3 }}><Text style={{ fontWeight: 700, color: K.tomate }}>{typo(T.defi)}</Text>{c.defi}</Text> : <Text> </Text>}
        <Text style={{ fontSize: 7.5, maxWidth: 170, textAlign: 'right', lineHeight: 1.3, color: '#5A6388' }}>{typo(c.pose ? T.cacher(c.pose.ou) : T.propre)}</Text>
      </View>
    </View>
  );
}

function CarteFinale({ lignes, teinte, chasse }: { lignes: string[]; teinte: Encre; chasse: Chasse }) {
  const E = EMBLEMES[chasse.reglages.univers];
  return (
    <View style={{ flex: 1, borderWidth: 2, borderColor: K.encre, borderRadius: 14, backgroundColor: K[teinte], flexDirection: 'row', alignItems: 'center', padding: 26 }}>
      <DessinPdf dessin={E.tresor} taille={176} />
      <View style={{ flex: 1, paddingLeft: 26 }}>
        <Text style={[s.titre, { fontSize: 33, marginBottom: 12, lineHeight: 1.12 }]}>{lignes[0]}</Text>
        <Text style={{ fontSize: 15, lineHeight: 1.5 }}>{lignes[1]}</Text>
      </View>
    </View>
  );
}

function Etiquettes({ chasse, teintes }: { chasse: Chasse; teintes: [Encre, Encre] }) {
  const E = EMBLEMES[chasse.reglages.univers];
  const typo = typoDe(chasse.reglages.langue), textes = TEXTES[chasse.reglages.langue].pdf.etiquettes;
  return (
    <View style={{ flex: 1, flexDirection: 'row', flexWrap: 'wrap', alignContent: 'space-between', justifyContent: 'space-between' }}>
      {textes.map((x, i) => (
        <View key={x} style={{ width: '48.6%', height: '48%', borderWidth: 2, borderColor: K.encre, borderRadius: 14, backgroundColor: K[teintes[i % 3 ? 1 : 0]], flexDirection: 'row', alignItems: 'center', padding: 16 }}>
          <DessinPdf dessin={i % 2 ? E.motifs[i > 1 ? 1 : 0] : E.tresor} taille={72} />
          <Text style={[s.titre, { flex: 1, fontSize: 18, lineHeight: 1.2, paddingLeft: 14 }]}>{typo(x)}</Text>
        </View>
      ))}
    </View>
  );
}

function Diplome({ nom, chasse, teinte }: { nom: string; chasse: Chasse; teinte: Encre }) {
  const { langue } = chasse.reglages, T = TEXTES[langue].pdf, typo = typoDe(langue);
  const u = universParIdDe(langue).get(chasse.reglages.univers)!;
  const E = EMBLEMES[u.id];
  return (
    <View style={{ flex: 1, borderWidth: 8, borderColor: K[teinte], borderRadius: 16 }}>
      <View style={{ flex: 1, margin: 5, borderWidth: 1.6, borderColor: K.encre, borderRadius: 7, alignItems: 'center', justifyContent: 'center', padding: 14 }}>
        <DessinPdf dessin={E.motifs[0]} taille={44} style={{ position: 'absolute', left: 14, top: 14 }} />
        <DessinPdf dessin={E.motifs[1]} taille={44} style={{ position: 'absolute', right: 14, top: 14 }} />
        <Text style={{ fontSize: 13 }}>{T.remis}</Text>
        {nom
          ? <Text style={[s.titre, { fontSize: nom.length > 12 ? 32 : 42, marginVertical: 8, color: K.tomate }]}>{nom}</Text>
          : <View style={{ width: 280, height: 44, borderBottomWidth: 1.6, borderBottomColor: K.encre, marginBottom: 10 }} />}
        <Text style={{ fontSize: 13 }}>{T.porte}</Text>
        <Text style={[s.titre, { fontSize: 24, marginVertical: 8, textAlign: 'center', lineHeight: 1.15 }]}>{typo(u.diplome)}</Text>
        <Text style={{ fontSize: 11.5, textAlign: 'center', maxWidth: 360 }}>{typo(T.courage(u.titre))}</Text>
        <View style={{ flexDirection: 'row', width: '100%', justifyContent: 'space-between', alignItems: 'flex-end', marginTop: 12, paddingHorizontal: 16 }}>
          <Text style={{ fontSize: 11 }}>{T.le}</Text>
          <DessinPdf dessin={mascotte(u.id)} cadre={CADRE_MASCOTTE} taille={62} hauteur={83} />
          <Text style={{ fontSize: 11 }}>{T.signature}</Text>
        </View>
      </View>
    </View>
  );
}

function Invitation({ nom, chasse, teinte }: { nom: string; chasse: Chasse; teinte: Encre }) {
  const r = chasse.reglages, T = TEXTES[r.langue].pdf, typo = typoDe(r.langue);
  const u = universParIdDe(r.langue).get(r.univers)!;
  const E = EMBLEMES[u.id];
  const Ligne = ({ q, v }: { q: string; v: string }) => (
    <View style={{ flexDirection: 'row', marginTop: 11, alignItems: 'flex-end' }}>
      <Text style={{ fontWeight: 700, fontSize: 11, width: 52, lineHeight: 1.3 }}>{q}</Text>
      {v ? <Text style={{ flex: 1, fontSize: 11, lineHeight: 1.3 }}>{typo(v)}</Text> : <View style={{ flex: 1, borderBottomWidth: 0.9, borderBottomColor: K.encre, height: 14 }} />}
    </View>
  );
  return (
    <View style={{ flex: 1, borderWidth: 2, borderColor: K.encre, borderRadius: 14, overflow: 'hidden' }}>
      <View style={{ height: 168, backgroundColor: K[teinte], borderBottomWidth: 2, borderBottomColor: K.encre, alignItems: 'center', justifyContent: 'flex-end' }}>
        <DessinPdf dessin={E.motifs[0]} taille={38} style={{ position: 'absolute', left: 14, top: 26 }} />
        <DessinPdf dessin={E.motifs[1]} taille={38} style={{ position: 'absolute', right: 14, top: 26 }} />
        <DessinPdf dessin={mascotte(u.id)} cadre={CADRE_MASCOTTE} taille={118} hauteur={159} />
      </View>
      <View style={{ flex: 1, paddingHorizontal: 20, paddingTop: 12 }}>
        <Text style={[s.titre, { fontSize: 22, textAlign: 'center', lineHeight: 1.15 }]}>{typo(nom ? T.besoinDe(nom) : T.besoin)}</Text>
        <Text style={{ fontSize: 11, textAlign: 'center', marginTop: 5, lineHeight: 1.35 }}>
          {typo(T.invite(r.prenom.trim(), u.titre))}
        </Text>
        <View style={{ marginTop: 4 }}>
          <Ligne q={T.lignes[0]} v={r.fete.date} />
          <Ligne q={T.lignes[1]} v={r.fete.heure} />
          <Ligne q={T.lignes[2]} v={r.fete.lieu} />
          <Ligne q={T.lignes[3]} v={r.fete.reponse} />
        </View>
      </View>
    </View>
  );
}
