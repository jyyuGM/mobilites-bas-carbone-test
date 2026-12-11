// ============================================================
//  src/utils/format.js — petites fonctions d'affichage
// ============================================================
import { LIBELLES_MOYENS } from "../config.js";

// 14.5 → "14 h 30" ; 2 → "2 h"
export function formatDuree(heures) {
  let h = Math.floor(heures);
  let m = Math.round((heures - h) * 60);
  if (m === 60) { h += 1; m = 0; }
  return m === 0 ? `${h} h` : `${h} h ${String(m).padStart(2, "0")}`;
}

// "2025-01-12" → "janvier 2025"
export function formatDate(dateIso) {
  return new Date(dateIso).toLocaleDateString("fr-FR", { month: "long", year: "numeric" });
}

// ["train","avion"] → "Train + Avion"
export function libelleMoyens(moyens) {
  return moyens.map((m) => LIBELLES_MOYENS[m] ?? m).join(" + ");
}