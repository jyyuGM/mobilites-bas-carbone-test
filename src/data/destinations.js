// ============================================================
//  src/data/destinations.js — les écoles partenaires
//  ⚠️ Exemples à adapter à tes vraies écoles partenaires.
//  "nom" doit être IDENTIQUE au champ "destination" dans trajets.js
// ============================================================

// Point de départ (affiché sur la carte)
export const DEPART = { nom: "Nancy", lat: 48.6921, lng: 6.1844 };

export const DESTINATIONS = [
  { id: "lulea",       nom: "Luleå",       ecole: "Luleå University of Technology", pays: "Suède",    lat: 65.5848, lng: 22.1547, distance_km: 2100 },
  { id: "barcelone",   nom: "Barcelone",   ecole: "Universitat Politècnica de Catalunya", pays: "Espagne",  lat: 41.3874, lng: 2.1686,  distance_km: 900 },
  { id: "turin",       nom: "Turin",       ecole: "Politecnico di Torino",          pays: "Italie",   lat: 45.0703, lng: 7.6869,  distance_km: 450 },
  { id: "sarrebruck",  nom: "Sarrebruck",  ecole: "Universität des Saarlandes",     pays: "Allemagne", lat: 49.2402, lng: 6.9969,  distance_km: 120 },
  { id: "lisbonne",    nom: "Lisbonne",    ecole: "Instituto Superior Técnico",     pays: "Portugal", lat: 38.7223, lng: -9.1393, distance_km: 1600 },
  { id: "cracovie",    nom: "Cracovie",    ecole: "AGH University of Krakow",       pays: "Pologne",  lat: 50.0647, lng: 19.945,  distance_km: 1100 },
];