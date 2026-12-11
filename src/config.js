// ============================================================
//  src/config.js — tous les réglages du site au même endroit
// ============================================================

// ---------- 1) COULEURS ----------
// "eco" = la palette verte du site (utilisée dans Tailwind : bg-eco-600, etc.)
export const COULEURS = {
  eco: {
    50: "#f0fdf4", 100: "#dcfce7", 200: "#bbf7d0", 300: "#86efac",
    400: "#4ade80", 500: "#22c55e", 600: "#16a34a", 700: "#15803d",
    800: "#166534", 900: "#14532d",
  },
  // Couleurs de la carte
  depart: "#0f172a",          // Nancy
  marqueur: "#16a34a",        // écoles partenaires
  marqueurChoisi: "#f59e0b",  // école sélectionnée
  // Couleurs des barres du graphique
  graphique: { prix: "#0ea5e9", duree: "#8b5cf6", co2: "#16a34a" },
};

// ---------- 2) TEXTES DU SITE ----------
export const TEXTES = {
  titreSite: "Guide des mobilités bas carbone",
  sousTitre:
    "Comment rejoindre nos écoles partenaires depuis Nancy ? Les retours d'élèves de l'EEIGM déjà partis en mobilité, pour voyager malin et léger en carbone.",
  avertissementDonnees:
    "Les trajets affichés sont des EXEMPLES FICTIFS, en attendant les vraies réponses du sondage.",
  invitation: "Clique sur un marqueur de la carte ou choisis une destination ci-dessous.",
  aucunResultatTitre: "Oups, aucun trajet ne passe tous ces filtres",
  aucunResultatTexte:
    "Tes critères sont peut-être un peu stricts : le meilleur trajet est parfois un peu plus long ou un peu plus cher. Essaie d'élargir un curseur pour voir revenir des options.",
  piedDePage: "Projet étudiant EEIGM – Nancy. Carte © les contributeurs d'OpenStreetMap.",
};

// ---------- 3) POIDS PAR DÉFAUT DU SCORE DE COMPROMIS ----------
// Échelle de 0 à 10 : plus c'est haut, plus le critère compte.
export const POIDS_DEFAUT = { prix: 4, duree: 3, co2: 5 };

// ---------- 4) FACTEURS D'ÉMISSION (kg CO₂e par km et par passager) ----------
// Ordres de grandeur inspirés de la Base Empreinte® de l'ADEME.
// ⚠️ Valeurs arrondies : vérifie-les sur https://base-empreinte.ademe.fr avant publication.
export const FACTEURS_EMISSION = {
  train: 0.006,       // train (mix TGV / trains européens)
  bus: 0.029,         // autocar
  avion: 0.187,       // avion moyen-courrier
  voiture: 0.218,     // voiture thermique, 1 seule personne
  covoiturage: 0.055, // voiture à ~4 personnes
  ferry: 0.3,         // ferry (passager à pied)
};

// Noms affichés pour chaque moyen de transport
export const LIBELLES_MOYENS = {
  train: "Train",
  bus: "Bus",
  avion: "Avion",
  voiture: "Voiture",
  covoiturage: "Covoiturage",
  ferry: "Ferry",
};

// En dessous de ce seuil (kg CO₂) un trajet sans avion reçoit le badge "Bas carbone"
export const SEUIL_BAS_CARBONE_KG = 60;

// ---------- 5) UTILITAIRES CO₂ ----------

// Calcule le CO₂ (kg) pour une distance et UN moyen de transport.
// Exemple : calculerCO2(1000, "train") → 6
export function calculerCO2(distanceKm, moyen) {
  const facteur = FACTEURS_EMISSION[moyen];
  if (facteur === undefined) {
    console.warn(`Moyen de transport inconnu : "${moyen}"`);
    return 0;
  }
  return Math.round(distanceKm * facteur * 10) / 10;
}

// Calcule le CO₂ d'un trajet en plusieurs étapes.
// Exemple : calculerCO2Etapes([{ moyen: "train", km: 330 }, { moyen: "avion", km: 1800 }])
export function calculerCO2Etapes(etapes) {
  const total = etapes.reduce((somme, e) => somme + calculerCO2(e.km, e.moyen), 0);
  return Math.round(total * 10) / 10;
}