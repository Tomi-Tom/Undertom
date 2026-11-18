/**
 * Le salon sur un serveur HTTP Node : `/ws` pour le canal, `/health` pour la
 * santé. Sert au développement (Vite relaie `/ws` jusqu'ici) et aux essais de
 * bout en bout. En production, c'est le Worker qui tient ce rôle.
 */

import { createServer, type Server } from 'node:http';

import { WebSocketServer } from 'ws';

import { Hub } from './hub.js';
import { CHEMIN_CANAL, TAILLE_MESSAGE_MAX } from './protocole.js';

export interface ServeurSalon {
  http: Server;
  hub: Hub;
  arreter: () => Promise<void>;
}

export function creerServeur(hub = new Hub()): ServeurSalon {
  const http = createServer((req, res) => {
    const url = new URL(req.url ?? '/', 'http://localhost');
    if (url.pathname === '/health') {
      res.writeHead(200, { 'content-type': 'application/json', 'access-control-allow-origin': '*' });
      res.end(JSON.stringify({ ok: true, salons: hub.salons.size }));
      return;
    }
    res.writeHead(404, { 'content-type': 'text/plain; charset=utf-8' });
    res.end('Rien ici. Le salon écoute sur /ws.');
  });

  const wss = new WebSocketServer({ noServer: true, maxPayload: TAILLE_MESSAGE_MAX * 4 });
  http.on('upgrade', (req, socket, head) => {
    const url = new URL(req.url ?? '/', 'http://localhost');
    if (url.pathname !== CHEMIN_CANAL) {
      socket.destroy();
      return;
    }
    wss.handleUpgrade(req, socket, head, (ws) => {
      const b = hub.brancher(
        {
          envoyer: (t) => {
            if (ws.readyState === ws.OPEN) ws.send(t);
          },
          fermer: () => ws.close(),
        },
        { creer: url.searchParams.has('creer'), code: url.searchParams.get('code') },
      );
      if (!b) return;
      ws.on('message', (data, binaire) => {
        b.recevoir(binaire ? null : data.toString());
      });
      ws.on('close', () => b.fermer());
      ws.on('error', () => undefined);
    });
  });

  const minuterie = setInterval(() => hub.tic(), 1000);
  minuterie.unref();

  return {
    http,
    hub,
    arreter: () =>
      new Promise<void>((ok) => {
        clearInterval(minuterie);
        for (const c of wss.clients) c.terminate();
        wss.close();
        http.close(() => ok());
      }),
  };
}
