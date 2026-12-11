// Curseur (slider) réutilisable : un label, la valeur affichée et un <input type="range">
export default function Curseur({ id, label, icone: Icone, valeur, min, max, step = 1, texteValeur, onChange, aide }) {
  return (
    <div>
      <div className="mb-1 flex items-center justify-between gap-2 text-sm">
        <label htmlFor={id} className="flex items-center gap-2 font-medium">
          {Icone && <Icone size={16} aria-hidden="true" className="text-eco-600 dark:text-eco-400" />}
          {label}
        </label>
        <span className="rounded-full bg-eco-100 px-2 py-0.5 text-xs font-semibold tabular-nums text-eco-800 dark:bg-eco-900/60 dark:text-eco-200">
          {texteValeur}
        </span>
      </div>
      <input
        id={id} type="range" min={min} max={max} step={step} value={valeur}
        onChange={(e) => onChange(Number(e.target.value))}
        aria-valuetext={texteValeur}
        className="h-2 w-full cursor-pointer accent-eco-600"
      />
      {aide && <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{aide}</p>}
    </div>
  );
}