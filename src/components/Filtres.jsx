import { Clock, Cloud, RotateCcw, SlidersHorizontal, Wallet } from "lucide-react";
import Curseur from "./Curseur.jsx";
import { formatDuree } from "../utils/format.js";

// Les 3 curseurs de filtrage (budget, durée, CO₂ maximum)
// Les min/max viennent de "bornes" : ils s'adaptent aux données de la destination.
export default function Filtres({ bornes, filtres, onChange, onReset }) {
  return (
    <section aria-labelledby="titre-filtres" className="carte space-y-4">
      <div className="flex items-center justify-between">
        <h3 id="titre-filtres" className="flex items-center gap-2 font-semibold">
          <SlidersHorizontal size={18} aria-hidden="true" /> Filtres
        </h3>
        <button onClick={onReset} className="flex items-center gap-1 text-xs text-eco-700 hover:underline dark:text-eco-300">
          <RotateCcw size={14} aria-hidden="true" /> Réinitialiser
        </button>
      </div>

      <Curseur
        id="filtre-prix" label="Budget maximum" icone={Wallet}
        valeur={filtres.prix} min={bornes.prixMin} max={bornes.prixMax} step={1}
        texteValeur={`≤ ${filtres.prix} €`}
        onChange={(v) => onChange({ ...filtres, prix: v })}
      />
      <Curseur
        id="filtre-duree" label="Durée maximale" icone={Clock}
        valeur={filtres.duree} min={bornes.dureeMin} max={bornes.dureeMax} step={0.5}
        texteValeur={`≤ ${formatDuree(filtres.duree)}`}
        onChange={(v) => onChange({ ...filtres, duree: v })}
      />
      <Curseur
        id="filtre-co2" label="CO₂ maximum" icone={Cloud}
        valeur={filtres.co2} min={bornes.co2Min} max={bornes.co2Max} step={1}
        texteValeur={`≤ ${filtres.co2} kg`}
        onChange={(v) => onChange({ ...filtres, co2: v })}
      />
    </section>
  );
}