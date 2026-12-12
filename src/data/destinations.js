// ============================================================
//  src/data/destinations.js — les écoles partenaires
//  "nom" doit être IDENTIQUE au champ "destination" dans trajets.js
// ============================================================

// Point de départ (affiché sur la carte)
export const DEPART = { nom: "Nancy", lat: 48.6921, lng: 6.1844 };

export const DESTINATIONS = [
  { id: "lulea",      nom: "Luleå",      ecole: "Luleå Tekniska Universitet",           pays: "Suède",     lat: 65.5848, lng: 22.1547, distance_km: 2100 },
  { id: "barcelone",  nom: "Barcelone",  ecole: "Universitat Politècnica de Catalunya", pays: "Espagne",   lat: 41.3874, lng: 2.1686,  distance_km: 900 },
  { id: "valence",    nom: "Valence",    ecole: "Universitat Politècnica de València",  pays: "Espagne",   lat: 39.4699, lng: -0.3763, distance_km: 1100 },
  { id: "sarrebruck", nom: "Sarrebruck", ecole: "Universität des Saarlandes",           pays: "Allemagne", lat: 49.2402, lng: 6.9969,  distance_km: 120 },
  { id: "bruxelles",  nom: "Bruxelles",  ecole: "Université Libre de Bruxelles",        pays: "Belgique",  lat: 50.8467, lng: 4.3525,  distance_km: 300 },
  { id: "leoben",     nom: "Leoben",     ecole: "Technical University of Leoben",       pays: "Autriche",  lat: 47.3817, lng: 15.0972, distance_km: 950 },
  { id: "padova",     nom: "Padova",     ecole: "Università degli Studi di Padova",     pays: "Italie",    lat: 45.4064, lng: 11.8768, distance_km: 750 },
];