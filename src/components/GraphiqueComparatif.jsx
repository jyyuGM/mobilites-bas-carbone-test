import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { COULEURS } from "../config.js";
import { formatDuree, libelleMoyens } from "../utils/format.js";

// Info-bulle : on affiche les VRAIES valeurs (le graphique est en pourcentages)
function InfoBulle({ active, payload }) {
  if (!active || !payload?.length) return null;
  const t = payload[0].payload.reel;
  return (
    <div className="rounded-lg border border-eco-200 bg-white p-3 text-sm shadow dark:border-slate-700 dark:bg-slate-800">
      <p className="font-semibold">{libelleMoyens(t.moyens)}</p>
      <p>{t.prix_eur} € · {formatDuree(t.duree_h)} · {t.co2_kg} kg CO₂</p>
    </div>
  );
}

// Les 3 critères n'ont pas la même unité : on les met en % de la valeur la plus haute
// pour pouvoir les comparer sur un seul graphique. Les numéros = rang des cartes.
export default function GraphiqueComparatif({ trajets }) {
  const maxDe = (cle) => Math.max(1, ...trajets.map((t) => t[cle]));
  const maxPrix = maxDe("prix_eur");
  const maxDuree = maxDe("duree_h");
  const maxCo2 = maxDe("co2_kg");

  const donnees = trajets.map((t, i) => ({
    nom: `n°${i + 1}`,
    prix: Math.round((t.prix_eur / maxPrix) * 100),
    duree: Math.round((t.duree_h / maxDuree) * 100),
    co2: Math.round((t.co2_kg / maxCo2) * 100),
    reel: t,
  }));

  return (
    <section className="carte" aria-labelledby="titre-graphique">
      <h3 id="titre-graphique" className="font-semibold">Comparatif prix / durée / CO₂</h3>
      <p className="mb-3 text-xs text-slate-500 dark:text-slate-400">
        100 % = la valeur la plus haute parmi les trajets affichés. Plus la barre est basse, mieux c'est.
      </p>
      <div className="h-64 text-slate-500 dark:text-slate-400">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={donnees} margin={{ top: 5, right: 5, left: -15, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="currentColor" opacity={0.2} />
            <XAxis dataKey="nom" tick={{ fill: "currentColor", fontSize: 12 }} />
            <YAxis domain={[0, 100]} unit="%" tick={{ fill: "currentColor", fontSize: 12 }} />
            <Tooltip content={<InfoBulle />} cursor={{ fill: "rgba(34,197,94,0.1)" }} />
            <Legend />
            <Bar dataKey="prix" name="Prix" fill={COULEURS.graphique.prix} radius={[4, 4, 0, 0]} />
            <Bar dataKey="duree" name="Durée" fill={COULEURS.graphique.duree} radius={[4, 4, 0, 0]} />
            <Bar dataKey="co2" name="CO₂" fill={COULEURS.graphique.co2} radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}