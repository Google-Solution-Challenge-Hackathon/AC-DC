import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AlertTriangle, MapPinned } from 'lucide-react';
import { MapContainer, Marker, Popup, TileLayer } from 'react-leaflet';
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

const mockReports = [
  {
    id: 1,
    title: 'Medical Supply Shortage in Ashta',
    description:
      'Primary health outpost has exhausted IV fluids, broad-spectrum antibiotics, and sterile dressing kits. Estimated 65 patients awaiting treatment support.',
    category: 'medical',
    urgency: 'high',
    coordinates: [23.0182, 76.7208],
  },
  {
    id: 2,
    title: 'Water Distribution Needed near VIT Campus Bhopal',
    description:
      'Community storage tanks are below 15 percent capacity. Immediate potable water tanker allocation needed for nearby hostels and settlements.',
    category: 'food',
    urgency: 'medium',
    coordinates: [23.0798, 76.8515],
  },
  {
    id: 3,
    title: 'Rescue Team Required at Kolar Road Flood Pocket',
    description:
      'Flash waterlogging has isolated multiple households. Requesting inflatable boats and first-response volunteers for safe evacuation.',
    category: 'rescue',
    urgency: 'high',
    coordinates: [23.1667, 77.4338],
  },
  {
    id: 4,
    title: 'Community Kitchen Refill at Bairagarh',
    description:
      'Meal packets for 400 displaced residents will run out by evening. Need rice, lentils, and baby nutrition supplements urgently.',
    category: 'food',
    urgency: 'high',
    coordinates: [23.2873, 77.3274],
  },
  {
    id: 5,
    title: 'First Aid Post Reinforcement at New Market Zone',
    description:
      'Volunteer doctors on-site report shortage of pain management medicines and basic trauma consumables for minor injuries.',
    category: 'medical',
    urgency: 'medium',
    coordinates: [23.2332, 77.4027],
  },
  {
    id: 6,
    title: 'Rescue Coordination Needed near Sehore-Ashta Link',
    description:
      'A collapsed culvert has blocked access for two villages. Require route marshals and emergency transport planning for trapped families.',
    category: 'rescue',
    urgency: 'low',
    coordinates: [23.0512, 76.8123],
  },
  {
    id: 7,
    title: 'Mobile Medical Van Requested at Karond Cluster',
    description:
      'Field survey indicates increasing fever and dehydration cases among children. Deploy pediatric support and oral rehydration stocks.',
    category: 'medical',
    urgency: 'medium',
    coordinates: [23.3034, 77.4418],
  },
];

const urgencyClasses = {
  high: 'bg-red-100 text-red-700 border border-red-200',
  medium: 'bg-amber-100 text-amber-700 border border-amber-200',
  low: 'bg-emerald-100 text-emerald-700 border border-emerald-200',
};

const NeedMapper = () => {
  const [reports] = useState(mockReports);
  const [selectedReport, setSelectedReport] = useState(mockReports[0]);
  const [mapInstance, setMapInstance] = useState(null);
  const markerRefs = useRef({});

  const mapCenter = useMemo(() => [23.18, 77.12], []);

  useEffect(() => {
    if (!selectedReport || !mapInstance) {
      return;
    }

    const marker = markerRefs.current[selectedReport.id];
    mapInstance.flyTo(selectedReport.coordinates, 11, { duration: 0.8 });

    if (marker) {
      marker.openPopup();
    }
  }, [selectedReport, mapInstance]);

  return (
    <section className="h-full min-h-screen bg-slate-100 p-4 sm:p-6 lg:p-8">
      <div className="mx-auto flex h-full max-w-[1500px] flex-col gap-4 lg:h-[calc(100vh-4rem)]">
        <div className="rounded-2xl border border-slate-200 bg-white px-5 py-4 shadow-sm">
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">Crisis Map Dashboard</h1>
          <p className="mt-1 text-sm text-slate-600 sm:text-base">
            Real-time alert intelligence for Bhopal and Ashta operations.
          </p>
        </div>

        <div className="flex flex-1 flex-col gap-4 lg:flex-row">
          <aside className="h-[38vh] rounded-2xl border border-slate-200 bg-white shadow-sm lg:h-auto lg:w-[30%]">
            <div className="flex items-center justify-between border-b border-slate-100 px-4 py-3">
              <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-700">Crisis Alerts Feed</h2>
              <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-600">
                {reports.length} active
              </span>
            </div>

            <div className="h-[calc(100%-3.25rem)] space-y-3 overflow-y-auto p-3">
              {reports.map((report) => {
                const isActive = selectedReport?.id === report.id;

                return (
                  <button
                    key={report.id}
                    type="button"
                    onClick={() => setSelectedReport(report)}
                    className={`w-full rounded-xl border p-3 text-left transition-all duration-200 ${
                      isActive
                        ? 'border-sky-300 bg-sky-50 shadow-sm'
                        : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50'
                    }`}
                  >
                    <div className="mb-2 flex items-start justify-between gap-2">
                      <span
                        className={`rounded-full px-2.5 py-1 text-xs font-semibold capitalize ${urgencyClasses[report.urgency]}`}
                      >
                        {report.urgency}
                      </span>
                      <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-medium capitalize text-slate-600">
                        {report.category}
                      </span>
                    </div>

                    <h3 className="text-sm font-semibold text-slate-900 sm:text-base">{report.title}</h3>
                    <p className="mt-1 line-clamp-3 text-xs leading-relaxed text-slate-600 sm:text-sm">{report.description}</p>

                    <div className="mt-2 flex items-center gap-1 text-xs font-medium text-sky-700">
                      <MapPinned className="h-3.5 w-3.5" />
                      {report.coordinates[0].toFixed(4)}, {report.coordinates[1].toFixed(4)}
                    </div>
                  </button>
                );
              })}
            </div>
          </aside>

          <main className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm lg:w-[70%]">
            <div className="flex items-center gap-2 border-b border-slate-100 px-4 py-3">
              <AlertTriangle className="h-4 w-4 text-red-500" />
              <p className="text-sm font-semibold text-slate-700">Geospatial Need Visualization</p>
            </div>

            <div className="h-[58vh] lg:h-[calc(100%-3.25rem)]">
              <MapContainer
                center={mapCenter}
                zoom={10}
                className="h-full w-full"
                whenCreated={setMapInstance}
                scrollWheelZoom
              >
                <TileLayer
                  attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                  url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />

                {reports.map((report) => (
                  <Marker
                    key={report.id}
                    position={report.coordinates}
                    ref={(ref) => {
                      if (ref) {
                        markerRefs.current[report.id] = ref;
                      }
                    }}
                    eventHandlers={{
                      click: () => setSelectedReport(report),
                    }}
                  >
                    <Popup>
                      <div className="space-y-1">
                        <p className="text-sm font-semibold text-slate-900">{report.title}</p>
                        <p className="text-xs capitalize text-slate-600">
                          {report.category} | {report.urgency} urgency
                        </p>
                        <p className="text-xs text-slate-700">{report.description}</p>
                      </div>
                    </Popup>
                  </Marker>
                ))}
              </MapContainer>
            </div>
          </main>
        </div>
      </div>
    </section>
  );
};

export default NeedMapper;