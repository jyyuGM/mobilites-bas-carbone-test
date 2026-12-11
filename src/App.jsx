import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { MapPin } from "lucide-react";

import { TEXTES, POIDS_DEFAUT } from "./config.js";
import { DESTINATIONS } from "./data/destinations.js";
import { TRAJETS } from "./data/trajets.js";
import {
  trajetsDeDestination, calculerBornes, filtrerTrajets,
  classerParScore, trouverMeilleurs, etiquettesDuTrajet,
} from "./utils/classement.js";

import Header from "./components/Header.jsx";
import CarteEurope from "./components/CarteEurope.jsx";
import ListeDestinations from "./components/ListeDestinations.jsx";
import Filtres from "./components/Filtres.jsx";
import Priorites from "./components/Priorites.jsx";
import Podium from "./components/Podium.jsx";
import CarteTrajet from "./components/CarteTrajet.jsx";
import GraphiqueComparatif from "./components/GraphiqueComparatif.jsx";
import AucunResultat from "./components/AucunResultat.jsx";

export default function App() {
  // ---------- Mode clair / sombre ----------
  const [sombre, setSombre] = useState(() => {
    const sauve = localStorage.getItem("theme");
    if (sauve) return sauve === "sombre";
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  });
  useEffect(() => {
    document.documentElement.classList.toggle("dark", sombre);
    localStorage.setItem("theme", sombre ? "sombre" : "clair");
  }, [sombre]);

  // ---------- États principaux ----------
  const [destination, setDestination] = useState(null); // nom de l'école choisie
  const [filtres, setFiltres] = useState({ prix: 0, duree: 0, co2: 0 }); // maximums choisis
  const [poids, setPoids] = useState(POIDS_DEFAUT); // priorités du score
  const zoneResultats = useRef(null);

  // ---------- Ici on calcule tout à partir des états ----------
  const infoDestination = DESTINATIONS.find((d) => d.nom === destination);
  const trajetsDest = useMemo(
    () => (destination ? trajetsDeDestination(TRAJETS, destination) : []),
    [destination]
  );
  const bornes = useMemo(() => calculerBornes(trajetsDest), [trajetsDest]);
  // Ici on filtre
  const trajetsFiltres = useMemo(() => filtrerTrajets(trajetsDest, filtres), [trajetsDest, filtres]);
  // Ici on calcule le score et on trie
  const trajetsClasses = useMemo(
    () => classerParScore(trajetsFiltres, poids, bornes),
    [trajetsFiltres, poids, bornes]
  );
  const meilleurs = useMemo(() => trouverMeilleurs(trajetsClasses), [trajetsClasses]);

  // ---------- Actions ----------
  function reinitialiserFiltres(bornesCibles = bornes) {
    setFiltres({ prix: bornesCibles.prixMax, duree: bornesCibles.dureeMax, co2: bornesCibles.co2Max });
  }

  // Quand on change de destination : on remet les filtres aux bornes des NOUVELLES données
  function choisirDestination(nom) {
    const nouvellesBornes = calculerBornes(trajetsDeDestination(TRAJETS, nom));
    setDestination(nom);
    reinitialiserFiltres(nouvellesBornes);
    // Sur téléphone, on descend vers les résultats
    if (window.innerWidth < 1024) {
      setTimeout(() => zoneResultats.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 150);
    }
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-eco-50 text-slate-800 transition-colors dark:bg-slate-950 dark:text-slate-100">
        <Header sombre={sombre} onToggle={() => setSombre(!sombre)} />

        <main className="mx-auto max-w-6xl px-4 pb-16">
          {/* ----- Présentation ----- */}
          <section className="py-8 text-center">
            <motion.h1
              initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
              className="text-3xl font-extrabold text-eco-800 dark:text-eco-300 sm:text-4xl"
            >
              {TEXTES.titreSite}
            </motion.h1>
            <p className="mx-auto mt-3 max-w-2xl text-slate-600 dark:text-slate-300">{TEXTES.sousTitre}</p>
            <p className="mx-auto mt-4 max-w-2xl rounded-xl bg-amber-100 px-4 py-2 text-sm text-amber-900 dark:bg-amber-900/30 dark:text-amber-200">
              {TEXTES.avertissementDonnees}
            </p>
          </section>

          {/* ----- Carte + liste des destinations ----- */}
          <section aria-label="Choix de la destination" className="space-y-4">
            <CarteEurope destinations={DESTINATIONS} selection={destination} onChoisir={choisirDestination} />
            <ListeDestinations
              destinations={DESTINATIONS} trajets={TRAJETS}
              selection={destination} onChoisir={choisirDestination}
            />
          </section>

          {/* ----- Message d'invitation tant qu'aucune destination n'est choisie ----- */}
          {!destination && (
            <p className="mt-10 flex items-center justify-center gap-2 text-center text-slate-500 dark:text-slate-400">
              <MapPin size={18} aria-hidden="true" /> {TEXTES.invitation}
            </p>
          )}

          {/* ----- Résultats pour la destination choisie ----- */}
          {destination && (
            <section key={destination} ref={zoneResultats} aria-labelledby="titre-resultats" className="mt-10 scroll-mt-20">
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                <h2 id="titre-resultats" className="text-2xl font-bold">
                  Aller à {destination}{" "}
                  <span className="text-base font-normal text-slate-500 dark:text-slate-400">
                    ({infoDestination.ecole}, {infoDestination.pays})
                  </span>
                </h2>
                <p aria-live="polite" className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                  {trajetsClasses.length} trajet{trajetsClasses.length > 1 ? "s" : ""} affiché
                  {trajetsClasses.length > 1 ? "s" : ""} sur {trajetsDest.length}
                </p>
              </motion.div>

              <div className="mt-6 grid gap-6 lg:grid-cols-[320px_1fr]">
                {/* Colonne de gauche : curseurs */}
                <div className="space-y-4 lg:sticky lg:top-20 lg:self-start">
                  <Filtres bornes={bornes} filtres={filtres} onChange={setFiltres} onReset={() => reinitialiserFiltres()} />
                  <Priorites poids={poids} onChange={setPoids} />
                </div>

                {/* Colonne de droite : classement */}
                <div className="space-y-6">
                  {trajetsClasses.length === 0 ? (
                    <AucunResultat onReset={() => reinitialiserFiltres()} />
                  ) : (
                    <>
                      <Podium meilleurs={meilleurs} />
                      <GraphiqueComparatif trajets={trajetsClasses} />
                      <div className="grid gap-4">
                        <AnimatePresence>
                          {trajetsClasses.map((t, i) => (
                            <CarteTrajet
                              key={t.id} trajet={t} rang={i + 1}
                              etiquettes={etiquettesDuTrajet(t, meilleurs)}
                            />
                          ))}
                        </AnimatePresence>
                      </div>
                    </>
                  )}
                </div>
              </div>
            </section>
          )}
        </main>

        <footer className="border-t border-eco-100 py-6 text-center text-sm text-slate-500 dark:border-slate-800 dark:text-slate-400">
          {TEXTES.piedDePage}
        </footer>
      </div>
    </MotionConfig>
  );
}