import { motion } from "framer-motion";
import { RotateCcw, SearchX } from "lucide-react";
import { TEXTES } from "../config.js";

// Message sympa quand aucun trajet ne correspond aux filtres
export default function AucunResultat({ onReset }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
      className="carte py-10 text-center" role="status"
    >
      <SearchX size={40} aria-hidden="true" className="mx-auto text-eco-600" />
      <h3 className="mt-3 text-lg font-bold">{TEXTES.aucunResultatTitre}</h3>
      <p className="mx-auto mt-2 max-w-md text-sm text-slate-600 dark:text-slate-300">{TEXTES.aucunResultatTexte}</p>
      <button
        onClick={onReset}
        className="mt-5 inline-flex items-center gap-2 rounded-full bg-eco-600 px-5 py-2 text-sm font-semibold text-white hover:bg-eco-700"
      >
        <RotateCcw size={16} aria-hidden="true" /> Réinitialiser les filtres
      </button>
    </motion.div>
  );
}