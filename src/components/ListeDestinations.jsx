import { motion } from "framer-motion";

// Liste de boutons : pratique sur mobile et au clavier (alternative à la carte)
export default function ListeDestinations({ destinations, trajets, selection, onChoisir }) {
  return (
    <ul className="flex flex-wrap justify-center gap-2">
      {destinations.map((d) => {
        const nb = trajets.filter((t) => t.destination === d.nom).length;
        const actif = d.nom === selection;
        return (
          <li key={d.id}>
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={() => onChoisir(d.nom)}
              aria-pressed={actif}
              className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                actif
                  ? "border-eco-600 bg-eco-600 text-white"
                  : "border-eco-200 bg-white hover:bg-eco-100 dark:border-slate-700 dark:bg-slate-900 dark:hover:bg-slate-800"
              }`}
            >
              {d.nom} <span className="opacity-70">· {nb}</span>
            </motion.button>
          </li>
        );
      })}
    </ul>
  );
}