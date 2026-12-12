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
    moyens: ["train", "avion"], duree_h: 7.5, prix_eur: 230, co2_kg: 205,
    difficultes: "Valise perdue 24 h par la compagnie aérienne.",
    conseils: "Garder l'essentiel (papiers, ordi, médicaments) en cabine. Prendre en photo l'étiquette de la valise.",
    date: "2025-02-04",
  },

  // ---------------- VALENCE (Espagne) ----------------
  {
    id: "valence-1", destination: "Valence", pays: "Espagne",
    moyens: ["train", "avion"], duree_h: 8.5, prix_eur: 210, co2_kg: 215,
    difficultes: "Pas de vol direct : une escale ou un passage par Paris est souvent nécessaire.",
    conseils: "Comparer les départs de Paris, Strasbourg et Luxembourg. Réserver 2 mois avant pour éviter les prix de rentrée.",
    date: "2025-02-06",
  },
  {
    id: "valence-2", destination: "Valence", pays: "Espagne",
    moyens: ["train"], duree_h: 13, prix_eur: 165, co2_kg: 15,
    difficultes: "Changement de gare à Barcelone et correspondance courte à Lyon.",
    conseils: "Réserver séparément le tronçon français et le tronçon espagnol (Renfe/Iryo). Prévoir 1 h de marge à chaque changement.",
    date: "2025-02-05",
  },
  {
    id: "valence-3", destination: "Valence", pays: "Espagne",
    moyens: ["bus"], duree_h: 20, prix_eur: 95, co2_kg: 48,
    difficultes: "Très long, arrivée tôt le matin avec peu de transports en ville.",
    conseils: "Choisir un départ en soirée pour dormir dans le bus. Prévoir une carte de transport rechargeable à l'arrivée.",
    date: "2024-09-03",
  },
  {
    id: "valence-4", destination: "Valence", pays: "Espagne",
    moyens: ["covoiturage"], duree_h: 14, prix_eur: 80, co2_kg: 70,
    difficultes: "Peu de conducteurs en dehors des périodes de vacances.",
    conseils: "Activer une alerte sur l'appli de covoiturage et demander dans le groupe des élèves de l'école.",
    date: "2024-09-04",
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

  // ---------------- BRUXELLES (Belgique) ----------------
  {
    id: "bruxelles-1", destination: "Bruxelles", pays: "Belgique",
    moyens: ["train"], duree_h: 3.5, prix_eur: 55, co2_kg: 2,
    difficultes: "Correspondance à Lille ou à Paris selon les horaires.",
    conseils: "Réserver tôt pour les petits prix. Le train arrive à Bruxelles-Midi, puis métro ou tram vers le campus.",
    date: "2025-01-25",
  },
  {
    id: "bruxelles-2", destination: "Bruxelles", pays: "Belgique",
    moyens: ["bus"], duree_h: 5, prix_eur: 20, co2_kg: 9,
    difficultes: "Embouteillages à l'entrée de Bruxelles, retard d'environ 45 min.",
    conseils: "Prévoir une marge pour la correspondance du soir. Le bus est souvent le moins cher.",
    date: "2025-01-26",
  },
  {
    id: "bruxelles-3", destination: "Bruxelles", pays: "Belgique",
    moyens: ["covoiturage"], duree_h: 4, prix_eur: 25, co2_kg: 17,
    difficultes: "Lieu de rendez-vous parfois éloigné du centre.",
    conseils: "Vérifier le point de dépose exact avant de réserver.",
    date: "2025-01-27",
  },
  {
    id: "bruxelles-4", destination: "Bruxelles", pays: "Belgique",
    moyens: ["voiture"], duree_h: 3.5, prix_eur: 45, co2_kg: 65,
    difficultes: "Zone de basses émissions à Bruxelles et stationnement payant.",
    conseils: "Vérifier l'accès à la zone de basses émissions pour ta voiture. Se garer en périphérie et prendre le métro.",
    date: "2025-01-28",
  },

  // ---------------- LEOBEN (Autriche) ----------------
  {
    id: "leoben-1", destination: "Leoben", pays: "Autriche",
    moyens: ["train"], duree_h: 12, prix_eur: 130, co2_kg: 10,
    difficultes: "Trois changements (Munich, Salzbourg ou Vienne selon l'horaire).",
    conseils: "Le billet Sparschiene (ÖBB) est très économique si on réserve tôt. Très beau trajet de jour dans les Alpes.",
    date: "2025-02-08",
  },
  {
    id: "leoben-2", destination: "Leoben", pays: "Autriche",
    moyens: ["train", "avion"], duree_h: 7.5, prix_eur: 200, co2_kg: 150,
    difficultes: "L'aéroport de Graz est desservi par peu de vols, avec une escale à Vienne ou Francfort.",
    conseils: "Prendre ensuite le train de Graz à Leoben (environ 40 min). Prévoir un bagage en soute pour le semestre.",
    date: "2025-02-07",
  },
  {
    id: "leoben-3", destination: "Leoben", pays: "Autriche",
    moyens: ["bus"], duree_h: 15, prix_eur: 80, co2_kg: 32,
    difficultes: "Trajet de nuit fatigant, correspondance à Munich.",
    conseils: "Emporter de quoi manger. Prévoir une journée de repos à l'arrivée.",
    date: "2024-09-14",
  },
  {
    id: "leoben-4", destination: "Leoben", pays: "Autriche",
    moyens: ["covoiturage"], duree_h: 11, prix_eur: 70, co2_kg: 60,
    difficultes: "Peu de conducteurs, surtout en dehors des vacances.",
    conseils: "Demander dans les groupes d'élèves : des départs groupés sont parfois organisés en début de semestre.",
    date: "2024-09-15",
  },

  // ---------------- PADOVA (Italie) ----------------
  {
    id: "padova-1", destination: "Padova", pays: "Italie",
    moyens: ["train"], duree_h: 9, prix_eur: 95, co2_kg: 7,
    difficultes: "Correspondance à Milan un peu courte.",
    conseils: "Billets disponibles environ 4 mois avant. Les trajets de jour offrent une belle vue sur les Alpes.",
    date: "2025-01-20",
  },
  {
    id: "padova-2", destination: "Padova", pays: "Italie",
    moyens: ["bus"], duree_h: 12, prix_eur: 50, co2_kg: 22,
    difficultes: "Retard au passage du tunnel à cause de la neige.",
    conseils: "Prévoir une marge de 2 h en hiver. Le bus est souvent le moins cher.",
    date: "2025-01-18",
  },
  {
    id: "padova-3", destination: "Padova", pays: "Italie",
    moyens: ["covoiturage"], duree_h: 8, prix_eur: 45, co2_kg: 40,
    difficultes: "Peu de conducteurs en dehors des vacances scolaires.",
    conseils: "Créer une alerte sur l'appli de covoiturage. Rejoindre le groupe des élèves de l'école pour trouver des places.",
    date: "2025-01-19",
  },
  {
    id: "padova-4", destination: "Padova", pays: "Italie",
    moyens: ["voiture"], duree_h: 8, prix_eur: 130, co2_kg: 160,
    difficultes: "Péages et tunnel du Mont-Blanc ou du Gothard très chers, parking difficile en centre-ville.",
    conseils: "Partager les frais à plusieurs. Prévoir un parking en périphérie et une vignette suisse si on passe par la Suisse.",
    date: "2025-01-22",
  },
];