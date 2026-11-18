/**
 * Deux façons de jouer, une seule page : la grande salle (un téléphone
 * qu'on se passe, `App`) et le salon privé (chacun le sien, `AppEnLigne`).
 * Une invitation (`?salon=KZQB`) ou une place gardée dans le navigateur
 * mènent droit au salon privé.
 */

import { useState } from 'react';

import { App } from './App.js';
import { adresseCanal, codeInvite } from './en-ligne/adresse.js';
import { AppEnLigne } from './en-ligne/AppEnLigne.js';
import { lirePlace } from './en-ligne/memoire.js';
import './en-ligne/en-ligne.css';

export function Racine() {
  const [enLigne, setEnLigne] = useState(() => codeInvite() !== null || lirePlace() !== null);
  if (enLigne) return <AppEnLigne surQuitter={() => setEnLigne(false)} />;
  return <App surEnLigne={() => setEnLigne(true)} enLigneBientot={adresseCanal() === null} />;
}
