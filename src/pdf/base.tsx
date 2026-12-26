import { Font, G, Path, StyleSheet, Svg, Text, View } from '@react-pdf/renderer';
import type { ReactNode } from 'react';
import { DECALAGE, ENCRES, TRAIT, type Dessin, type Encre } from '../dessins/outils';
import type { UniversId } from '../contenu/types';

let pretes = false;
/** base : « /fonts » dans le navigateur, chemin du dossier côté Node. */
export function preparerPolices(base: string) {
  if (pretes) return;
  pretes = true;
  Font.register({ family: 'Titre', src: `${base}/BagelFatOne.ttf` });
  Font.register({ family: 'Lecture', fonts: [{ src: `${base}/Andika-Regular.ttf` }, { src: `${base}/Andika-Bold.ttf`, fontWeight: 700 }] });
  Font.registerHyphenationCallback((m) => [m]);
}

export const A4 = { l: 595.28, h: 841.89 };
export const DEMI = A4.h / 2;
export const K = ENCRES;

/** Couleur de l'équipe 1, puis de l'équipe 2. Des teintes claires : le texte bleu nuit reste lisible et l'imprimante respire. */
export const TEINTES: Record<UniversId, [Encre, Encre]> = {
  pirates: ['soleil', 'ciel'], dinosaures: ['menthe', 'soleil'], licornes: ['rose', 'soleil'], espace: ['ciel', 'soleil'],
  detectives: ['soleil', 'rose'], chevaliers: ['soleil', 'menthe'], paques: ['menthe', 'rose'], halloween: ['soleil', 'menthe'], noel: ['menthe', 'rose'],
};

export const s = StyleSheet.create({
  page: { fontFamily: 'Lecture', color: K.encre, fontSize: 11.5, lineHeight: 1.4, backgroundColor: '#fff' },
  titre: { fontFamily: 'Titre', lineHeight: 1.05 },
  marge: { paddingHorizontal: 42, paddingVertical: 38 },
  pied: { position: 'absolute', bottom: 16, left: 42, right: 42, fontSize: 8, textAlign: 'center', color: '#5A6388' },
});

export function DessinPdf({ dessin, taille, hauteur, cadre = '0 0 100 100', ombre = false, style }: {
  dessin: Dessin; taille: number; hauteur?: number; cadre?: string; ombre?: boolean; style?: object;
}) {
  return (
    <Svg viewBox={cadre} style={{ width: taille, height: hauteur ?? taille, ...style }}>
      {ombre
        ? dessin.map((f, i) => (
          <Path key={i} d={f.d} fill={f.m === 'l' && !f.d.includes('Z') ? 'none' : K.encre} stroke={K.encre} strokeWidth={f.e ?? TRAIT} strokeLineCap="round" strokeLineJoin="round" />
        ))
        : dessin.map((f, i) => (
          <G key={i}>
            {f.m === 'b' ? <Path d={f.d} fill={K.papier} /> : null}
            {f.m === 'b' ? <G transform={`translate(${DECALAGE}, ${DECALAGE})`}><Path d={f.d} fill={K[f.c!]} /></G> : null}
            {f.m === 'f' ? <Path d={f.d} fill={K[f.c!]} /> : null}
            {f.m !== 'f' ? <Path d={f.d} fill="none" stroke={K.encre} strokeWidth={f.e ?? TRAIT} strokeLineCap="round" strokeLineJoin="round" /> : null}
          </G>
        ))}
    </Svg>
  );
}

export function Pastille({ n, fond, taille = 46 }: { n: ReactNode; fond: Encre; taille?: number }) {
  return (
    <View style={{ width: taille, height: taille, borderRadius: taille / 2, backgroundColor: K[fond], borderWidth: 2, borderColor: K.encre, alignItems: 'center', justifyContent: 'center' }}>
      <Text style={{ fontFamily: 'Titre', fontSize: taille * 0.5, lineHeight: 1, marginBottom: taille * 0.1 }}>{n}</Text>
    </View>
  );
}

export function Ciseaux({ y }: { y: number }) {
  return (
    <View fixed style={{ position: 'absolute', top: y, left: 0, right: 0, borderTopWidth: 0.8, borderTopColor: '#9AA3C2', borderStyle: 'dashed' }} />
  );
}
