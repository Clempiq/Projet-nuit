import { describe, expect, it } from 'vitest';
import { CACHETTES, parId } from '../src/contenu/cachettes';
import { UNIVERS } from '../src/contenu/univers';
import type { Niveau } from '../src/contenu/types';
import { creerAlea } from '../src/moteur/alea';
import { creerCalcul, creerCesar, creerBataille, creerLabyrinthe, creerMorse, creerMotsMeles, creerSymboles, creerAnagramme, resoudre, trouver } from '../src/moteur/casse-tetes';
import { assainir, creerChasse, depuisLien, reglagesParDefaut, suggerer, versLien, type Reglages } from '../src/moteur/chasse';
import { capitales, lettres } from '../src/moteur/texte';

const NIVEAUX: Niveau[] = ['petits', 'moyens', 'grands'];
const trier = (s: string) => [...s].sort().join('');

describe('contenu', () => {
  it('a des identifiants uniques et un mot propre', () => {
    expect(parId.size).toBe(CACHETTES.length);
    for (const c of CACHETTES) expect(c.mot, c.id).toMatch(/^[A-Z]+$/);
  });
  it('ne donne jamais la réponse dans la devinette', () => {
    const fautes: string[] = [];
    for (const c of CACHETTES) for (const n of NIVEAUX) {
      const mots = capitales(c.enigmes[n].join(' ')).split(' ');
      const nom = capitales(c.nom).split(' ').filter((m) => m.length > 3 && !['UNE', 'BAIN', 'CUISINE', 'JARDIN', 'VERTE', 'PREFERE', 'MANGER', 'SOCIETE', 'POT', 'CADRE', 'PLACARD', 'TIROIR', 'GOBELET'].includes(m));
      for (const cible of new Set([c.mot, ...nom])) {
        const racine = cible.replace(/(S|X)$/, '');
        if (mots.some((m) => m.replace(/(S|X)$/, '') === racine)) fautes.push(`${c.id}/${n} : ${cible}`);
      }
    }
    expect(fautes).toEqual([]);
  });
  it('a deux à cinq vers par devinette, sans tiret cadratin', () => {
    for (const c of CACHETTES) for (const n of NIVEAUX) {
      expect(c.enigmes[n].length, `${c.id}/${n}`).toBeGreaterThanOrEqual(2);
      expect(c.enigmes[n].length).toBeLessThanOrEqual(n === 'petits' ? 2 : 4);
      expect(c.enigmes[n].join('')).not.toContain('—');
    }
  });
  it('a des univers complets', () => {
    for (const u of UNIVERS) {
      expect(u.narrations.length).toBe(12);
      expect(new Set(u.narrations).size).toBe(12);
      expect(u.defis.length).toBeGreaterThanOrEqual(6);
      for (const m of u.mots) expect(m).toMatch(/^[A-Z]+$/);
    }
  });
});

describe('casse-têtes', () => {
  it('labyrinthe : une seule sortie accessible', () => {
    for (let g = 0; g < 300; g++) {
      const r = creerAlea(g);
      const [w, h] = [[12, 6], [20, 9], [28, 12]][g % 3];
      const bonne = g % 3;
      const laby = creerLabyrinthe(r, w, h, 3, bonne);
      expect(resoudre({ type: 'labyrinthe', laby, bonne, sorties: [0, 1, 2].map((i) => ({ id: String(i), nom: '' })) })).toBe(String(bonne));
    }
  });
  it('mots mêlés : les lettres restantes donnent le message, pour toute cachette et tout univers', () => {
    let echecs = 0, total = 0;
    for (const u of UNIVERS) for (const c of CACHETTES) {
      const dur = c.id.length % 2 === 0;
      const m = dur && lettres(c.ou).length <= 16 ? c.ou : c.mot;
      total++;
      const g = creerMotsMeles(creerAlea(c.id.length * 31 + u.id.length), m, u.mots, dur);
      if (!g) { echecs++; continue; }
      expect(resoudre({ type: 'motsmeles', ...g, longueurs: [] })).toBe(lettres(m));
      for (const mot of g.mots) expect(trouver(g.grille, mot).length).toBe(1);
    }
    expect(echecs / total).toBeLessThan(0.03);
  }, 120000);
  it('codes : chaque message se décode', () => {
    CACHETTES.forEach((c, i) => {
      const r = creerAlea(i);
      const m = lettres(c.ou);
      expect(resoudre(creerSymboles(r, c.ou))).toBe(m);
      expect(resoudre(creerCesar(r, c.ou))).toBe(m);
      expect(resoudre(creerMorse(c.ou))).toBe(m);
      expect(resoudre(creerBataille(r, c.ou))).toBe(m);
      expect(resoudre(creerCalcul(r, c.mot, false)), c.mot).toBe(c.mot);
      expect(resoudre(creerCalcul(r, c.mot, true))).toBe(c.mot);
      expect(trier(resoudre(creerAnagramme(r, c.mot))!)).toBe(trier(c.mot));
    });
  });
});

