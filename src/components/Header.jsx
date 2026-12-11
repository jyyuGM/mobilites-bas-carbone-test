import { Leaf, Moon, Sun } from "lucide-react";
import { TEXTES } from "../config.js";

// Barre du haut : logo + bouton clair/sombre
export default function Header({ sombre, onToggle }) {
  return (
    <header className="sticky top-0 z-50 border-b border-eco-100 bg-white/80 backdrop-blur dark:border-slate-800 dark:bg-slate-900/80">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <div className="flex items-center gap-2 font-bold text-eco-700 dark:text-eco-300">
          <Leaf aria-hidden="true" />
          <span className="text-sm sm:text-base">{TEXTES.titreSite}</span>
        </div>
        <button
          onClick={onToggle}
          aria-label={sombre ? "Passer en mode clair" : "Passer en mode sombre"}
          className="rounded-full p-2 text-slate-600 hover:bg-eco-100 dark:text-slate-300 dark:hover:bg-slate-800"
        >
          {sombre ? <Sun size={20} /> : <Moon size={20} />}
        </button>
      </div>
    </header>
  );
}