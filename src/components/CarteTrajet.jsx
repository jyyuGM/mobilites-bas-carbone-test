import { motion } from "framer-motion";
import { AlertTriangle, CalendarDays, Clock, Cloud, Lightbulb, Trophy, Wallet } from "lucide-react";
import IconesTransport from "./IconesTransport.jsx";
import BadgeEmission from "./BadgeEmission.jsx";
import Compteur from "./Compteur.jsx";
import { formatDate } from "../utils/format.js";

// Petite case de chiffre (durée, prix, CO₂)
function Stat({ icone: Icone, label, children }) {
  return (
    <div className="rounded-xl bg-eco-50 p-3 text-center dark:bg-slate-800">
      <div className="mb-1 flex items-center justify-center gap-1 text-xs text-slate-500 dark:text-slate-400">
        <Icone size={14} aria-hidden="true" /> {label}
      </div>
      <div className="text-lg font-bold tabular-nums">{children}</div>
    </div>
  );
}

// Carte d'un trajet. "layout" = Framer Motion anime le changement de place dans le classement.
export default function CarteTrajet({ trajet, rang, etiquettes }) {
  return (
    <motion.article
      layout="position"
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ type: "spring", stiffness: 260, damping: 28 }}
      className={`carte ${etiquettes.length ? "ring-2 ring-eco-500" : ""}`}
    >
      {/* En-tête : rang, moyens de transport, badge */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-3">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-eco-600 text-sm font-bold text-white" aria-label={`Rang ${rang}`}>
            {rang}
          </span>
          <IconesTransport moyens={trajet.moyens} />
        </div>
        <BadgeEmission trajet={trajet} />
      </div>

      {/* Étiquettes des catégories gagnées */}
      {etiquettes.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-2">
          {etiquettes.map((e) => (
            <span key={e} className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-semibold text-amber-900 dark:bg-amber-900/40 dark:text-amber-200">
              <Trophy size={12} aria-hidden="true" /> {e}
            </span>
          ))}
        </div>
      )}

      {/* Chiffres clés avec compteurs animés */}
      <div className="mt-4 grid grid-cols-3 gap-2">
        <Stat icone={Clock} label="Durée"><Compteur valeur={trajet.duree_h} decimales={1} suffixe=" h" /></Stat>
        <Stat icone={Wallet} label="Prix"><Compteur valeur={trajet.prix_eur} suffixe=" €" /></Stat>
        <Stat icone={Cloud} label="CO₂"><Compteur valeur={trajet.co2_kg} decimales={trajet.co2_kg < 10 ? 1 : 0} suffixe=" kg" /></Stat>
      </div>

      {/* Détails : difficultés, conseils, date */}
      <div className="mt-4 space-y-2 text-sm">
        <p className="flex gap-2">
          <AlertTriangle size={16} aria-hidden="true" className="mt-0.5 shrink-0 text-orange-500" />
          <span><strong>Difficultés :</strong> {trajet.difficultes}</span>
        </p>
        <p className="flex gap-2">
          <Lightbulb size={16} aria-hidden="true" className="mt-0.5 shrink-0 text-eco-600" />
          <span><strong>Conseils :</strong> {trajet.conseils}</span>
        </p>
        <p className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
          <CalendarDays size={14} aria-hidden="true" /> Trajet effectué en {formatDate(trajet.date)}
        </p>
      </div>
    </motion.article>
  );
}