// ============================================================
//  src/utils/classement.js — toute la logique de filtrage et de tri
//  Fonctions courtes, sans React : faciles à lire et à tester.
// ============================================================

// 1) On garde seulement les trajets de la destination choisie
export function trajetsDeDestination(trajets, nomDestination) {
  return trajets.filter((t) => t.destination === nomDestination);
}

// 2) Ici on calcule les bornes des curseurs à partir des données :
//    minimum arrondi vers le bas, maximum arrondi vers le haut.
export function calculerBornes(trajets) {
  if (trajets.length === 0) {
    return { prixMin: 0, prixMax: 1, dureeMin: 0, dureeMax: 1, co2Min: 0, co2Max: 1 };
  }
  const prix = trajets.map((t) => t.prix_eur);
  const duree = trajets.map((t) => t.duree_h);
  const co2 = trajets.map((t) => t.co2_kg);

  const bornes = {
    prixMin: Math.floor(Math.min(...prix)),
    prixMax: Math.ceil(Math.max(...prix)),
    dureeMin: Math.floor(Math.min(...duree) * 2) / 2, // pas de 0,5 h
    dureeMax: Math.ceil(Math.max(...duree) * 2) / 2,
    co2Min: Math.floor(Math.min(...co2)),
    co2Max: Math.ceil(Math.max(...co2)),
  };

  // Si min = max (un seul trajet), on écarte un peu pour que le curseur existe
  if (bornes.prixMax <= bornes.prixMin) bornes.prixMax = bornes.prixMin + 1;
  if (bornes.dureeMax <= bornes.dureeMin) bornes.dureeMax = bornes.dureeMin + 0.5;
  if (bornes.co2Max <= bornes.co2Min) bornes.co2Max = bornes.co2Min + 1;
  return bornes;
}

// 3) Ici on filtre : on garde les trajets sous les 3 maximums choisis
export function filtrerTrajets(trajets, filtres) {
  return trajets.filter(
    (t) =>
      t.prix_eur <= filtres.prix &&
      t.duree_h <= filtres.duree &&
      t.co2_kg <= filtres.co2
  );
}

// 4) Normalisation : ramène une valeur entre 0 (le mieux) et 1 (le pire)
export function normaliser(valeur, min, max) {
  if (max === min) return 0;
  const n = (valeur - min) / (max - min);
  return Math.min(1, Math.max(0, n));
}

// 5) Ici on calcule le score : a·prix + b·durée + c·co2 (plus bas = meilleur)
//    Les poids sont ramenés à un total de 1 pour que le score reste entre 0 et 1.
//    On renvoie les trajets triés du meilleur au moins bon compromis.
export function classerParScore(trajets, poids, bornes) {
  const total = poids.prix + poids.duree + poids.co2;
  const p =
    total === 0
      ? { prix: 1 / 3, duree: 1 / 3, co2: 1 / 3 } // tous les curseurs à 0 → poids égaux
      : { prix: poids.prix / total, duree: poids.duree / total, co2: poids.co2 / total };

  return trajets
    .map((t) => ({
      ...t,
      score:
        p.prix * normaliser(t.prix_eur, bornes.prixMin, bornes.prixMax) +
        p.duree * normaliser(t.duree_h, bornes.dureeMin, bornes.dureeMax) +
        p.co2 * normaliser(t.co2_kg, bornes.co2Min, bornes.co2Max),
    }))
    .sort((a, b) => a.score - b.score);
}

// 6) Petit utilitaire : le trajet qui a la plus petite valeur pour une clé
function plusPetit(trajets, cle) {
  if (trajets.length === 0) return null;
  return trajets.reduce((meilleur, t) => (t[cle] < meilleur[cle] ? t : meilleur));
}

// 7) Ici on trouve les 3 gagnants (la liste doit déjà être triée par score)
export function trouverMeilleurs(trajetsClasses) {
  return {
    economique: plusPetit(trajetsClasses, "prix_eur"),
    rapide: plusPetit(trajetsClasses, "duree_h"),
    compromis: trajetsClasses[0] ?? null, // meilleur score = premier de la liste
  };
}

// 8) Les étiquettes à afficher sur la carte d'un trajet (peut en avoir 0, 1, 2 ou 3)
export function etiquettesDuTrajet(trajet, meilleurs) {
  const etiquettes = [];
  if (meilleurs.compromis?.id === trajet.id) etiquettes.push("Le meilleur compromis");
  if (meilleurs.economique?.id === trajet.id) etiquettes.push("Le plus économique");
  if (meilleurs.rapide?.id === trajet.id) etiquettes.push("Le plus rapide");
  return etiquettes;
}