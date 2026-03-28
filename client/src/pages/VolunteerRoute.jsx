import React, { useState } from 'react';
import { 
  Map as MapIcon, Navigation, Users, AlertCircle, 
  CheckCircle, Truck, Car, MapPin, ArrowRight, Zap 
} from 'lucide-react';

// Production-ready mock data structure
const mockRoutes = [
  { 
    id: 'VR-1042', 
    vehicle: '4x4 Jeep', 
    driver: 'Elena M.', 
    capacity: { current: 3, max: 4 }, 
    origin: 'HQ Basecamp', 
    destination: 'Sector 7 Village', 
    status: 'In Transit', 
    eta: '45 mins',
    type: 'car'
  },
  { 
    id: 'VR-1043', 
    vehicle: 'Transport Van', 
    driver: 'David K.', 
    capacity: { current: 8, max: 12 }, 
    origin: 'South Outpost', 
    destination: 'Medical Tent B', 
    status: 'Boarding', 
    eta: 'N/A',
    type: 'truck'
  },
  { 
    id: 'VR-1044', 
    vehicle: 'Off-Road SUV', 
    driver: 'Sarah T.', 
    capacity: { current: 4, max: 4 }, 
    origin: 'HQ Basecamp', 
    destination: 'River Crossing', 
    status: 'Delayed', 
    eta: '1h 20m',
    type: 'car'
  }
];

const optimizationAlerts = [
  { id: 1, type: 'Combine', message: 'Combine VR-1042 and VR-1044. Both traveling to Sector 7 perimeter. Saves 1 vehicle and 2 gallons of fuel.', savings: 'High' },
  { id: 2, type: 'Reroute', message: 'Bridge out on Route 9. Reroute VR-1043 via Western Pass. Adds 15 mins to ETA.', savings: 'Critical' },
];

