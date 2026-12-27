import type { UniversId } from '../types';
export const SLUG_EN: Record<UniversId, string> = { pirates: 'pirates', dinosaures: 'dinosaurs', licornes: 'unicorns', espace: 'space', detectives: 'detectives', chevaliers: 'knights', paques: 'easter', halloween: 'halloween', noel: 'christmas' };
/** Page anglaise de chaque thème : /en/pirate-scavenger-hunt */
export const pageEn = (id: UniversId) => `/en/${{ pirates: 'pirate', dinosaures: 'dinosaur', licornes: 'unicorn', espace: 'space', detectives: 'detective', chevaliers: 'knight', paques: 'easter', halloween: 'halloween', noel: 'christmas' }[id]}-scavenger-hunt`;
