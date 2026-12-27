import { pdf } from '@react-pdf/renderer';
import type { ReactElement } from 'react';
import { preparerPolices } from './base';
import * as O from './outils';

const sortir = (d: ReactElement) => { preparerPolices('/fonts'); return pdf(d as Parameters<typeof pdf>[0]).toBlob(); };
export const motsMeles = (p: Parameters<typeof O.MotsMeles>[0]) => sortir(<O.MotsMeles {...p} />);
export const labyrinthes = (p: Parameters<typeof O.Labyrinthes>[0]) => sortir(<O.Labyrinthes {...p} />);
export const messageCode = (p: Parameters<typeof O.MessageCode>[0]) => sortir(<O.MessageCode {...p} />);
export const invitations = (p: Parameters<typeof O.Invitations>[0]) => sortir(<O.Invitations {...p} />);
export const oeufs = (p: Parameters<typeof O.KitOeufs>[0]) => sortir(<O.KitOeufs {...p} />);
export const carte = (p: Parameters<typeof O.CarteTresor>[0]) => sortir(<O.CarteTresor {...p} />);
