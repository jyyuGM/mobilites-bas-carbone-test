import { motion } from "framer-motion";
import { Scale, Wallet, Zap } from "lucide-react";
import IconesTransport from "./IconesTransport.jsx";
import { formatDuree } from "../utils/format.js";

// Les 3 catégories mises en avant
const CATEGORIES = [
  { cle: "compromis", titre: "Le meilleur compromis", icone: Scale, fond: "bg-eco-600" },
  { cle: "economique", titre: "Le plus économique", icone: Wallet, fond: "bg-sky-600" },
  { cle: "rapide", titre: "Le plus rapide", icone: Zap, fond: "bg-violet-600" },
];

export default function Podium({ meilleurs }) {
  return (
    <section aria-label="Les trajets à retenir" className="grid gap-3 sm:grid-cols-3">
      {CATEGORIES.map((cat, i) => {
        const t = meilleurs[cat.cle];
        if (!t) return null;
        const Icone = cat.icone;
        return (
          <motion.div
            key={cat.cle}
            initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            className={`rounded-2xl p-4 text-white shadow-md ${cat.fond}`}
          >
            <p className="flex items-center gap-2 text-sm font-semibold">
              <Icone size={18} aria-hidden="true" /> {cat.titre}
            </p>
            {/* key={t.id} : si le gagnant change, on rejoue une petite animation */}
            <motion.div key={t.id} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="mt-3">
              <IconesTransport moyens={t.moyens} />
              <p className="mt-2 text-sm">
                <strong>{t.prix_eur} €</strong> · {formatDuree(t.duree_h)} · {t.co2_kg} kg CO₂
              </p>
            </motion.div>
          </motion.div>
        );
      })}
    </section>
  );
}