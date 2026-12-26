import { Circle, Image, Path, Rect, Svg, Text, View } from '@react-pdf/renderer';
import type { Niveau } from '../contenu/types';
import { type Encre } from '../dessins/outils';
import { OBJETS } from '../dessins/objets';
import { SIGNES } from '../dessins/symboles';
import { MORSE, type Enigme } from '../moteur/casse-tetes';
import { DessinPdf, K } from './base';

const Consigne = ({ children }: { children: string }) => (
  <Text style={{ fontWeight: 700, fontSize: 12.5, textAlign: 'center', marginBottom: 10 }}>{children}</Text>
);

/** Cases vides où écrire la réponse, une rangée par mot */
function Cases({ longueurs, c = 24 }: { longueurs: number[]; c?: number }) {
  return (
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 12, rowGap: 8 }}>
      {longueurs.map((n, i) => (
        <View key={i} style={{ flexDirection: 'row' }}>
          {Array.from({ length: n }, (_, k) => (
            <View key={k} style={{ width: c, height: c + 3, borderWidth: 1.2, borderColor: K.encre, borderLeftWidth: k ? 0 : 1.2 }} />
          ))}
        </View>
      ))}
    </View>
  );
}

const Signe = ({ i, t }: { i: number; t: number }) => {
  const g = SIGNES[i];
  return (
    <Svg viewBox="0 0 24 24" style={{ width: t, height: t }}>
      <Path d={g.d} fill={g.p ? K.encre : 'none'} stroke={K.encre} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  );
};

const decouper = <T,>(l: T[], coupures: number[]) => {
  const b = [0, ...coupures, l.length];
  return b.slice(1).map((fin, i) => l.slice(b[i], fin));
};

