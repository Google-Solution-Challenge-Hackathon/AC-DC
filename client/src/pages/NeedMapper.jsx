import React from 'react';
import { MapPin, AlertTriangle, Users, Clock, Filter, Search, ChevronRight } from 'lucide-react';

const mockReports = [
  { id: 1, category: "Medical", location: "Sector 4 Clinic", urgency: "Critical", time: "10 mins ago", desc: "Severe shortage of antibiotics and sterile bandages. 40+ patients waiting." },
  { id: 2, category: "Logistics", location: "Route B Bridge", urgency: "High", time: "25 mins ago", desc: "Road blocked by debris. Immediate rerouting needed for inbound food trucks." },
  { id: 3, category: "Supplies", location: "Downtown Shelter", urgency: "Medium", time: "1 hour ago", desc: "Capacity reached. Need 50 additional cots and thermal blankets for tonight." },
  { id: 4, category: "Water", location: "Village Outskirts", urgency: "High", time: "2 hours ago", desc: "Main pump failure. 200 residents without clean drinking water." },
];

const NeedMapper = () => {

  return (
    <div className="p-8 max-w-7xl mx-auto h-full flex flex-col">
      {/* Header & Stats */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Need-Mapper</h1>
        <p className="text-gray-500 mt-1">Live crisis mapping and field report aggregation.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm flex items-center gap-4">
          <div className="bg-red-100 p-3 rounded-lg text-red-600">
            <AlertTriangle size={24} />
          </div>
          <div>
            <p className="text-sm text-gray-500 font-medium">Critical Needs</p>
            <p className="text-2xl font-bold text-gray-900">24</p>
          </div>
        </div>
        <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm flex items-center gap-4">
          <div className="bg-blue-100 p-3 rounded-lg text-blue-600">
            <Users size={24} />
          </div>
          <div>
            <p className="text-sm text-gray-500 font-medium">Active Volunteers</p>
            <p className="text-2xl font-bold text-gray-900">142</p>
          </div>
        </div>
        <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm flex items-center gap-4">
          <div className="bg-green-100 p-3 rounded-lg text-green-600">
            <Clock size={24} />
          </div>
          <div>
            <p className="text-sm text-gray-500 font-medium">Avg. Resolution Time</p>
            <p className="text-2xl font-bold text-gray-900">3.2 hrs</p>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex flex-col lg:flex-row gap-6 flex-1 min-h-[500px]">
        
        {/* Left Side: The Interactive Map (Simulated) */}
        <div className="flex-2 lg:w-2/3 bg-gray-200 rounded-xl border border-gray-300 relative overflow-hidden flex items-center justify-center">
          {/* Simulated Map Background - In a real app, use React-Leaflet or Google Maps */}
          <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(#475569 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
          
          <div className="text-center relative z-10 bg-white/90 backdrop-blur p-6 rounded-lg shadow-sm border border-gray-200 max-w-sm">
            <MapPin size={40} className="mx-auto text-blue-500 mb-2" />
            <h3 className="font-semibold text-gray-800">Map Interface Ready</h3>
            <p className="text-sm text-gray-500 mt-2">Connect Google Maps API or Mapbox here to render live GPS coordinates from field surveys.</p>
          </div>

          {/* Simulated Map Pins */}
          <div className="absolute top-1/4 left-1/3 bg-red-500 w-4 h-4 rounded-full border-2 border-white shadow-lg animate-pulse"></div>
          <div className="absolute bottom-1/3 right-1/4 bg-yellow-500 w-4 h-4 rounded-full border-2 border-white shadow-lg"></div>
          <div className="absolute top-1/2 left-2/3 bg-blue-500 w-4 h-4 rounded-full border-2 border-white shadow-lg"></div>
        </div>

        {/* Right Side: Live Field Reports */}
        <div className="flex-1 lg:w-1/3 bg-white rounded-xl border border-gray-200 shadow-sm flex flex-col overflow-hidden">
          <div className="p-4 border-b border-gray-100 flex items-center justify-between bg-gray-50">
            <h2 className="font-semibold text-gray-800 flex items-center gap-2">
              <AlertTriangle size={18} className="text-gray-500" />
              Live Field Feed
            </h2>
            <button className="text-gray-400 hover:text-gray-600">
              <Filter size={18} />
            </button>
          </div>
          
          <div className="p-3 border-b border-gray-100">
            <div className="relative">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input 
                type="text" 
                placeholder="Search reports..." 
                className="w-full pl-9 pr-3 py-2 bg-gray-100 border-transparent rounded-lg text-sm focus:bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all outline-none"
              />
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-2">
            {mockReports.map((report) => (
              <div key={report.id} className="p-3 mb-2 hover:bg-gray-50 rounded-lg cursor-pointer border border-transparent hover:border-gray-100 transition-all group">
                <div className="flex justify-between items-start mb-1">
                  <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${
                    report.urgency === 'Critical' ? 'bg-red-100 text-red-700' :
                    report.urgency === 'High' ? 'bg-yellow-100 text-yellow-700' :
                    'bg-gray-100 text-gray-700'
                  }`}>
                    {report.urgency}
                  </span>
                  <span className="text-xs text-gray-400 font-medium">{report.time}</span>
                </div>
                
                <h3 className="font-semibold text-gray-800 text-sm mt-2">{report.category} - {report.location}</h3>
                <p className="text-xs text-gray-600 mt-1 line-clamp-2">{report.desc}</p>
                
                <div className="mt-2 flex items-center text-blue-600 text-xs font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                  Deploy Resources <ChevronRight size={14} className="ml-1" />
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

export default NeedMapper;