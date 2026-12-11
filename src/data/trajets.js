// ============================================================
//  src/data/trajets.js — TOUS les trajets du sondage
//
//  ⚠️ DONNÉES FICTIVES (exemples réalistes) à remplacer par les vraies réponses.
//
//  Format d'un trajet :
//  {
//    id: "identifiant-unique",
//    destination: "Luleå",            // = "nom" dans destinations.js
//    pays: "Suède",
//    moyens: ["train", "avion"],      // train | bus | avion | voiture | covoiturage | ferry
//    duree_h: 11.5,                   // durée totale en heures (décimal)
//    prix_eur: 340,
//    co2_kg: 410,                     // calculable avec calculerCO2() de config.js
//    difficultes: "…",
//    conseils: "…",
//    date: "2025-01-12",              // AAAA-MM-JJ
//  }
// ============================================================

export const TRAJETS = [
  // ---------------- LULEÅ (Suède) ----------------
  {
    id: "lulea-1", destination: "Luleå", pays: "Suède",
    moyens: ["train", "avion"], duree_h: 11.5, prix_eur: 340, co2_kg: 410,
    difficultes: "Correspondance serrée à Paris entre la gare et l'aéroport ; vol retardé d'une heure.",
    conseils: "Prévoir 3 h de marge à Paris. Réserver le vol 2 mois avant. Une valise en soute suffit pour le semestre.",
    date: "2025-01-12",
  },
  {
    id: "lulea-2", destination: "Luleå", pays: "Suède",
    moyens: ["bus", "avion"], duree_h: 10, prix_eur: 210, co2_kg: 395,
    difficultes: "Bagage cabine très strict en low-cost (supplément de 45 € payé à l'aéroport).",
    conseils: "Payer le bagage en ligne dès la réservation. Prendre le bus de nuit la veille pour être sur place tôt.",
    date: "2024-08-25",
  },
  {
    id: "lulea-3", destination: "Luleå", pays: "Suède",
    moyens: ["train", "bus"], duree_h: 38, prix_eur: 290, co2_kg: 45,
    difficultes: "Trajet très long, 5 correspondances. Un train annulé en Allemagne a coûté 4 h.",
    conseils: "Prendre un billet flexible. Emporter à manger. Le train de nuit en Suède est confortable : réserver une couchette tôt.",
    date: "2025-01-10",
  },
  {
    id: "lulea-4", destination: "Luleå", pays: "Suède",
    moyens: ["train", "ferry"], duree_h: 52, prix_eur: 410, co2_kg: 85,
    difficultes: "Planning très serré, ferry de nuit complet en haute saison.",
    conseils: "Réserver la cabine du ferry 6 semaines avant. Prévoir une journée de repos à l'arrivée.",
    date: "2024-08-20",
  },
  {
    id: "lulea-5", destination: "Luleå", pays: "Suède",
    moyens: ["train", "avion"], duree_h: 9.5, prix_eur: 460, co2_kg: 390,
    difficultes: "Prix élevé car réservé tard (3 semaines avant).",
    conseils: "Comparer les vols au départ de Paris, Luxembourg et Francfort. Les billets sont bien moins chers 2 mois avant.",
    date: "2025-01-14",
  },

  // ---------------- BARCELONE (Espagne) ----------------
  {
    id: "barcelone-1", destination: "Barcelone", pays: "Espagne",
    moyens: ["train", "avion"], duree_h: 7, prix_eur: 190, co2_kg: 200,
    difficultes: "Aucune difficulté majeure, juste la fouille et l'attente à l'aéroport.",
    conseils: "Arriver 2 h avant. Prendre le train de la veille pour dormir près de l'aéroport si le vol est tôt.",
    date: "2025-02-03",
  },
  {
    id: "barcelone-2", destination: "Barcelone", pays: "Espagne",
    moyens: ["bus", "avion"], duree_h: 8, prix_eur: 95, co2_kg: 150,
    difficultes: "Aéroport loin de la ville, navette payante en plus.",
    conseils: "Vérifier les dimensions du bagage cabine. Acheter la navette en ligne, c'est moins cher.",
    date: "2025-02-01",
  },
  {
    id: "barcelone-3", destination: "Barcelone", pays: "Espagne",
    moyens: ["train"], duree_h: 9, prix_eur: 140, co2_kg: 12,
    difficultes: "Changement de gare à Lyon ; grève SNCF le jour du retour.",
    conseils: "Réserver dès l'ouverture des ventes (3 mois avant) pour les petits prix. Applications SNCF Connect et Renfe utiles.",
    date: "2025-02-02",
  },
  {
    id: "barcelone-4", destination: "Barcelone", pays: "Espagne",
    moyens: ["bus"], duree_h: 17, prix_eur: 75, co2_kg: 38,
    difficultes: "Nuit inconfortable, retard de 2 h à la frontière.",
    conseils: "Prendre un coussin de voyage et des bouchons d'oreilles. Garder les bagages avec soi, pas en soute si possible.",
    date: "2024-09-01",
  },
  {
    id: "barcelone-5", destination: "Barcelone", pays: "Espagne",
    moyens: ["covoiturage"], duree_h: 11, prix_eur: 60, co2_kg: 55,
    difficultes: "Le conducteur a changé l'heure de départ la veille.",
    conseils: "Choisir un conducteur avec beaucoup d'avis. Confirmer l'heure et le lieu de RDV la veille.",
    date: "2024-09-02",
  },
  {
    id: "barcelone-6", destination: "Barcelone", pays: "Espagne",
    moyens: ["voiture"], duree_h: 10.5, prix_eur: 120, co2_kg: 210,
    difficultes: "Péages chers et parking compliqué à Barcelone.",
    conseils: "Partager les frais à plusieurs. Réserver un parking à l'avance, le stationnement dans la rue est très limité.",
    date: "2024-09-05",
  },
  {
    id: "barcelone-7", destination: "Barcelone", pays: "Espagne",
    moyens: ["train", "avion"], duree_h: 7.5, prix_eur: 230, co2_kg: 205,
    difficultes: "Valise perdue 24 h par la compagnie aérienne.",
    conseils: "Garder l'essentiel (papiers, ordi, médicaments) en cabine. Prendre en photo l'étiquette de la valise.",
    date: "2025-02-04",
  },

  // ---------------- TURIN (Italie) ----------------
  {
    id: "turin-1", destination: "Turin", pays: "Italie",
    moyens: ["train"], duree_h: 9, prix_eur: 105, co2_kg: 8,
    difficultes: "Correspondance à Lyon un peu courte.",
    conseils: "Billets disponibles environ 4 mois avant. Les trajets de jour sont très agréables, vue sur les Alpes.",
    date: "2025-01-20",
  },
  {
    id: "turin-2", destination: "Turin", pays: "Italie",
    moyens: ["bus"], duree_h: 11, prix_eur: 45, co2_kg: 22,
    difficultes: "Retard au passage du tunnel à cause de la neige.",
    conseils: "Prévoir une marge de 2 h en hiver. Le bus est souvent le moins cher.",
    date: "2025-01-18",
  },
  {
    id: "turin-3", destination: "Turin", pays: "Italie",
    moyens: ["covoiturage"], duree_h: 7, prix_eur: 40, co2_kg: 36,
    difficultes: "Peu de conducteurs en dehors des vacances scolaires.",
    conseils: "Créer une alerte sur l'appli de covoiturage. Rejoindre le groupe des élèves de l'école pour trouver des places.",
    date: "2025-01-19",
  },
  {
    id: "turin-4", destination: "Turin", pays: "Italie",
    moyens: ["train", "bus"], duree_h: 10.5, prix_eur: 85, co2_kg: 18,
    difficultes: "Bus de remplacement à cause de travaux sur la ligne.",
    conseils: "Consulter les travaux de la ligne la semaine avant le départ. Garder un peu de marge sur l'heure d'arrivée.",
    date: "2025-01-21",
  },

  // ---------------- SARREBRUCK (Allemagne) ----------------
  {
    id: "sarrebruck-1", destination: "Sarrebruck", pays: "Allemagne",
    moyens: ["train"], duree_h: 1.75, prix_eur: 25, co2_kg: 2.5,
    difficultes: "Retards fréquents côté allemand.",
    conseils: "Prendre un abonnement régional transfrontalier si on fait des allers-retours réguliers.",
    date: "2025-02-10",
  },
  {
    id: "sarrebruck-2", destination: "Sarrebruck", pays: "Allemagne",
    moyens: ["bus"], duree_h: 2.25, prix_eur: 9, co2_kg: 4,
    difficultes: "Peu de départs dans la journée.",
    conseils: "Réserver en ligne, les places à 5 € partent vite.",
    date: "2025-02-11",
  },
  {
    id: "sarrebruck-3", destination: "Sarrebruck", pays: "Allemagne",
    moyens: ["voiture"], duree_h: 1.5, prix_eur: 20, co2_kg: 28,
    difficultes: "Parking cher près du campus.",
    conseils: "Se garer en périphérie et prendre le tram.",
    date: "2025-02-12",
  },
  {
    id: "sarrebruck-4", destination: "Sarrebruck", pays: "Allemagne",
    moyens: ["covoiturage"], duree_h: 1.5, prix_eur: 8, co2_kg: 7,
    difficultes: "Aucune, trajet très fréquent.",
    conseils: "Souvent des élèves de l'école font le trajet chaque semaine : demander dans les groupes.",
    date: "2025-02-12",
  },

  // ---------------- LISBONNE (Portugal) ----------------
  {
    id: "lisbonne-1", destination: "Lisbonne", pays: "Portugal",
    moyens: ["train", "avion"], duree_h: 7.5, prix_eur: 180, co2_kg: 300,
    difficultes: "Vol retardé, correspondance de train ratée à l'aller.",
    conseils: "Comparer les compagnies. Prendre une assurance annulation si le prix est élevé.",
    date: "2025-02-05",
  },
  {
    id: "lisbonne-2", destination: "Lisbonne", pays: "Portugal",
    moyens: ["bus"], duree_h: 32, prix_eur: 120, co2_kg: 62,
    difficultes: "Très long, fatigue importante à l'arrivée.",
    conseils: "Choisir un départ en début de matinée pour arriver en journée. Prévoir un jour de repos.",
    date: "2025-02-04",
  },
  {
    id: "lisbonne-3", destination: "Lisbonne", pays: "Portugal",
    moyens: ["train", "bus"], duree_h: 28, prix_eur: 175, co2_kg: 40,
    difficultes: "Plusieurs changements de gare, billets à réserver séparément.",
    conseils: "Faire une étape d'une nuit à Madrid ou Porto pour couper le voyage.",
    date: "2025-02-06",
  },
  {
    id: "lisbonne-4", destination: "Lisbonne", pays: "Portugal",
    moyens: ["covoiturage"], duree_h: 21, prix_eur: 100, co2_kg: 110,
    difficultes: "Peu de conducteurs, trajet long.",
    conseils: "Partir à plusieurs pour se relayer. Prévoir des pauses toutes les 3 heures.",
    date: "2025-02-05",
  },

  // ---------------- CRACOVIE (Pologne) ----------------
  {
    id: "cracovie-1", destination: "Cracovie", pays: "Pologne",
    moyens: ["train"], duree_h: 15, prix_eur: 130, co2_kg: 12,
    difficultes: "Trains allemands souvent en retard, correspondance manquée à Berlin.",
    conseils: "Prendre une marge d'au moins 1 h à Berlin. Le train de nuit permet d'économiser une nuit d'hôtel.",
    date: "2024-09-10",
  },
  {
    id: "cracovie-2", destination: "Cracovie", pays: "Pologne",
    moyens: ["bus"], duree_h: 19, prix_eur: 70, co2_kg: 40,
    difficultes: "Contrôles aux frontières, retard d'1 h 30.",
    conseils: "Garder sa pièce d'identité à portée de main. Emporter de quoi manger.",
    date: "2024-09-11",
  },
  {
    id: "cracovie-3", destination: "Cracovie", pays: "Pologne",
    moyens: ["train", "avion"], duree_h: 8, prix_eur: 160, co2_kg: 215,
    difficultes: "Aéroport de Cracovie assez éloigné, 30 min de train en plus.",
    conseils: "Les vols directs depuis Francfort ou Luxembourg sont souvent les plus rapides.",
    date: "2024-09-09",
  },
];