describe('chasse complète', () => {
  const base = (o: Partial<Reglages>): Reglages => ({ ...reglagesParDefaut(), prenom: 'Léa', ...o });
  const toutes = ['cuisine', 'salon', 'chambre', 'bain', 'entree', 'garage', 'jardin'];

  it('la chaîne de cartes mène au trésor, et chaque énigme désigne la bonne cachette', () => {
    for (let g = 0; g < 240; g++) {
      const niveau = NIVEAUX[g % 3];
      const n = 3 + (g % 10);
      const s = suggerer(g, n, toutes);
      const reg = base({ niveau, univers: UNIVERS[g % 9].id, ...s, graine: g, formule: 'grande', equipes: g % 2 ? 2 : 1 });
      const ch = creerChasse(reg);
      expect(ch.parcours.length).toBe(reg.equipes);
      for (const p of ch.parcours) {
        expect(p.cartes[0].pose).toBeNull();
        expect(p.cartes.at(-1)!.cible.id).toBe(s.tresor);
        expect(new Set(p.cartes.map((c) => c.cible.id)).size).toBe(p.cartes.length);
        p.cartes.forEach((c, i) => {
          if (i) expect(c.pose!.id).toBe(p.cartes[i - 1].cible.id);
          const sol = resoudre(c.enigme);
          if (sol === null) return;
          const possibles = [c.cible.id, lettres(c.cible.mot), lettres(c.cible.ou)];
          if (c.enigme.type === 'anagramme') expect(trier(sol)).toBe(trier(c.cible.mot));
          else if (c.enigme.type === 'voyelles') expect(possibles.map((x) => x.replace(/[AEIOUY]/g, '_'))).toContain(sol);
          else expect(possibles, c.enigme.type).toContain(sol);
        });
      }
    }
  }, 60000);

  it('deux équipes ne se croisent pas et le jardin reste groupé', () => {
    const reg = base({ cachettes: ['frigo', 'lit', 'canape', 'baignoire', 'arbre', 'banc', 'lettres'], tresor: 'armoire', equipes: 2, formule: 'grande' });
    const [a, b] = creerChasse(reg).parcours;
    expect(a.cartes.slice(0, -1).filter((c, i) => c.cible.id === b.cartes[i].cible.id).length).toBeLessThanOrEqual(1);
    for (const p of [a, b]) {
      const d = p.cartes.map((c) => c.cible.piece === 'jardin').join('');
      expect(d.match(/falsetrue/g)!.length).toBe(1);
    }
  });

  it('accepte une cachette personnalisée à tous les niveaux', () => {
    for (const niveau of NIVEAUX) for (const formule of ['petite', 'grande'] as const) {
      const reg = base({ niveau, formule, perso: [{ id: 'perso-1', nom: 'la niche de Rex', ou: 'dans la niche de Rex' }], cachettes: ['perso-1', 'lit', 'frigo'], tresor: 'canape' });
      const c = creerChasse(reg).parcours[0].cartes.find((x) => x.cible.id === 'perso-1')!;
      expect(c.enigme).toBeTruthy();
      expect(c.enigme.type).not.toBe('devinette');
    }
  });

  it('même graine, même chasse ; changer une énigme ne change que celle-là', () => {
    const reg = base({ ...suggerer(4, 8, toutes), graine: 4, formule: 'grande' });
    expect(creerChasse(reg)).toEqual(creerChasse(reg));
    const avant = creerChasse(reg).parcours[0].cartes;
    const cle = avant[avant.length - 1].cle;
    const apres = creerChasse({ ...reg, retouches: { [cle]: { tour: 1 } } }).parcours[0].cartes;
    expect(apres.at(-1)!.enigme).not.toEqual(avant.at(-1)!.enigme);
    expect(apres.slice(0, -1)).toEqual(avant.slice(0, -1));
  });

  it('le lien de partage est fidèle et résiste aux données abîmées', () => {
    const reg = base({ ...suggerer(9, 6, toutes), prenom: 'Zoé & Noël', invites: ['Ana', 'Tom'] });
    expect(depuisLien(versLien(reg))).toEqual(reg);
    expect(depuisLien('n’importe quoi')).toBeNull();
    expect(assainir({ cachettes: ['__proto__', 'frigo', 3], univers: 'x', tresor: {} })!.cachettes).toEqual(['frigo']);
  });
});

