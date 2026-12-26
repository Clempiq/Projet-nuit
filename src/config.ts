/** Tous les réglages commerciaux au même endroit. Voir LANCEMENT.md. */
const env = import.meta.env;

export const SITE = {
  nom: 'Farfouillo',
  /** Lien de paiement Stripe. Vide : tout est offert (mode lancement). */
  lienPaiement: (env.PUBLIC_LIEN_PAIEMENT ?? '') as string,
  prix: '7,90 €',
  /** Tant que ce n'est pas « oui », les moteurs de recherche ne référencent pas le site. */
  indexable: env.PUBLIC_INDEXABLE === 'oui',
  contact: (env.PUBLIC_CONTACT ?? '') as string,
};
export const PAIEMENT_ACTIF = SITE.lienPaiement !== '';
