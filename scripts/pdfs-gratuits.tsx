/** Fabrique les PDF gratuits et leurs vignettes à partir du même moteur que le site. `npm run pdfs` */
import { renderToFile } from '@react-pdf/renderer';
import { execFileSync } from 'node:child_process';
import { mkdirSync, readdirSync, rmSync } from 'node:fs';
import sharp from 'sharp';
import React from 'react';
import { UNIVERS } from '../src/contenu/univers';
import type { Niveau } from '../src/contenu/types';
import { creerChasse, reglagesParDefaut, type Reglages } from '../src/moteur/chasse';
import { Livret } from '../src/pdf/Livret';
import { preparerPolices } from '../src/pdf/base';

const racine = process.cwd();
preparerPolices(`${racine}/public/fonts`);
const site = process.env.PUBLIC_SITE || 'https://farfouillo.vercel.app';
const AGE: Record<Niveau, string> = { petits: '5-ans', moyens: '8-ans', grands: '10-ans' };
const LIEUX: Record<Niveau, string[]> = {
  petits: ['lit', 'frigo', 'canape', 'baignoire'],
  moyens: ['canape', 'frigo', 'oreiller', 'chaussures'],
  grands: ['frigo', 'armoire', 'canape', 'miroir'],
};
rmSync('public/pdf', { recursive: true, force: true });
mkdirSync('public/pdf', { recursive: true });
mkdirSync('public/images/apercu', { recursive: true });
mkdirSync('tmp/v', { recursive: true });

const vignettes = async (pdf: string, nom: string, pages: number[], larg: number) => {
  for (const p of pages) {
    execFileSync('pdftoppm', ['-r', '90', '-png', '-f', String(p), '-l', String(p), '-singlefile', pdf, `tmp/v/${nom}-${p}`]);
    await sharp(`tmp/v/${nom}-${p}.png`).resize(larg).webp({ quality: 82 }).toFile(`public/images/apercu/${nom}-${pages.indexOf(p) + 1}.webp`);
  }
};
let n = 0;
for (const u of UNIVERS) for (const niveau of Object.keys(AGE) as Niveau[]) {
  const r: Reglages = { ...reglagesParDefaut(), niveau, univers: u.id, cachettes: LIEUX[niveau], tresor: 'machine', graine: 100 + n++ };
  await renderToFile(<Livret chasse={creerChasse(r)} options={{ site, invitations: false, diplomes: false }} />, `public/pdf/chasse-au-tresor-${u.id}-${AGE[niveau]}.pdf`);
}
// Vignettes : une vraie grande chasse par univers
const exemples: Partial<Reglages>[] = UNIVERS.map((u, i) => ({
  univers: u.id, prenom: ['Léa', 'Marius', 'Inès', 'Hugo', 'Zoé', 'Gabin', 'Rose', 'Sacha', 'Nina'][i], niveau: (['moyens', 'petits', 'petits', 'moyens', 'grands', 'moyens', 'petits', 'moyens', 'moyens'] as Niveau[])[i],
}));
for (const [i, e] of exemples.entries()) {
  const r: Reglages = { ...reglagesParDefaut(), ...e, formule: 'grande', graine: 40 + i, cachettes: ['frigo', 'canape', 'lit', 'chaussures', 'baignoire', 'bibliotheque', 'plante'], tresor: 'jouets' };
  const f = `tmp/v/${e.univers}.pdf`;
  await renderToFile(<Livret chasse={creerChasse(r)} options={{ site, invitations: true, diplomes: true }} />, f);
  const pages = Number(/Pages:\s+(\d+)/.exec(execFileSync('pdfinfo', [f]).toString())![1]);
  // affiche, carnet, cartes 1-2, cartes 3-4, diplôme, invitations
  await vignettes(f, e.univers!, [1, 2, 4, 5, pages - 1, pages], 560);
}
console.log(readdirSync('public/pdf').length, 'PDF gratuits');
