import { Document, Page, Text, View } from '@react-pdf/renderer';
import type { ReactNode } from 'react';
import { universParId } from '../contenu/univers';
import type { Encre } from '../dessins/outils';
import { OBJETS } from '../dessins/objets';
import { CADRE_MASCOTTE, EMBLEMES, mascotte } from '../dessins/mascotte';
import { POINTILLES, type Carte, type Chasse, type Parcours } from '../moteur/chasse';
import { typo } from '../moteur/texte';
import { A4, Ciseaux, DEMI, DessinPdf, K, Pastille, s, TEINTES } from './base';
import { EnigmePdf } from './enigmes';

export interface OptionsLivret { site: string; invitations: boolean; diplomes: boolean }

const parPaquets = <T,>(l: T[], n: number) => Array.from({ length: Math.ceil(l.length / n) }, (_, i) => l.slice(i * n, (i + 1) * n));
const MATERIEL = {
  petits: 'ciseaux, ruban adhésif, un crayon et votre plus belle voix de conteur',
  moyens: 'ciseaux, ruban adhésif, un crayon par joueur et un petit miroir',
  grands: 'ciseaux, ruban adhésif, un crayon par joueur et du papier brouillon',
};
const CONSEIL = {
  petits: 'Lisez chaque carte à voix haute et laissez les enfants chercher. S’ils hésitent, mimez l’objet : c’est souvent le meilleur moment.',
  moyens: 'Faites lire un enfant différent à chaque carte. Personne n’est mis de côté, et les rapides patientent.',
  grands: 'Donnez un seul coup de pouce pour toute la partie, à utiliser au moment choisi par l’équipe. Le suspense fait le reste.',
};

