import { MapContainer, TileLayer, CircleMarker, Polyline, Tooltip } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { COULEURS } from "../config.js";
import { DEPART } from "../data/destinations.js";

// Carte de l'Europe : Nancy (départ) + écoles partenaires cliquables
export default function CarteEurope({ destinations, selection, onChoisir }) {
  const choisie = destinations.find((d) => d.nom === selection);

  return (
    // "isolate" garde la carte sous l'en-tête fixe du site
    <div className="isolate overflow-hidden rounded-2xl border border-eco-200 shadow-sm dark:border-slate-700">
      <MapContainer
        center={[50, 9]} zoom={4} minZoom={3}
        scrollWheelZoom={false} // pour ne pas bloquer le défilement de la page
        className="h-72 w-full sm:h-96"
      >
        {/* Fond de carte OpenStreetMap (gratuit, sans clé) */}
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {/* Ligne pointillée entre Nancy et la destination choisie */}
        {choisie && (
          <Polyline
            positions={[[DEPART.lat, DEPART.lng], [choisie.lat, choisie.lng]]}
            pathOptions={{ color: COULEURS.marqueurChoisi, weight: 3, dashArray: "8 8" }}
          />
        )}

        {/* Nancy */}
        <CircleMarker
          center={[DEPART.lat, DEPART.lng]} radius={9}
          pathOptions={{ color: "#fff", weight: 2, fillColor: COULEURS.depart, fillOpacity: 1 }}
        >
          <Tooltip permanent direction="left">Nancy (départ)</Tooltip>
        </CircleMarker>

        {/* Écoles partenaires : un clic sélectionne la destination */}
        {destinations.map((d) => {
          const estChoisie = d.nom === selection;
          return (
            <CircleMarker
              key={d.id} center={[d.lat, d.lng]} radius={estChoisie ? 12 : 9}
              pathOptions={{
                color: "#fff", weight: 2, fillOpacity: 1,
                fillColor: estChoisie ? COULEURS.marqueurChoisi : COULEURS.marqueur,
              }}
              eventHandlers={{ click: () => onChoisir(d.nom) }}
            >
              <Tooltip>{d.nom} – {d.pays}</Tooltip>
            </CircleMarker>
          );
        })}
      </MapContainer>
    </div>
  );
}