const VolunteerRoute = () => {
  const [selectedRoute, setSelectedRoute] = useState(mockRoutes[0].id);

  return (
    <div className="p-4 md:p-8 max-w-7xl mx-auto h-full flex flex-col">
      {/* Header & KPI Summary */}
      <div className="mb-6 flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900">Volunteer-Route</h1>
          <p className="text-gray-500 mt-1 text-sm md:text-base">AI-optimized fleet management and transport logistics.</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <div className="bg-white px-4 py-2 rounded-lg border border-gray-200 shadow-sm flex items-center gap-3">
            <div className="bg-blue-100 p-2 rounded-md text-blue-600">
              <Car size={18} />
            </div>
            <div>
              <p className="text-xs text-gray-500 font-medium uppercase tracking-wide">Active Fleet</p>
              <p className="text-lg font-bold text-gray-900 leading-none mt-1">14</p>
            </div>
          </div>
          <div className="bg-white px-4 py-2 rounded-lg border border-gray-200 shadow-sm flex items-center gap-3">
            <div className="bg-emerald-100 p-2 rounded-md text-emerald-600">
              <Users size={18} />
            </div>
            <div>
              <p className="text-xs text-gray-500 font-medium uppercase tracking-wide">In Transit</p>
              <p className="text-lg font-bold text-gray-900 leading-none mt-1">42</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 flex-1 min-h-[600px]">
        
        {/* Left Column: Route Management */}
        <div className="flex flex-col gap-6 lg:col-span-1">
          {/* AI Optimization Panel */}
          <div className="bg-gradient-to-br from-indigo-900 to-slate-900 rounded-xl shadow-md p-5 border border-indigo-800 text-white">
            <h2 className="text-sm font-semibold flex items-center gap-2 mb-4 text-indigo-200 uppercase tracking-wider">
              <Zap size={16} className="text-yellow-400" />
              AI Routing Insights
            </h2>
            <div className="space-y-3">
              {optimizationAlerts.map(alert => (
                <div key={alert.id} className="bg-white/10 rounded-lg p-3 border border-white/5 backdrop-blur-sm">
                  <div className="flex justify-between items-start mb-1">
                    <span className="text-xs font-bold px-2 py-0.5 rounded bg-indigo-500/50 text-indigo-100">
                      {alert.type}
                    </span>
                    <span className={`text-[10px] font-bold uppercase ${alert.savings === 'Critical' ? 'text-red-400' : 'text-emerald-400'}`}>
                      {alert.savings} Priority
                    </span>
                  </div>
                  <p className="text-sm text-slate-200 mt-2 leading-relaxed">{alert.message}</p>
                  <button className="mt-3 w-full py-1.5 bg-white text-indigo-950 text-xs font-bold rounded hover:bg-indigo-50 transition-colors">
                    Apply Optimization
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Active Routes List */}
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm flex-1 flex flex-col overflow-hidden">
            <div className="p-4 border-b border-gray-100 bg-gray-50">
              <h2 className="font-semibold text-gray-800 flex items-center gap-2">
                <Navigation size={18} className="text-blue-500" />
                Active Dispatches
              </h2>
            </div>
            <div className="flex-1 overflow-y-auto p-2 space-y-2">
              {mockRoutes.map(route => (
                <div 
                  key={route.id}
                  onClick={() => setSelectedRoute(route.id)}
                  className={`p-4 rounded-lg border cursor-pointer transition-all duration-200 ${
                    selectedRoute === route.id 
                      ? 'bg-blue-50 border-blue-300 shadow-sm' 
                      : 'bg-white border-gray-100 hover:border-blue-200 hover:bg-gray-50'
                  }`}
                >
                  <div className="flex justify-between items-start mb-2">
                    <div className="flex items-center gap-2">
                      {route.type === 'truck' ? <Truck size={16} className="text-gray-500"/> : <Car size={16} className="text-gray-500"/>}
                      <span className="font-bold text-gray-900 text-sm">{route.id}</span>
                    </div>
                    <span className={`text-xs font-bold px-2 py-1 rounded-md ${
                      route.status === 'In Transit' ? 'bg-emerald-100 text-emerald-700' :
                      route.status === 'Delayed' ? 'bg-red-100 text-red-700' : 'bg-amber-100 text-amber-700'
                    }`}>
                      {route.status}
                    </span>
                  </div>
                  
                  <div className="text-sm text-gray-600 mb-3 flex items-center gap-2">
                    <span className="truncate max-w-[100px]">{route.origin}</span>
                    <ArrowRight size={14} className="text-gray-300 flex-shrink-0" />
                    <span className="truncate max-w-[100px]">{route.destination}</span>
                  </div>

                  <div className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-1 text-gray-500">
                      <Users size={14} />
                      <span className={route.capacity.current === route.capacity.max ? 'text-red-500 font-bold' : ''}>
                        {route.capacity.current}/{route.capacity.max} seats
                      </span>
                    </div>
                    <span className="font-medium text-blue-600">ETA: {route.eta}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Interactive Map Area (Simulated) */}
        <div className="lg:col-span-2 bg-slate-100 rounded-xl border border-gray-200 shadow-sm relative overflow-hidden flex flex-col">
          {/* Top Map Controls */}
          <div className="absolute top-4 left-4 right-4 z-10 flex justify-between items-center pointer-events-none">
            <div className="bg-white/90 backdrop-blur px-4 py-2 rounded-lg shadow-sm border border-gray-200 flex items-center gap-2 pointer-events-auto">
              <MapIcon size={18} className="text-slate-500" />
              <span className="text-sm font-semibold text-slate-700">Live Telemetry</span>
            </div>
            <div className="flex gap-2 pointer-events-auto">
               <button className="bg-white p-2 rounded-lg shadow-sm border border-gray-200 text-slate-600 hover:text-blue-600">
                 <AlertCircle size={20} />
               </button>
            </div>
          </div>

          {/* Map Background Pattern */}
          <div className="absolute inset-0 opacity-30 pointer-events-none" 
               style={{ 
                 backgroundImage: 'radial-gradient(#94a3b8 2px, transparent 2px)', 
                 backgroundSize: '30px 30px' 
               }}>
          </div>

          {/* Map Content - In production, this is replaced by Mapbox/Google Maps */}
          <div className="flex-1 flex items-center justify-center relative">
            {/* Simulated Route Line */}
            <svg className="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg">
              <path d="M 200,400 Q 400,200 600,300 T 900,100" fill="transparent" stroke="#3b82f6" strokeWidth="4" strokeDasharray="8 8" className="animate-pulse" />
            </svg>

            {/* Simulated Vehicles/Pins */}
            <div className="absolute top-[300px] left-[600px] flex flex-col items-center transform -translate-x-1/2 -translate-y-1/2">
               <div className="bg-blue-600 text-white p-2 rounded-full shadow-lg border-2 border-white relative z-10">
                 <Car size={20} />
               </div>
               <div className="bg-white px-2 py-1 rounded shadow-sm text-xs font-bold text-slate-700 mt-1 border border-slate-200">
                 VR-1042
               </div>
            </div>

            <div className="absolute top-[100px] left-[900px] flex flex-col items-center transform -translate-x-1/2 -translate-y-1/2">
               <div className="text-red-500">
                 <MapPin size={32} className="fill-red-100" />
               </div>
               <div className="bg-white px-2 py-1 rounded shadow-sm text-xs font-bold text-slate-700 mt-1 border border-slate-200">
                 Sector 7
               </div>
            </div>
          </div>

          {/* Bottom Selected Route Details */}
          <div className="absolute bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)] z-10">
            {mockRoutes.filter(r => r.id === selectedRoute).map(route => (
              <div key={route.id} className="flex flex-col md:flex-row justify-between items-center gap-4">
                <div className="flex items-center gap-4">
                  <div className="bg-blue-100 w-12 h-12 rounded-full flex items-center justify-center text-blue-600 flex-shrink-0">
                    {route.type === 'truck' ? <Truck size={24}/> : <Car size={24}/>}
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 text-lg leading-tight">{route.id} • {route.vehicle}</h3>
                    <p className="text-sm text-gray-500">Driver: {route.driver}</p>
                  </div>
                </div>
                <div className="flex gap-3 w-full md:w-auto">
                  <button className="flex-1 md:flex-none px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg text-sm font-semibold hover:bg-gray-50 transition-colors">
                    Contact Driver
                  </button>
                  <button className="flex-1 md:flex-none px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-semibold hover:bg-blue-700 transition-colors shadow-sm">
                    Modify Route
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

export default VolunteerRoute;