export function Livret({ chasse, options }: { chasse: Chasse; options: OptionsLivret }) {
  const { reglages: r, parcours } = chasse;
  const u = universParId.get(r.univers)!;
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
    <Document title={typo(r.prenom.trim() ? `${u.titre}, la chasse de ${prenom}` : `${u.titre}, chasse au trésor à imprimer`)} author="Farfouillo" language="fr" creator="Farfouillo" producer="Farfouillo">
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
            <Text style={{ fontSize: 15, fontWeight: 700, marginBottom: 8 }}>La grande chasse au trésor de</Text>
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
              <Text style={[s.titre, { fontSize: 27 }]}>Le carnet secret des parents</Text>
              <Text style={{ fontSize: 11.5, marginTop: 5, color: K.tomate, fontWeight: 700 }}>
                {typo(p.nom ? `Parcours : ${p.nom}. Toutes les réponses sont ici, cachez cette page !` : 'Toutes les réponses sont ici, cachez cette page !')}
              </Text>
            </View>
            <DessinPdf dessin={E.tresor} taille={58} />
          </View>
          {p.indice === 0 ? (
            <View style={{ backgroundColor: K[t1], borderRadius: 10, padding: 11, marginBottom: 12 }}>
              <Text style={{ fontSize: 10.5 }}><Text style={{ fontWeight: 700 }}>Durée : </Text>{typo(`environ ${chasse.duree} minutes. `)}<Text style={{ fontWeight: 700 }}>Matériel : </Text>{typo(`${MATERIEL[r.niveau]}.`)}</Text>
              <Text style={{ fontSize: 10.5, marginTop: 3 }}><Text style={{ fontWeight: 700 }}>Conseil : </Text>{typo(CONSEIL[r.niveau])}</Text>
              <Text style={{ fontSize: 10.5, marginTop: 3 }}><Text style={{ fontWeight: 700 }}>Sécurité : </Text>un adulte accompagne le groupe, surtout dehors et dans les escaliers.</Text>
            </View>
          ) : null}
          <View style={{ flexDirection: 'row', borderBottomWidth: 1.6, borderBottomColor: K.encre, paddingBottom: 3 }}>
            {[['Carte', 40], ['Où la cacher', 236], ['Elle mène à', 235]].map(([n, w]) => <Text key={n} style={{ width: w as number, fontWeight: 700, fontSize: 10.5 }}>{n}</Text>)}
          </View>
          {p.cartes.map((c) => (
            <View key={c.cle} wrap={false} style={{ flexDirection: 'row', borderBottomWidth: 0.6, borderBottomColor: '#B9C0D8', paddingVertical: p.cartes.length > 10 ? 3 : 4.5 }}>
              <Text style={{ width: 40, fontFamily: 'Titre', fontSize: 15, color: K.tomate, lineHeight: 1.2 }}>{c.numero}</Text>
              <View style={{ width: 236, paddingRight: 12 }}>
                <Text style={{ fontWeight: 700, fontSize: 10.5, lineHeight: 1.25 }}>{c.pose ? majuscule(c.pose.ou) : 'À donner aux enfants'}</Text>
                <Text style={{ fontSize: 9, lineHeight: 1.3 }}>{typo(c.pose ? c.pose.pose : 'Lisez d’abord la lettre, puis remettez cette carte.')}</Text>
              </View>
              <View style={{ width: 235 }}>
                <Text style={{ fontWeight: 700, fontSize: 10.5, lineHeight: 1.25 }}>{majuscule(c.cible.nom)}{c.numero === c.total ? ' : le trésor !' : ''}</Text>
                <Text style={{ fontSize: 9, lineHeight: 1.3 }}>{`Coup de pouce : ${c.coupDePouce}`}</Text>
              </View>
            </View>
          ))}
          <Text style={{ fontSize: 10, marginTop: 9 }}>
            {typo(`Le trésor et la carte « Bravo » attendent ensemble : ${r.tresor ? parcours[0].cartes.at(-1)!.cible.ou : ''}.`)}
            {parcours.length === 2 ? ' Les deux équipes se retrouvent au même trésor.' : ''}
          </Text>
          <Text style={s.pied}>{typo(`Chasse créée ${site ? `sur ${site}` : 'avec Farfouillo'}. Imprimez en taille réelle, recto seul, puis coupez les cartes en deux.`)}</Text>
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
        <Text style={s.pied}>{r.prenom.trim() ? 'À lire à voix haute avant de donner la carte n° 1' : 'À lire à voix haute avant de donner la carte n° 1. Les pointillés attendent le prénom de l’enfant.'}</Text>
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

const majuscule = (x: string) => typo(x.charAt(0).toUpperCase() + x.slice(1));

function CartePdf({ c, p, teinte, chasse }: { c: Carte; p: Parcours; teinte: Encre; chasse: Chasse }) {
  const r = chasse.reglages;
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
        <EnigmePdf e={c.enigme} niveau={r.niveau} teinte={teinte} />
      </View>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 16, paddingBottom: 8, minHeight: 26 }}>
        {c.defi ? <Text style={{ fontSize: 10.5, maxWidth: 420, lineHeight: 1.3 }}><Text style={{ fontWeight: 700, color: K.tomate }}>{typo('Défi : ')}</Text>{c.defi}</Text> : <Text> </Text>}
        <Text style={{ fontSize: 7.5, color: '#5A6388' }}>{typo(c.pose ? `À cacher ${c.pose.ou}` : 'À donner en main propre')}</Text>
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
  const textes = ['Trésor secret. Défense d’ouvrir avant la fin !', 'Réservé aux aventuriers', 'À partager entre tous', 'Bravo, vous avez réussi !'];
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
  const u = universParId.get(chasse.reglages.univers)!;
  const E = EMBLEMES[u.id];
  return (
    <View style={{ flex: 1, borderWidth: 8, borderColor: K[teinte], borderRadius: 16 }}>
      <View style={{ flex: 1, margin: 5, borderWidth: 1.6, borderColor: K.encre, borderRadius: 7, alignItems: 'center', justifyContent: 'center', padding: 14 }}>
        <DessinPdf dessin={E.motifs[0]} taille={44} style={{ position: 'absolute', left: 14, top: 14 }} />
        <DessinPdf dessin={E.motifs[1]} taille={44} style={{ position: 'absolute', right: 14, top: 14 }} />
        <Text style={{ fontSize: 13 }}>Ce diplôme est remis à</Text>
        {nom
          ? <Text style={[s.titre, { fontSize: nom.length > 12 ? 32 : 42, marginVertical: 8, color: K.tomate }]}>{nom}</Text>
          : <View style={{ width: 280, height: 44, borderBottomWidth: 1.6, borderBottomColor: K.encre, marginBottom: 10 }} />}
        <Text style={{ fontSize: 13 }}>qui porte désormais le titre de</Text>
        <Text style={[s.titre, { fontSize: 24, marginVertical: 8, textAlign: 'center', lineHeight: 1.15 }]}>{typo(u.diplome)}</Text>
        <Text style={{ fontSize: 11.5, textAlign: 'center', maxWidth: 360 }}>{typo(`pour son courage, son flair et ses fous rires pendant la chasse « ${u.titre} ».`)}</Text>
        <View style={{ flexDirection: 'row', width: '100%', justifyContent: 'space-between', alignItems: 'flex-end', marginTop: 12, paddingHorizontal: 16 }}>
          <Text style={{ fontSize: 11 }}>Le ........................................</Text>
          <DessinPdf dessin={mascotte(u.id)} cadre={CADRE_MASCOTTE} taille={62} hauteur={83} />
          <Text style={{ fontSize: 11 }}>Signature ...........................</Text>
        </View>
      </View>
    </View>
  );
}

function Invitation({ nom, chasse, teinte }: { nom: string; chasse: Chasse; teinte: Encre }) {
  const r = chasse.reglages;
  const u = universParId.get(r.univers)!;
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
        <Text style={[s.titre, { fontSize: 22, textAlign: 'center', lineHeight: 1.15 }]}>{typo(nom ? `${nom}, on a besoin de toi !` : 'On a besoin de toi !')}</Text>
        <Text style={{ fontSize: 11, textAlign: 'center', marginTop: 5, lineHeight: 1.35 }}>
          {typo(`${r.prenom.trim() || 'Ton ami'} t’invite à une chasse au trésor : « ${u.titre} ».`)}
        </Text>
        <View style={{ marginTop: 4 }}>
          <Ligne q="Quand" v={r.fete.date} />
          <Ligne q="Heure" v={r.fete.heure} />
          <Ligne q="Où" v={r.fete.lieu} />
          <Ligne q="Réponse" v={r.fete.reponse} />
        </View>
      </View>
    </View>
  );
}
