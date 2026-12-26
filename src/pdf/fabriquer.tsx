import { pdf } from '@react-pdf/renderer';
import type { Chasse } from '../moteur/chasse';
import { preparerPolices } from './base';
import { Livret, type OptionsLivret } from './Livret';

export async function fabriquer(chasse: Chasse, options: OptionsLivret): Promise<Blob> {
  preparerPolices('/fonts');
  return pdf(<Livret chasse={chasse} options={options} />).toBlob();
}
