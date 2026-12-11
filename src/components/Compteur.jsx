import { useEffect, useRef } from "react";
import { animate, useReducedMotion } from "framer-motion";

// Affiche un nombre qui "défile" de l'ancienne valeur vers la nouvelle
function formater(v, decimales, suffixe) {
  return v.toFixed(decimales).replace(".", ",") + suffixe;
}

export default function Compteur({ valeur, decimales = 0, suffixe = "" }) {
  const ref = useRef(null);
  const precedent = useRef(0);
  const reduit = useReducedMotion(); // respecte "réduire les animations" du système

  useEffect(() => {
    if (reduit) {
      if (ref.current) ref.current.textContent = formater(valeur, decimales, suffixe);
      return;
    }
    // On anime de la valeur précédente à la nouvelle, en mettant à jour le texte directement
    const controle = animate(precedent.current, valeur, {
      duration: 0.8,
      ease: "easeOut",
      onUpdate: (v) => {
        if (ref.current) ref.current.textContent = formater(v, decimales, suffixe);
      },
    });
    precedent.current = valeur;
    return () => controle.stop();
  }, [valeur, decimales, suffixe, reduit]);

  return <span ref={ref}>{formater(valeur, decimales, suffixe)}</span>;
}