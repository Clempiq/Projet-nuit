/** Vignettes des pages du site, tirées de vraies chasses. Demande poppler (pdftoppm). `npm run vignettes` */
import { renderToFile } from '@react-pdf/renderer';
import { execFileSync } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import sharp from 'sharp';
import React from 'react';
import { UNIVERS } from '../src/contenu/univers';
import { WORLDS } from '../src/contenu/en/univers';
import type { Niveau } from '../src/contenu/types';
import { creerChasse, reglagesParDefaut, type Reglages } from '../src/moteur/chasse';
import { Livret } from '../src/pdf/Livret';
import { preparerPolices } from '../src/pdf/base';

preparerPolices(`${process.cwd()}/public/fonts`);
const site = '';
mkdirSync('public/images/apercu', { recursive: true });
mkdirSync('tmp/v', { recursive: true });

const vignettes = async (pdf: string, nom: string, pages: number[], larg: number) => {
  for (const p of pages) {
    execFileSync('pdftoppm', ['-r', '90', '-png', '-f', String(p), '-l', String(p), '-singlefile', pdf, `tmp/v/${nom}-${p}`]);
    await sharp(`tmp/v/${nom}-${p}.png`).resize(larg).webp({ quality: 82 }).toFile(`public/images/apercu/${nom}-${pages.indexOf(p) + 1}.webp`);
  }
};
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
// Version anglaise : une seule chasse d'exemple
{
  const r: Reglages = { ...reglagesParDefaut('en'), prenom: 'Lily', niveau: 'moyens', univers: 'pirates', formule: 'grande', graine: 12, cachettes: ['frigo', 'canape', 'lit', 'chaussures', 'baignoire', 'bibliotheque', 'plante'], tresor: 'jouets' };
  const f = 'tmp/v/en.pdf';
  await renderToFile(<Livret chasse={creerChasse(r)} options={{ site, invitations: true, diplomes: true }} />, f);
  const pages = Number(/Pages:\s+(\d+)/.exec(execFileSync('pdfinfo', [f]).toString())![1]);
  await vignettes(f, 'en', [1, 2, 4, 5, pages - 1, pages], 560);
}
// Vignettes des pages de thèmes anglaises
const NOMS = ['Lily', 'Max', 'Ava', 'Noah', 'Mia', 'Theo', 'Ella', 'Sam', 'Zoe'];
for (const [i, u] of WORLDS.entries()) {
  const r: Reglages = { ...reglagesParDefaut('en'), univers: u.id, prenom: NOMS[i], niveau: exemples[i].niveau!, formule: 'grande', graine: 60 + i, cachettes: ['frigo', 'canape', 'lit', 'chaussures', 'baignoire', 'bibliotheque', 'plante'], tresor: 'jouets' };
  const f = `tmp/v/en-${u.id}.pdf`;
  await renderToFile(<Livret chasse={creerChasse(r)} options={{ site, invitations: true, diplomes: true }} />, f);
  const pages = Number(/Pages:\s+(\d+)/.exec(execFileSync('pdfinfo', [f]).toString())![1]);
  await vignettes(f, `en-${u.id}`, [1, 2, 4, 5, pages - 1, pages], 560);
}