import { creerGrille } from '../src/moteur/grille';
import { creerIle } from '../src/moteur/ile';
describe('outils gratuits', () => {
  it('grille libre : tous les mots sont placés et lisibles', () => {
    for (let g = 0; g < 60; g++) {
      const u = UNIVERS[g % 9], sens = (['facile', 'moyen', 'difficile'] as const)[g % 3];
      const x = creerGrille(creerAlea(g), u.mots, sens)!;
      expect(x.mots.length).toBe(u.mots.length);
      x.cases.forEach((c, i) => expect(c.map(([a, b]) => x.grille[b][a]).join('')).toBe(x.mots[i]));
    }
    expect(creerGrille(creerAlea(1), [], 'facile')).toBeNull();
    expect(creerGrille(creerAlea(1), Array.from({ length: 30 }, (_, i) => 'ANTICONSTITUTION'.slice(0, 16 - (i % 9)) + 'ABCDEFGHIJKLMNOPQRSTUVWXYZABCD'[i]), 'moyen')).toBeTruthy();
  });
  it('île : la croix et les repères restent dans le cadre', () => {
    for (let g = 0; g < 200; g++) {
      const i = creerIle(creerAlea(g));
      for (const p of [...i.reperes, i.croix]) { expect(p.x).toBeGreaterThan(100); expect(p.x).toBeLessThan(860); expect(p.y).toBeGreaterThan(60); expect(p.y).toBeLessThan(600); }
      expect(i.contour).not.toContain('NaN'); expect(i.sentier).not.toContain('NaN');
    }
  });
});
describe('photos', () => {
  const photo = { image: 'data:image/jpeg;base64,AAAA', ratio: 1.5 };
  it('la photo devient l’énigme, reste après rechargement et ne part pas dans le lien', () => {
    const reg = { ...reglagesParDefaut(), cachettes: ['frigo', 'lit'], tresor: 'canape', formule: 'grande' as const, retouches: { '0-lit': { photo } } };
    expect(creerChasse(reg).parcours[0].cartes.find((c) => c.cible.id === 'lit')!.enigme.type).toBe('photo');
    expect(assainir(JSON.parse(JSON.stringify(reg)))!.retouches['0-lit'].photo).toEqual(photo);
    expect(JSON.stringify(depuisLien(versLien(reg)))).not.toContain('base64');
    expect(assainir({ ...reg, retouches: { '0-lit': { photo: { image: 'https://pirate.example/x.jpg', ratio: 1 } } } })!.retouches['0-lit'].photo).toBeUndefined();
  });
});

import { CACHETTES_EN } from '../src/contenu/cachettes';
import { WORLDS } from '../src/contenu/en/univers';
describe('anglais', () => {
  it('couvre toutes les cachettes et tous les univers, sans donner la réponse', () => {
    expect(CACHETTES_EN.map((c) => c.id)).toEqual(CACHETTES.map((c) => c.id));
    expect(WORLDS.map((u) => u.id)).toEqual(UNIVERS.map((u) => u.id));
    const fautes: string[] = [];
    for (const c of CACHETTES_EN) {
      expect(c.mot).toMatch(/^[A-Z]+$/);
      for (const n of NIVEAUX) {
        expect(c.enigmes[n].length, `${c.id}/${n}`).toBe(n === 'petits' ? 2 : 4);
        const mots = capitales(c.enigmes[n].join(' ')).split(' ');
        const nom = capitales(c.nom).split(' ').filter((m) => m.length > 3 && !['YOUR', 'BATH', 'KITCHEN', 'BATHROOM', 'GARDEN', 'YARD', 'FRONT', 'DINNER', 'FAVORITE', 'FAVOURITE', 'BOARD', 'SCHOOL', 'BEAR', 'DRAWER', 'FRAME', 'SHELF', 'BASKET', 'MACHINE', 'WASHING', 'CLEANER', 'TOILET', 'WATERING', 'CONTROL', 'PANS', 'POTS', 'BOWL', 'RACK'].includes(m));
        for (const x of new Set([c.mot, ...nom])) if (mots.some((m) => m.replace(/S$/, '') === x.replace(/S$/, ''))) fautes.push(`${c.id}/${n}: ${x}`);
      }
    }
    expect(fautes).toEqual([]);
    for (const u of WORLDS) { expect(new Set(u.narrations).size).toBe(12); expect(u.defis.length).toBe(6); for (const m of u.mots) expect(m).toMatch(/^[A-Z]+$/); }
  });
  it('une chasse anglaise se résout de bout en bout', () => {
    for (let g = 0; g < 120; g++) {
      const s = suggerer(g, 4 + (g % 8), ['cuisine', 'salon', 'chambre', 'bain', 'entree', 'garage', 'jardin']);
      const ch = creerChasse({ ...reglagesParDefaut('en'), ...s, graine: g, niveau: NIVEAUX[g % 3], univers: WORLDS[g % 9].id, formule: 'grande', equipes: g % 2 ? 2 : 1 });
      for (const p of ch.parcours) for (const c of p.cartes) {
        const sol = resoudre(c.enigme);
        if (sol === null) continue;
        const ok = [c.cible.id, lettres(c.cible.mot), lettres(c.cible.ou)];
        if (c.enigme.type === 'anagramme') expect(trier(sol)).toBe(trier(c.cible.mot));
        else if (c.enigme.type === 'voyelles') expect(ok.map((x) => x.replace(/[AEIOUY]/g, '_'))).toContain(sol);
        else expect(ok).toContain(sol);
      }
    }
  }, 60000);
});
