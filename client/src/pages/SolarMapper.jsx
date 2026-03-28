import React from 'react';
import { Sun, Map as MapIcon, Zap, Target, ArrowUpRight } from 'lucide-react';

const mockRoofs = [
  { id: 'SM-1', type: 'Hospital Roof', exposure: '95%', priority: 'Critical', kw: '12 kW/h' },
  { id: 'SM-2', type: 'Community Center', exposure: '82%', priority: 'High', kw: '8 kW/h' },
  { id: 'SM-3', type: 'School Building', exposure: '60%', priority: 'Medium', kw: '4 kW/h' },
];

const SolarMapper = () => {
  return (
    <div className="p-4 md:p-8 max-w-7xl mx-auto h-full flex flex-col">
       <div className="mb-6 flex justify-between items-end">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900 flex items-center gap-3">
            <Sun className="text-yellow-500" size={32} />
            Solar-Grid Mapper
          </h1>
          <p className="text-gray-500 mt-1">Satellite analysis for optimal emergency solar deployments.</p>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-6 flex-1 min-h-[600px]">
        {/* Map View */}
        <div className="lg:w-2/3 bg-slate-800 rounded-xl border border-slate-700 shadow-sm relative overflow-hidden flex items-center justify-center">
          <div className="absolute inset-0 opacity-40" style={{ backgroundImage: 'radial-gradient(#eab308 1px, transparent 1px)', backgroundSize: '30px 30px' }}></div>
          <div className="text-center relative z-10 p-6 bg-slate-900/80 backdrop-blur rounded-xl border border-slate-600">
            <Target size={48} className="mx-auto text-yellow-500 mb-4" />
            <h3 className="text-white font-bold text-lg">Satellite Topology Active</h3>
            <p className="text-slate-400 text-sm mt-2 max-w-sm">Mapping unshaded roof square-footage and optimal southern exposures.</p>
          </div>
          {/* Simulated overlays */}
          <div className="absolute top-1/4 left-1/4 w-32 h-16 bg-yellow-400/30 border-2 border-yellow-400 transform -rotate-12 flex items-center justify-center text-yellow-200 font-bold text-xs shadow-[0_0_15px_rgba(250,204,21,0.5)]">95% Match</div>
          <div className="absolute bottom-1/3 right-1/4 w-24 h-24 bg-yellow-400/10 border-2 border-yellow-600 flex items-center justify-center text-yellow-600 font-bold text-xs">60% Match</div>
        </div>

        {/* Priority Targets */}
        <div className="lg:w-1/3 bg-white rounded-xl border border-gray-200 shadow-sm flex flex-col">
          <div className="p-4 border-b border-gray-100 bg-gray-50 flex items-center gap-2 font-semibold text-gray-800">
            <Zap size={18} className="text-yellow-500" /> Optimal Deployment Targets
          </div>
          <div className="flex-1 p-4 space-y-4 overflow-y-auto bg-slate-50">
            {mockRoofs.map(roof => (
               <div key={roof.id} className="bg-white border border-gray-200 p-4 rounded-xl shadow-sm hover:border-yellow-400 transition-colors group cursor-pointer">
                 <div className="flex justify-between items-start mb-2">
                   <h4 className="font-bold text-gray-900">{roof.type}</h4>
                   <span className="text-yellow-600 font-bold text-sm bg-yellow-50 px-2 py-1 rounded">{roof.exposure} Sun</span>
                 </div>
                 <div className="flex justify-between text-sm text-gray-500 items-center">
                   <span>Est. Output: <strong className="text-gray-800">{roof.kw}</strong></span>
                   <button className="text-yellow-600 opacity-0 group-hover:opacity-100 transition-opacity"><ArrowUpRight size={18}/></button>
                 </div>
               </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SolarMapper;