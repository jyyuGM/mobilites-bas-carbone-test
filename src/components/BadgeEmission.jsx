import { Leaf, Plane, Cloud } from "lucide-react";
import { SEUIL_BAS_CARBONE_KG } from "../config.js";

// Badge de sensibilisation : "Avion", "Bas carbone" ou "Impact moyen"
export default function BadgeEmission({ trajet }) {
  let Icone, texte, classes;

  if (trajet.moyens.includes("avion")) {
    Icone = Plane;
    texte = "Avion · fort impact";
    classes = "bg-orange-100 text-orange-800 dark:bg-orange-900/40 dark:text-orange-200";
  } else if (trajet.co2_kg <= SEUIL_BAS_CARBONE_KG) {
    Icone = Leaf;
    texte = "Bas carbone";
    classes = "bg-eco-100 text-eco-800 dark:bg-eco-900/60 dark:text-eco-200";
  } else {
    Icone = Cloud;
    texte = "Impact moyen";
    classes = "bg-slate-200 text-slate-800 dark:bg-slate-700 dark:text-slate-200";
  }

  return (
    <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold ${classes}`}>
      <Icone size={14} aria-hidden="true" /> {texte}
    </span>
  );
}