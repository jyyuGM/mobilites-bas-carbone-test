import { Clock, Cloud, Scale, Wallet } from "lucide-react";
import Curseur from "./Curseur.jsx";

// Les 3 curseurs de priorité : ils règlent les poids du "meilleur compromis"
export default function Priorites({ poids, onChange }) {
  return (
    <section aria-labelledby="titre-priorites" className="carte space-y-4">
      <div>
        <h3 id="titre-priorites" className="flex items-center gap-2 font-semibold">
          <Scale size={18} aria-hidden="true" /> Tes priorités
        </h3>
        <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
          Plus un curseur est haut, plus ce critère pèse dans le « meilleur compromis ».
        </p>
      </div>

      <Curseur id="poids-prix" label="Prix" icone={Wallet} valeur={poids.prix} min={0} max={10}
        texteValeur={`${poids.prix}/10`} onChange={(v) => onChange({ ...poids, prix: v })} />
      <Curseur id="poids-duree" label="Durée" icone={Clock} valeur={poids.duree} min={0} max={10}
        texteValeur={`${poids.duree}/10`} onChange={(v) => onChange({ ...poids, duree: v })} />
      <Curseur id="poids-co2" label="CO₂" icone={Cloud} valeur={poids.co2} min={0} max={10}
        texteValeur={`${poids.co2}/10`} onChange={(v) => onChange({ ...poids, co2: v })} />
    </section>
  );
}