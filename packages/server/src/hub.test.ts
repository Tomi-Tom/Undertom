import { describe, expect, it } from 'vitest';
import WebSocket from 'ws';

import { Garde, RAFALE_MAX, REFUS_AVANT_FERMETURE } from './garde.js';
import { Hub, SALON_VIDE_MS } from './hub.js';
import { creerServeur } from './noeud.js';
import { TAILLE_MESSAGE_MAX, type MessageServeur } from './protocole.js';
import { Horloge } from './essais.js';

describe('la garde', () => {
  it('refuse les messages trop gros, le JSON cassé et les rafales ; ferme qui insiste', () => {
    const h = new Horloge();
    const g = new Garde(h.maintenant);
    expect(g.examiner('x'.repeat(TAILLE_MESSAGE_MAX + 1))).toMatchObject({ ok: false, raison: 'taille' });
    expect(g.examiner('{pas du json')).toMatchObject({ ok: false, raison: 'json' });
    expect(g.examiner(null)).toMatchObject({ ok: false, raison: 'taille' });
    const g2 = new Garde(h.maintenant);
    for (let i = 0; i < RAFALE_MAX; i++) expect(g2.examiner('{"t":"ping"}').ok).toBe(true);
    expect(g2.examiner('{"t":"ping"}')).toMatchObject({ ok: false, raison: 'debit' });
    h.avancer(1000);
    expect(g2.examiner('{"t":"ping"}').ok).toBe(true);
    let dernier = g2.examiner('{}');
    for (let i = 0; i < REFUS_AVANT_FERMETURE; i++) dernier = g2.examiner('x'.repeat(9000));
    expect(dernier).toMatchObject({ ok: false, fermer: true });
  });
});

describe('le hub', () => {
  function prise() {
    const recus: MessageServeur[] = [];
    let ferme = false;
    return { recus, get ferme() { return ferme; }, p: { envoyer: (t: string) => recus.push(JSON.parse(t) as MessageServeur), fermer: () => { ferme = true; } } };
  }

  it('crée des salons à codes distincts, refuse un code inconnu, oublie les salons vides', () => {
    const h = new Horloge();
    const hub = new Hub({ maintenant: h.maintenant });
    const a = prise();
    const ba = hub.brancher(a.p, { creer: true, code: null });
    ba?.recevoir(JSON.stringify({ t: 'entrer', nom: 'Alice' }));
    const bienvenue = a.recus.find((m) => m.t === 'bienvenue');
    expect(bienvenue?.t === 'bienvenue' && bienvenue.code).toMatch(/^[A-HJ-NP-Z]{4}$/);
    const code = bienvenue?.t === 'bienvenue' ? bienvenue.code : '';
    const b = prise();
    hub.brancher(b.p, { creer: false, code: code.toLowerCase() })?.recevoir(JSON.stringify({ t: 'entrer', nom: 'Bruno' }));
    expect(b.recus.some((m) => m.t === 'bienvenue')).toBe(true);
    const c = prise();
    expect(hub.brancher(c.p, { creer: false, code: 'ZZZZ' === code ? 'YYYY' : 'ZZZZ' })).toBeNull();
    expect(c.recus[0]).toMatchObject({ t: 'erreur', code: 'salon-inconnu' });
    expect(c.ferme).toBe(true);
    // Un salon créé où personne ne s'assoit est oublié.
    const d = prise();
    const bd = hub.brancher(d.p, { creer: true, code: null });
    bd?.fermer();
    expect(hub.salons.size).toBe(2);
    h.avancer(SALON_VIDE_MS + 1);
    hub.tic();
    expect(hub.salons.size).toBe(1);
  });
});

describe('le serveur Node', () => {
  it('une vraie connexion WebSocket : créer, rejoindre, reprendre', async () => {
    const srv = creerServeur();
    await new Promise<void>((ok) => srv.http.listen(0, '127.0.0.1', () => ok()));
    const adr = srv.http.address();
    const port = typeof adr === 'object' && adr ? adr.port : 0;
    const ouvrir = (q: string) =>
      new Promise<{ ws: WebSocket; recus: MessageServeur[]; attendre: (f: (m: MessageServeur) => boolean) => Promise<MessageServeur> }>((ok) => {
        const ws = new WebSocket(`ws://127.0.0.1:${port}/ws?${q}`);
        const recus: MessageServeur[] = [];
        const attentes: { f: (m: MessageServeur) => boolean; ok: (m: MessageServeur) => void }[] = [];
        ws.on('message', (d) => {
          const m = JSON.parse(d.toString()) as MessageServeur;
          recus.push(m);
          for (const a of [...attentes]) if (a.f(m)) { attentes.splice(attentes.indexOf(a), 1); a.ok(m); }
        });
        const attendre = (f: (m: MessageServeur) => boolean) =>
          new Promise<MessageServeur>((r) => { const deja = recus.find(f); if (deja) r(deja); else attentes.push({ f, ok: r }); });
        ws.on('open', () => ok({ ws, recus, attendre }));
      });
    try {
      const a = await ouvrir('creer=1');
      a.ws.send(JSON.stringify({ t: 'entrer', nom: 'Alice' }));
      const bien = (await a.attendre((m) => m.t === 'bienvenue')) as Extract<MessageServeur, { t: 'bienvenue' }>;
      const b = await ouvrir(`code=${bien.code}`);
      b.ws.send(JSON.stringify({ t: 'entrer', nom: 'Bruno' }));
      await b.attendre((m) => m.t === 'etat' && m.vue.membres.length === 2);
      a.ws.close();
      const a2 = await ouvrir(`code=${bien.code}`);
      a2.ws.send(JSON.stringify({ t: 'entrer', jeton: bien.jeton }));
      const v = await a2.attendre((m) => m.t === 'etat');
      expect(v.t === 'etat' && v.vue.moi).toBe(bien.moi);
      expect(v.t === 'etat' && v.vue.hote).toBe(bien.moi);
      b.ws.close();
      a2.ws.close();
    } finally {
      await srv.arreter();
    }
  });
});
