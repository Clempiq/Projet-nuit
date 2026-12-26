/**
 * Vérifie auprès de Stripe qu'une session de paiement est bien réglée.
 * Variable à définir dans Vercel : STRIPE_SECRET_KEY (clé restreinte, lecture des Checkout Sessions).
 */
export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'GET') return res.status(405).json({ erreur: 'methode' });
  const id = String(req.query.session_id ?? '');
  if (!/^cs_(test|live)_[A-Za-z0-9]{10,200}$/.test(id)) return res.status(400).json({ erreur: 'session' });
  const cle = process.env.STRIPE_SECRET_KEY;
  if (!cle) return res.status(503).json({ erreur: 'configuration' });
  try {
    const r = await fetch(`https://api.stripe.com/v1/checkout/sessions/${id}`, { headers: { Authorization: `Bearer ${cle}` } });
    if (r.status === 404) return res.status(404).json({ paye: false });
    if (!r.ok) return res.status(502).json({ erreur: 'stripe' });
    const s = await r.json();
    return res.status(200).json({ paye: s.payment_status === 'paid' });
  } catch {
    return res.status(502).json({ erreur: 'reseau' });
  }
}
