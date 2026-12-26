/** Fabrique les 27 PDF gratuits avec le même moteur que le site. Lancé avant chaque build. */
import { renderToFile } from '@react-pdf/renderer';
import { mkdirSync, readdirSync, rmSync } from 'node:fs';
import React from 'react';
import { UNIVERS } from '../src/contenu/univers';
import type { Niveau } from '../src/contenu/types';
import { creerChasse, reglagesParDefaut, type Reglages } from '../src/moteur/chasse';
import { Livret } from '../src/pdf/Livret';
import { preparerPolices } from '../src/pdf/base';

const racine = process.cwd();
preparerPolices(`${racine}/public/fonts`);
const site = process.env.PUBLIC_SITE || (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : '');
const AGE: Record<Niveau, string> = { petits: '5-ans', moyens: '8-ans', grands: '10-ans' };
const LIEUX: Record<Niveau, string[]> = {
  petits: ['lit', 'frigo', 'canape', 'baignoire'],
  moyens: ['canape', 'frigo', 'oreiller', 'chaussures'],
  grands: ['frigo', 'armoire', 'canape', 'miroir'],
};
rmSync('public/pdf', { recursive: true, force: true });
mkdirSync('public/pdf', { recursive: true });

let n = 0;
for (const u of UNIVERS) for (const niveau of Object.keys(AGE) as Niveau[]) {
  const r: Reglages = { ...reglagesParDefaut(), niveau, univers: u.id, cachettes: LIEUX[niveau], tresor: 'machine', graine: 100 + n++ };
  await renderToFile(<Livret chasse={creerChasse(r)} options={{ site, invitations: false, diplomes: false }} />, `public/pdf/chasse-au-tresor-${u.id}-${AGE[niveau]}.pdf`);
}
console.log(readdirSync('public/pdf').length, 'PDF gratuits');
