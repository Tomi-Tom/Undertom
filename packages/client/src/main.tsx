import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

import '@tombp/arcade/arcade.css';

/* Les polices du speakeasy, auto-hébergées, en sous-ensemble latin :
   Limelight pour l'enseigne et les noms (le seul « cri » de chaque écran),
   Bodoni Moda italique pour la voix du lieu, Josefin Sans pour l'interface,
   Poiret One pour les petits chiffres gravés. */
import '@fontsource/limelight/latin-400.css';
import '@fontsource/poiret-one/latin-400.css';
import '@fontsource-variable/bodoni-moda/opsz-italic.css';
import '@fontsource-variable/josefin-sans/wght.css';

import { Racine } from './Racine.js';
import { armerSons } from './lib/sons.js';
import './styles.css';
import './styles-finition.css';
import './poche/poche.css';

const racine = document.getElementById('root');
if (racine === null) throw new Error('Point de montage introuvable : #root');

// Aucun son ni téléchargement avant le premier geste : il ouvre le contexte.
armerSons();

createRoot(racine).render(
  <StrictMode>
    <Racine />
  </StrictMode>,
);
