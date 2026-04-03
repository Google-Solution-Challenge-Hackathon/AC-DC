import React, { useMemo, useState } from 'react';
import { Loader2, MapPinned, Route, Sparkles } from 'lucide-react';
import { MapContainer, Marker, Polyline, Popup, TileLayer } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png';
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: markerIcon2x,
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
});

const deliveryNodes = [
  {
    id: 'DN-01',
    name: 'Bairagarh Shelter Camp',
    coordinates: [23.2874, 77.3272],
    demand: '50 Medical Kits',
    priority: 'High',
  },
  {
    id: 'DN-02',
    name: 'Kolar Village Relief Point',
    coordinates: [23.1668, 77.4333],
    demand: '120 Food Packs',
    priority: 'Medium',
  },
  {
    id: 'DN-03',
    name: 'Karond Transit Shelter',
    coordinates: [23.3042, 77.4424],
    demand: '30 Hygiene Kits',
    priority: 'Low',
  },
  {
    id: 'DN-04',
    name: 'Ashta Primary Health Center',
    coordinates: [23.0182, 76.7208],
    demand: '40 Trauma Packs',
    priority: 'High',
  },
  {
    id: 'DN-05',
    name: 'Sehore Link Village Outpost',
    coordinates: [23.2033, 77.0862],
    demand: '80 Water Containers',
    priority: 'Medium',
  },
  {
    id: 'DN-06',
    name: 'Gandhi Nagar Community Hub',
    coordinates: [23.3016, 77.3585],
    demand: '60 Blankets',
    priority: 'Low',
  },
];

const optimalPath = [
  [23.2874, 77.3272],
  [23.3016, 77.3585],
  [23.3042, 77.4424],
  [23.1668, 77.4333],
  [23.2033, 77.0862],
  [23.0182, 76.7208],
];

const shufflePath = (path) => {
  const copy = [...path];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
};

const getCoordKey = (coord) => `${coord[0].toFixed(4)}|${coord[1].toFixed(4)}`;

const VolunteerRoute = () => {
  const [activePath, setActivePath] = useState(optimalPath);
  const [isRecalculating, setIsRecalculating] = useState(false);

  const nodeLookup = useMemo(() => {
    const lookup = new Map();
    deliveryNodes.forEach((node) => {
      lookup.set(getCoordKey(node.coordinates), node);
    });
    return lookup;
  }, []);

  const orderedNodes = useMemo(
    () => activePath.map((coord) => nodeLookup.get(getCoordKey(coord))).filter(Boolean),
    [activePath, nodeLookup],
  );

  const handleRecalculate = () => {
    if (isRecalculating) {
      return;
    }

    setIsRecalculating(true);
    window.setTimeout(() => {
      setActivePath((prev) => shufflePath(prev));
      setIsRecalculating(false);
    }, 1000);
  };

  return (
    <section className="min-h-full bg-slate-100 p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-[1500px]">
        <header className="mb-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">Volunteer Route Optimizer</h1>
          <p className="mt-1 text-sm text-slate-600 sm:text-base">
            AI-assisted convoy dispatch for Bhopal region delivery operations.
          </p>
        </header>

        <div className="grid min-h-[650px] grid-cols-1 gap-5 lg:grid-cols-20">
          <aside className="flex min-h-0 flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm lg:col-span-7">
            <div className="border-b border-slate-100 px-5 py-4">
              <h2 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.14em] text-slate-700">
                <Route className="h-4 w-4 text-sky-600" />
                Fleet Dispatch
              </h2>
              <button
                type="button"
                onClick={handleRecalculate}
                disabled={isRecalculating}
                className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-sky-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-sky-700 disabled:cursor-not-allowed disabled:bg-sky-400"
              >
                {isRecalculating ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Recalculating Route...
                  </>
                ) : (
                  <>
                    <Sparkles className="h-4 w-4" />
                    Recalculate Route (Simulate Disruption)
                  </>
                )}
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-5 py-4">
              <div className="space-y-4">
                {orderedNodes.map((node, index) => (
                  <div key={`${node.id}-${index}`} className="relative pl-8">
                    {index < orderedNodes.length - 1 && <div className="absolute left-[10px] top-6 h-[calc(100%+0.5rem)] w-px bg-slate-300" />}
                    <div className="absolute left-0 top-1.5 h-5 w-5 rounded-full bg-sky-600 text-center text-xs font-bold leading-5 text-white">
                      {index + 1}
                    </div>
                    <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="text-sm font-semibold text-slate-900">{node.name}</h3>
                        <span
                          className={`rounded-md px-2 py-0.5 text-[10px] font-bold uppercase ${
                            node.priority === 'High'
                              ? 'bg-red-100 text-red-700'
                              : node.priority === 'Medium'
                                ? 'bg-amber-100 text-amber-700'
                                : 'bg-emerald-100 text-emerald-700'
                          }`}
                        >
                          {node.priority}
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-slate-600">Demand: {node.demand}</p>
                      <p className="mt-1 text-xs text-slate-500">
                        {node.coordinates[0].toFixed(4)}, {node.coordinates[1].toFixed(4)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </aside>

          <main className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm lg:col-span-13">
            <div className="flex items-center gap-2 border-b border-slate-100 px-5 py-4">
              <MapPinned className="h-5 w-5 text-sky-600" />
              <p className="text-sm font-semibold uppercase tracking-[0.14em] text-slate-700">Live Route Map</p>
            </div>
            <div className="h-[600px] w-full">
              <MapContainer center={[23.2599, 77.4126]} zoom={10} className="h-full w-full" scrollWheelZoom>
                <TileLayer
                  attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                  url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />

                {deliveryNodes.map((node) => (
                  <Marker key={node.id} position={node.coordinates}>
                    <Popup>
                      <div className="space-y-1">
                        <p className="text-sm font-semibold text-slate-900">{node.name}</p>
                        <p className="text-xs text-slate-600">Demand: {node.demand}</p>
                        <p className="text-xs text-slate-600">Priority: {node.priority}</p>
                      </div>
                    </Popup>
                  </Marker>
                ))}

                <Polyline positions={activePath} pathOptions={{ color: '#0284c7', weight: 5, opacity: 0.85 }} />
              </MapContainer>
            </div>
          </main>
        </div>
      </div>
    </section>
  );
};

export default VolunteerRoute;
