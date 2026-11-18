/**
 * La porte du Worker : `/ws` pour le canal, `/health` pour la santé.
 *
 * Un Durable Object par salon, nommé par son code (`idFromName(code)`) : tous
 * les téléphones d'un même salon arrivent au même objet, où qu'ils soient.
 * Pour créer, la porte tire un code et demande à l'objet de ce nom s'il est
 * libre ; s'il est déjà pris (409), elle en tire un autre.
 *
 * Les origines (`ORIGINES`) : une bascule WebSocket n'est pas soumise au
 * CORS, on refuse donc les pages qui ne sont pas les nôtres. Une demande
 * sans `Origin` (un script) passe : la sécurité est au salon, qui ne croit
 * rien de ce qu'on lui dit.
 */

import { CHEMIN_CANAL, genererCode, normaliserCode, type MessageServeur } from '@undertom/server';

export interface Env {
  SALON: DurableObjectNamespace;
  ORIGINES?: string;
}

export const ESSAIS_CODE = 8;

export function origineAdmise(origine: string | null, liste: string | undefined): boolean {
  const permises = (liste ?? '')
    .split(',')
    .map((x) => x.trim().replace(/\/+$/, ''))
    .filter(Boolean);
  if (permises.length === 0 || origine === null) return true;
  return permises.includes('*') || permises.includes(origine);
}

/** Ouvre puis referme aussitôt un WebSocket avec un message : le navigateur ne lit pas les statuts HTTP d'une bascule. */
export type Refuser = (m: MessageServeur) => Response;

export function refuserEnWebSocket(m: MessageServeur): Response {
  const paire = new WebSocketPair();
  const [client, serveur] = [paire[0], paire[1]];
  serveur.accept();
  serveur.send(JSON.stringify(m));
  serveur.close(1000, 'refus');
  return new Response(null, { status: 101, webSocket: client });
}

export async function porte(
  req: Request,
  env: Env,
  outils: { refuser?: Refuser; aleatoire?: () => number } = {},
): Promise<Response> {
  const refuser = outils.refuser ?? refuserEnWebSocket;
  const url = new URL(req.url);
  if (url.pathname === '/health') {
    return Response.json({ ok: true, salon: 'undertom' }, { headers: { 'access-control-allow-origin': '*' } });
  }
  if (url.pathname !== CHEMIN_CANAL) return new Response('Rien ici. Le salon écoute sur /ws.', { status: 404 });
  if (!origineAdmise(req.headers.get('Origin'), env.ORIGINES)) return new Response('Origine refusée', { status: 403 });
  if (req.headers.get('Upgrade')?.toLowerCase() !== 'websocket') {
    return new Response('Ce point d’entrée attend une connexion WebSocket', { status: 426 });
  }

  if (url.searchParams.has('creer')) {
    for (let i = 0; i < ESSAIS_CODE; i++) {
      const code = genererCode(outils.aleatoire);
      const r = await env.SALON.get(env.SALON.idFromName(code)).fetch(new Request(`https://salon/?creer=1&code=${code}`, req));
      if (r.status !== 409) return r;
    }
    return refuser({ t: 'erreur', code: 'salon-plein', message: 'Le bar est complet ce soir. Réessayez dans un moment.' });
  }

  const code = normaliserCode(url.searchParams.get('code') ?? '');
  if (code === null) {
    return refuser({ t: 'erreur', code: 'salon-inconnu', message: 'Ce code ne ressemble à rien : quatre lettres, comme KZQB.' });
  }
  return env.SALON.get(env.SALON.idFromName(code)).fetch(new Request(`https://salon/?code=${code}`, req));
}
