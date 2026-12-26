import { afterEach, describe, expect, it, vi } from 'vitest';
// @ts-expect-error fonction Vercel en JavaScript simple
import handler from '../api/acces.js';

const appeler = async (query: Record<string, string>, method = 'GET') => {
  const r = { code: 0, corps: null as unknown, setHeader() {}, status(c: number) { r.code = c; return r; }, json(j: unknown) { r.corps = j; return r; } };
  await handler({ method, query }, r);
  return r;
};
const ID = 'cs_test_a1B2c3D4e5F6g7H8';
afterEach(() => { vi.unstubAllGlobals(); delete process.env.STRIPE_SECRET_KEY; });

describe('vérification du paiement', () => {
  it('refuse les identifiants mal formés sans appeler Stripe', async () => {
    const f = vi.fn(); vi.stubGlobal('fetch', f); process.env.STRIPE_SECRET_KEY = 'x';
    for (const id of ['', 'abc', 'cs_test_../../v1/customers', `${ID}?a=1`]) expect((await appeler({ session_id: id })).code).toBe(400);
    expect(f).not.toHaveBeenCalled();
  });
  it('répond 503 tant que la clé manque', async () => expect((await appeler({ session_id: ID })).code).toBe(503));
  it('ouvre seulement si Stripe dit « paid »', async () => {
    process.env.STRIPE_SECRET_KEY = 'x';
    for (const [statut, paye] of [['paid', true], ['unpaid', false], ['no_payment_required', false]] as const) {
      vi.stubGlobal('fetch', async () => new Response(JSON.stringify({ payment_status: statut })));
      expect((await appeler({ session_id: ID })).corps).toEqual({ paye });
    }
  });
  it('gère une session inconnue, une erreur Stripe et une panne réseau', async () => {
    process.env.STRIPE_SECRET_KEY = 'x';
    vi.stubGlobal('fetch', async () => new Response('', { status: 404 })); expect((await appeler({ session_id: ID })).code).toBe(404);
    vi.stubGlobal('fetch', async () => new Response('', { status: 401 })); expect((await appeler({ session_id: ID })).code).toBe(502);
    vi.stubGlobal('fetch', async () => { throw new Error('x'); }); expect((await appeler({ session_id: ID })).code).toBe(502);
  });
});
