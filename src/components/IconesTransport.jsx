import { Bus, Car, ChevronRight, Plane, Ship, Train, Users } from "lucide-react";
import { LIBELLES_MOYENS } from "../config.js";

// Une icône par moyen de transport (la clé = le nom utilisé dans trajets.js)
const ICONES = { train: Train, bus: Bus, avion: Plane, voiture: Car, covoiturage: Users, ferry: Ship };

// Affiche la chaîne d'icônes : 🚆 › ✈️
export default function IconesTransport({ moyens, taille = 22 }) {
  const texte = moyens.map((m) => LIBELLES_MOYENS[m] ?? m).join(", puis ");
  return (
    <span className="inline-flex flex-wrap items-center gap-1" role="img" aria-label={texte} title={texte}>
      {moyens.map((m, i) => {
        const Icone = ICONES[m] ?? Train;
        return (
          <span key={m + i} className="inline-flex items-center gap-1">
            {i > 0 && <ChevronRight size={14} aria-hidden="true" className="opacity-60" />}
            <Icone size={taille} aria-hidden="true" />
          </span>
        );
      })}
    </span>
  );
}