export function EnigmePdf({ e, niveau, teinte }: { e: Enigme; niveau: Niveau; teinte: Encre }) {
  switch (e.type) {
    case 'devinette':
    case 'libre': {
      const long = Math.max(...e.lignes.map((l) => l.length));
      // Le vers le plus long tient sur une ligne
      const taille = Math.min(niveau === 'petits' ? 22 : 19, 1110 / long);
      return (
        <View style={{ alignItems: 'center' }}>
          {e.lignes.map((l, i) => <Text key={i} style={{ fontSize: taille, lineHeight: 1.5, textAlign: 'center' }}>{l}</Text>)}
        </View>
      );
    }
    case 'ombre':
      return (
        <View style={{ alignItems: 'center' }}>
          <Consigne>Quelle est cette ombre ? Allez voir !</Consigne>
          <DessinPdf dessin={OBJETS[e.dessin]} taille={168} ombre />
        </View>
      );
    case 'morceaux': {
      const t = 78, pas = 100 / e.cols;
      const h = 100 / e.rangs;
      const haut = t * (h / pas);
      return (
        <View style={{ alignItems: 'center' }}>
          <Consigne>Découpez les six morceaux et remettez l’image dans l’ordre.</Consigne>
          {Array.from({ length: e.rangs }, (_, y) => (
            <View key={y} style={{ flexDirection: 'row' }}>
              {Array.from({ length: e.cols }, (_, x) => {
                const n = e.ordre[y * e.cols + x];
                const ox = (n % e.cols) * pas, oy = Math.floor(n / e.cols) * h;
                return (
                  <View key={x} style={{ width: t, height: haut, overflow: 'hidden', borderWidth: 0.8, borderColor: '#9AA3C2', borderStyle: 'dashed' }}>
                    <DessinPdf dessin={OBJETS[e.dessin]} taille={t} hauteur={haut} cadre={`${ox} ${oy} ${pas} ${h}`} />
                  </View>
                );
              })}
            </View>
          ))}
        </View>
      );
    }
    case 'photo': {
      const H = 218, W = Math.min(H * e.ratio, 400), h = W / e.ratio;
      const pw = W / e.cols, ph = h / e.rangs;
      return (
        <View style={{ alignItems: 'center' }}>
          <Consigne>Une photo en morceaux ! Découpez, assemblez… et reconnaissez l’endroit.</Consigne>
          {Array.from({ length: e.rangs }, (_, y) => (
            <View key={y} style={{ flexDirection: 'row' }}>
              {Array.from({ length: e.cols }, (_, x) => {
                const n = e.ordre[y * e.cols + x];
                return (
                  <View key={x} style={{ width: pw, height: ph, overflow: 'hidden', position: 'relative', borderWidth: 1, borderColor: '#fff' }}>
                    <Image src={e.image} style={{ position: 'absolute', left: -(n % e.cols) * pw, top: -Math.floor(n / e.cols) * ph, width: W, height: h }} />
                  </View>
                );
              })}
            </View>
          ))}
        </View>
      );
    }
    case 'labyrinthe': {
      const { cols, rangs, murs, entree, sorties } = e.laby;
      const larg = niveau === 'petits' ? 400 : 470;
      const c = Math.min(larg / cols, 184 / rangs);
      const W = cols * c, H = rangs * c;
      const x0 = 14, y0 = 14;
      const traits: string[] = [];
      for (let y = 0; y < rangs; y++) for (let x = 0; x < cols; x++) {
        const m = murs[y * cols + x], X = x0 + x * c, Y = y0 + y * c;
        if (m & 1 && !(y === 0 && x === entree)) traits.push(`M${X} ${Y}h${c}`);
        if (m & 8) traits.push(`M${X} ${Y}v${c}`);
        if (x === cols - 1 && m & 2) traits.push(`M${X + c} ${Y}v${c}`);
        if (y === rangs - 1 && !sorties.includes(x)) traits.push(`M${X} ${Y + c}h${c}`);
      }
      const ex = x0 + (entree + 0.5) * c;
      const vig = niveau === 'petits' ? 42 : 34;
      return (
        <View style={{ alignItems: 'center' }}>
          <Consigne>Un seul chemin sort du labyrinthe. Où mène-t-il ?</Consigne>
          <Svg viewBox={`0 0 ${W + 28} ${H + 20}`} style={{ width: W + 28, height: H + 20 }}>
            <Path d={`M${ex - 5} 2L${ex + 5} 2L${ex} 10Z`} fill={K.tomate} />
            <Path d={traits.join('')} stroke={K.encre} strokeWidth={niveau === 'petits' ? 2.4 : 1.7} strokeLinecap="round" fill="none" />
          </Svg>
          <View style={{ width: W + 28, height: vig + 16, position: 'relative' }}>
            {e.sorties.map((so, i) => (
              <View key={so.id} style={{ position: 'absolute', left: x0 + (sorties[i] + 0.5) * c - 62, width: 124, top: -3, alignItems: 'center' }}>
                {OBJETS[so.id] ? <DessinPdf dessin={OBJETS[so.id]} taille={vig} /> : null}
                <Text style={{ fontSize: 9.5, lineHeight: 1.2, marginTop: 1, textAlign: 'center' }}>{so.nom}</Text>
              </View>
            ))}
          </View>
        </View>
      );
    }
    case 'symboles': {
      const n = e.code.flat().length;
      const t = n > 16 ? 17 : 22;
      return (
        <View style={{ alignItems: 'center' }}>
          <Consigne>Remplacez chaque signe par sa lettre.</Consigne>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 14, rowGap: 10, marginBottom: 16 }}>
            {e.code.map((m, i) => (
              <View key={i} style={{ flexDirection: 'row' }}>
                {m.map((k, j) => (
                  <View key={j} style={{ width: t + 8, alignItems: 'center' }}>
                    <Signe i={k} t={t} />
                    <View style={{ width: t + 2, height: t + 2, borderBottomWidth: 1.4, borderBottomColor: K.encre }} />
                  </View>
                ))}
              </View>
            ))}
          </View>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', backgroundColor: K[teinte], borderRadius: 8, paddingVertical: 6, paddingHorizontal: 8, maxWidth: 440 }}>
            {e.table.map((q) => (
              <View key={q.lettre} style={{ flexDirection: 'row', alignItems: 'center', width: 60, justifyContent: 'center', paddingVertical: 2 }}>
                <Signe i={q.symbole} t={14} />
                <Text style={{ fontSize: 12, fontWeight: 700, marginLeft: 5, lineHeight: 1.2 }}>= {q.lettre}</Text>
              </View>
            ))}
          </View>
        </View>
      );
    }
    case 'anagramme':
      return (
        <View style={{ alignItems: 'center' }}>
          <Consigne>Les lettres se sont mélangées. Remettez-les dans l’ordre.</Consigne>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 6, marginBottom: 22, marginTop: 6 }}>
            {[...e.groupes.join('')].map((c, i) => (
              <View key={i} style={{ width: 38, height: 42, borderWidth: 1.6, borderColor: K.encre, borderRadius: 6, backgroundColor: i % 2 ? '#fff' : K[teinte], alignItems: 'center', justifyContent: 'center', transform: `rotate(${[-7, 5, -3, 8, -5, 3][i % 6]}deg)` }}>
                <Text style={{ fontFamily: 'Titre', fontSize: 23, lineHeight: 1 }}>{c}</Text>
              </View>
            ))}
          </View>
          <Cases longueurs={e.groupes.map((g) => g.length)} />
        </View>
      );
    case 'miroir': {
      const t = e.texte.length > 40 ? 17 : e.texte.length > 26 ? 20 : e.texte.length > 18 ? 25 : 31;
      return (
        <View style={{ alignItems: 'center' }}>
          <Consigne>Ce message se lit dans un miroir.</Consigne>
          <View style={{ borderWidth: 2, borderColor: K.encre, borderRadius: 14, backgroundColor: K[teinte], paddingVertical: 26, paddingHorizontal: 16, width: 460, alignItems: 'center', marginTop: 8 }}>
            <Text style={{ fontWeight: 700, fontSize: t, lineHeight: 1.2, textAlign: 'center', transform: 'scale(-1, 1)' }}>{e.texte}</Text>
          </View>
        </View>
      );
    }
    case 'voyelles':
      return (
        <View style={{ alignItems: 'center' }}>
          <Consigne>Toutes les voyelles se sont envolées ! Remettez A, E, I, O, U, Y.</Consigne>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 20, rowGap: 12, marginTop: 14 }}>
            {e.mots.map((m, i) => (
              <View key={i} style={{ flexDirection: 'row' }}>
                {[...m].map((c, k) => (
                  <View key={k} style={{ width: 27, height: 36, marginRight: 3, alignItems: 'center', justifyContent: 'center', borderBottomWidth: 2, borderBottomColor: c === '_' ? K.tomate : '#fff' }}>
                    <Text style={{ fontFamily: 'Titre', fontSize: 25, lineHeight: 1 }}>{c === '_' ? ' ' : c}</Text>
                  </View>
                ))}
              </View>
            ))}
          </View>
        </View>
      );
    case 'motsmeles': {
      const n = e.grille.length, c = Math.min(28, 208 / n);
      return (
        <View style={{ alignItems: 'center' }}>
          <Consigne>{niveau === 'grands' ? 'Barrez les mots, cachés dans tous les sens. Les lettres restantes donnent la réponse.' : 'Barrez les mots. Les lettres restantes, lues ligne par ligne, donnent la réponse.'}</Consigne>
          <View style={{ flexDirection: 'row', gap: 26, alignItems: 'center' }}>
            <View style={{ borderWidth: 1.6, borderColor: K.encre }}>
              {e.grille.map((l, y) => (
                <View key={y} style={{ flexDirection: 'row' }}>
                  {l.map((x, i) => (
                    <View key={i} style={{ width: c, height: c, alignItems: 'center', justifyContent: 'center', borderWidth: 0.3, borderColor: '#B9C0D8' }}>
                      <Text style={{ fontSize: c * 0.62, fontWeight: 700, lineHeight: 1 }}>{x}</Text>
                    </View>
                  ))}
                </View>
              ))}
            </View>
            <View style={{ width: 218 }}>
              <View style={{ flexDirection: 'row', flexWrap: 'wrap', marginBottom: 14 }}>
                {e.mots.map((m) => <Text key={m} style={{ width: '50%', fontSize: 11, lineHeight: 1.45 }}>{m}</Text>)}
              </View>
              <Cases longueurs={e.longueurs} c={Math.max(...e.longueurs) > 11 ? 16 : 19} />
            </View>
          </View>
        </View>
      );
    }
    case 'calcul': {
      const ops = decouper(e.operations, e.coupures);
      return (
        <View style={{ alignItems: 'center' }}>
          <Consigne>Calculez, puis cherchez la lettre qui correspond au résultat.</Consigne>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 7, rowGap: 9, marginBottom: 14, maxWidth: 500 }}>
            {ops.flat().map((o, i) => (
              <View key={i} style={{ width: 64, borderWidth: 1.3, borderColor: K.encre, borderRadius: 6, alignItems: 'center', paddingTop: 5, paddingBottom: 3 }}>
                <Text style={{ fontSize: 13, fontWeight: 700, lineHeight: 1.2 }}>{o}</Text>
                <View style={{ width: 24, height: 24, borderBottomWidth: 1.3, borderBottomColor: K.encre, marginBottom: 3 }} />
              </View>
            ))}
          </View>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', backgroundColor: K[teinte], borderRadius: 8, paddingVertical: 5, paddingHorizontal: 8, maxWidth: 440 }}>
            {[...e.table].sort((a, b) => a.valeur - b.valeur).map((q) => (
              <Text key={q.lettre} style={{ fontSize: 12, width: 58, textAlign: 'center', lineHeight: 1.55 }}>{q.valeur} = {q.lettre}</Text>
            ))}
          </View>
        </View>
      );
    }
    case 'bataille': {
      const c = 27;
      return (
        <View style={{ alignItems: 'center' }}>
          <Consigne>Comme à la bataille navale : cherchez la lettre de chaque case.</Consigne>
          <View style={{ flexDirection: 'row', gap: 26, alignItems: 'center' }}>
            <View>
              <View style={{ flexDirection: 'row', marginLeft: 20 }}>
                {e.grille[0].map((_, i) => <Text key={i} style={{ width: c, textAlign: 'center', fontWeight: 700, color: K.tomate, fontSize: 12 }}>{String.fromCharCode(65 + i)}</Text>)}
              </View>
              {e.grille.map((l, y) => (
                <View key={y} style={{ flexDirection: 'row', alignItems: 'center' }}>
                  <Text style={{ width: 20, fontWeight: 700, color: K.tomate, fontSize: 12 }}>{y + 1}</Text>
                  {l.map((x, i) => (
                    <View key={i} style={{ width: c, height: c, borderWidth: 0.7, borderColor: K.encre, alignItems: 'center', justifyContent: 'center', backgroundColor: (i + y) % 2 ? '#fff' : K[teinte] }}>
                      <Text style={{ fontSize: 14, fontWeight: 700, lineHeight: 1 }}>{x}</Text>
                    </View>
                  ))}
                </View>
              ))}
            </View>
            <View style={{ width: 260, flexDirection: 'row', flexWrap: 'wrap', gap: 14, rowGap: 12 }}>
              {decouper(e.coordonnees, e.coupures).map((m, i) => (
                <View key={i} style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
                  {m.map((k, j) => (
                    <View key={j} style={{ width: 27, alignItems: 'center' }}>
                      <Text style={{ fontSize: 11.5, lineHeight: 1.2 }}>{k}</Text>
                      <View style={{ width: 22, height: 22, borderBottomWidth: 1.4, borderBottomColor: K.encre }} />
                    </View>
                  ))}
                </View>
              ))}
            </View>
          </View>
        </View>
      );
    }
    case 'cesar': {
      const alpha = [...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'];
      return (
        <View style={{ alignItems: 'center' }}>
          <Consigne>{`Code de César : chaque lettre a avancé de ${e.decalage} ${e.decalage > 1 ? 'rangs' : 'rang'}. Faites-la reculer !`}</Consigne>
          <Text style={{ fontFamily: 'Titre', fontSize: e.texte.length > 20 ? 23 : 28, letterSpacing: 3, textAlign: 'center', lineHeight: 1.2, marginVertical: 8 }}>{e.texte}</Text>
          <View style={{ marginBottom: 14, marginTop: 4 }}><Cases longueurs={e.texte.split(' ').map((m) => m.length)} c={e.texte.length > 20 ? 18 : 22} /></View>
          <View style={{ flexDirection: 'row', borderWidth: 1, borderColor: K.encre, borderRadius: 4 }}>
            {alpha.map((c, i) => (
              <Text key={c} style={{ width: 18, textAlign: 'center', fontSize: 11.5, paddingVertical: 3, backgroundColor: i % 2 ? '#fff' : K[teinte] }}>{c}</Text>
            ))}
          </View>
          <Text style={{ fontSize: 10, marginTop: 5 }}>{`Exemple : ${alpha[e.decalage]} devient A, ${alpha[e.decalage + 1]} devient B.`}</Text>
        </View>
      );
    }
    case 'morse':
      return (
        <View style={{ alignItems: 'center' }}>
          <Consigne>Message en morse ! Chaque case cache une lettre.</Consigne>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 14, rowGap: 10, marginBottom: 14 }}>
            {e.mots.map((m, i) => (
              <View key={i} style={{ flexDirection: 'row' }}>
                {m.map((k, j) => (
                  <View key={j} style={{ width: 50, borderWidth: 1.2, borderColor: K.encre, borderLeftWidth: j ? 0 : 1.2, alignItems: 'center', paddingTop: 7 }}>
                    <Code k={k} p={1.05} />
                    <View style={{ height: 26 }} />
                  </View>
                ))}
              </View>
            ))}
          </View>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', width: 466, backgroundColor: K[teinte], borderRadius: 8, padding: 6 }}>
            {Object.entries(MORSE).map(([c, k]) => (
              <View key={c} style={{ width: 50, flexDirection: 'row', alignItems: 'center', gap: 5, paddingVertical: 1.5 }}>
                <Text style={{ fontWeight: 700, fontSize: 11, width: 11, lineHeight: 1.2 }}>{c}</Text>
                <Code k={k} p={0.8} />
              </View>
            ))}
          </View>
        </View>
      );
  }
}

function Code({ k, p = 1 }: { k: string; p?: number }) {
  let x = 0;
  const formes = [...k].map((c) => { const o = { c, x }; x += c === '.' ? 6.5 : 11.5; return o; });
  const w = x - 2;
  return (
    <Svg viewBox={`0 0 ${w} 5`} style={{ width: w * p, height: 5 * p }}>
      {formes.map((o, i) => (o.c === '.'
        ? <Circle key={i} cx={o.x + 2.2} cy={2.5} r={2.2} fill={K.encre} />
        : <Rect key={i} x={o.x} y={0.6} width={9.5} height={3.8} fill={K.encre} />))}
    </Svg>
  );
}
