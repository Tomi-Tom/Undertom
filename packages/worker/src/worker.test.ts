import { describe, expect, it } from 'vitest';

import { TAILLE_MESSAGE_MAX, type MessageServeur } from '@undertom/server';

import { origineAdmise, porte, type Env } from './porte.js';
import { CoeurSalon, OUBLI_MS, type SocketSalon, type StockageSalon } from './salon-do.js';

class StockageMemoire implements StockageSalon {
  m = new Map<string, unknown>();
  alarme: number | null = null;
  async get<T>(c: string) {
    return this.m.get(c) as T | undefined;
  }
  async put(c: string, v: unknown) {
    this.m.set(c, structuredClone(v));
  }
  async deleteAll() {
    this.m.clear();
  }
  async setAlarm(t: number) {
    this.alarme = t;
  }
  async deleteAlarm() {
    this.alarme = null;
  }
}

class FauxSocket implements SocketSalon {
  recus: MessageServeur[] = [];
  ferme = false;
  private ecoutes = new Map<string, ((e: { data?: unknown }) => void)[]>();
  send(d: string) {
    this.recus.push(JSON.parse(d) as MessageServeur);
  }
  close() {
    this.ferme = true;
    for (const f of this.ecoutes.get('close') ?? []) f({});
  }
  addEventListener(t: string, f: (e: { data?: unknown }) => void) {
    this.ecoutes.set(t, [...(this.ecoutes.get(t) ?? []), f]);
  }
  dire(m: unknown) {
    for (const f of this.ecoutes.get('message') ?? []) f({ data: JSON.stringify(m) });
  }
  get vue() {
    const e = [...this.recus].reverse().find((m) => m.t === 'etat');
    if (e?.t !== 'etat') throw new Error('pas de vue');
    return e.vue;
  }
}

describe('le cœur du Durable Object', () => {
  it('un salon par objet : créer une fois, rejoindre, refuser si rien n’existe', async () => {
    const st = new StockageMemoire();
    const c = new CoeurSalon(st);
    const vide = new FauxSocket();
    c.brancher(vide);
    expect(vide.recus[0]).toMatchObject({ t: 'erreur', code: 'salon-inconnu' });
    expect(vide.ferme).toBe(true);
    expect(await c.creer('KZQB')).toBe(true);
    expect(await c.creer('KZQB')).toBe(false);
    const a = new FauxSocket();
    c.brancher(a);
    a.dire({ t: 'entrer', nom: 'Alice' });
    expect(a.vue.code).toBe('KZQB');
    expect((st.m.get('etat') as { sieges: unknown[] }).sieges).toHaveLength(1);
    a.close();
  });

  it('l’objet évincé se réveille avec son salon ; le jeton rend la place', async () => {
    const st = new StockageMemoire();
    const c = new CoeurSalon(st);
    await c.creer('ABCD');
    const a = new FauxSocket();
    c.brancher(a);
    a.dire({ t: 'entrer', nom: 'Alice' });
    const bien = a.recus.find((m) => m.t === 'bienvenue');
    a.close();
    expect(st.alarme).not.toBeNull();
    const reveil = new CoeurSalon(st);
    await reveil.charger();
    const a2 = new FauxSocket();
    reveil.brancher(a2);
    a2.dire({ t: 'entrer', jeton: bien?.t === 'bienvenue' ? bien.jeton : '' });
    expect(a2.vue.membres[0]?.nom).toBe('Alice');
    expect(st.alarme).toBeNull();
    a2.close();
  });

  it('l’alarme oublie un salon resté vide', async () => {
    let t = 1000;
    const st = new StockageMemoire();
    const c = new CoeurSalon(st, () => t);
    await c.creer('ABCD');
    const a = new FauxSocket();
    c.brancher(a);
    a.close();
    expect(st.alarme).toBe(1000 + OUBLI_MS);
    t += OUBLI_MS;
    await c.alarme();
    expect(c.salon).toBeNull();
    expect(st.m.size).toBe(0);
  });

  it('les messages trop gros ou en rafale sont refusés', async () => {
    const c = new CoeurSalon(new StockageMemoire(), () => 0);
    await c.creer('ABCD');
    const a = new FauxSocket();
    c.brancher(a);
    a.dire({ t: 'entrer', nom: 'x'.repeat(TAILLE_MESSAGE_MAX + 1) });
    expect(a.recus.at(-1)).toMatchObject({ t: 'erreur', code: 'message' });
    for (let i = 0; i < 20; i++) a.dire({ t: 'ping' });
    expect(a.recus.some((m) => m.t === 'erreur' && m.code === 'debit')).toBe(true);
    a.close();
  });
});

describe('la porte', () => {
  function espace(pris: Set<string>) {
    const appels: string[] = [];
    const env: Env = {
      ORIGINES: 'https://undertom.vercel.app',
      SALON: {
        idFromName: (n: string) => n,
        get: (id: string) => ({
          fetch: async (req: Request) => {
            appels.push(req.url);
            const u = new URL(req.url);
            if (u.searchParams.get('creer') === '1' && pris.has(id)) return new Response('pris', { status: 409 });
            pris.add(id);
            return new Response(`salon ${id}`, { status: 200 });
          },
        }),
      } as unknown as DurableObjectNamespace,
    };
    return { env, appels };
  }
  const ws = (q: string, origine = 'https://undertom.vercel.app') =>
    new Request(`https://undertom-salon.exemple.workers.dev/ws${q}`, { headers: { Upgrade: 'websocket', Origin: origine } });

  it('crée en tirant un autre code tant que le code est pris', async () => {
    const tirages = [0, 0, 0, 0, 0.5, 0.5, 0.5, 0.5];
    let i = 0;
    const { env, appels } = espace(new Set(['AAAA']));
    const r = await porte(ws('?creer=1'), env, { aleatoire: () => tirages[i++ % tirages.length] as number });
    expect(await r.text()).toBe('salon NNNN');
    expect(appels).toHaveLength(2);
  });

  it('rejoint par code (casse ignorée), refuse un code malformé, une autre origine, une requête simple', async () => {
    const { env } = espace(new Set());
    expect(await (await porte(ws('?code=kzqb'), env)).text()).toBe('salon KZQB');
    let refus: MessageServeur | null = null;
    await porte(ws('?code=O0'), env, { refuser: (m) => ((refus = m), new Response('refus')) });
    expect(refus).toMatchObject({ code: 'salon-inconnu' });
    expect((await porte(ws('?code=KZQB', 'https://pirate.example'), env)).status).toBe(403);
    expect((await porte(new Request('https://x/ws?code=KZQB'), env)).status).toBe(426);
    expect((await porte(new Request('https://x/health'), env)).status).toBe(200);
    expect((await porte(new Request('https://x/ailleurs'), env)).status).toBe(404);
  });

  it('origines : liste vide ou requête sans Origin passent', () => {
    expect(origineAdmise(null, 'https://a.fr')).toBe(true);
    expect(origineAdmise('https://b.fr', '')).toBe(true);
    expect(origineAdmise('https://b.fr', 'https://a.fr/')).toBe(false);
    expect(origineAdmise('https://a.fr', 'https://a.fr/')).toBe(true);
  });
});
