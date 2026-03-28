import React, { useState } from 'react';
import { 
  AlertTriangle, TrendingUp, Activity, CloudLightning, 
  Map, ShieldAlert, BarChart2, ChevronRight, Zap
} from 'lucide-react';

const predictedHotspots = [
  { 
    id: 'PR-01', 
    region: 'Coastal Sector 4', 
    riskLevel: 'Critical', 
    probability: '89%', 
    timeline: 'Next 48 Hours',
    primaryNeed: 'Evacuation & Flood Kits',
    factors: [
      { name: 'Incoming Tropical Storm', impact: 'High', icon: CloudLightning, color: 'text-blue-500' },
      { name: 'Historical Flood Zone', impact: 'High', icon: Map, color: 'text-orange-500' },
      { name: 'Current Road Infrastructure', impact: 'Medium', icon: Activity, color: 'text-yellow-500' }
    ],
    recommendedAction: 'Pre-position 500 flood kits and staging transport vehicles at Basecamp Alpha.'
  },
  { 
    id: 'PR-02', 
    region: 'Northern Highlands', 
    riskLevel: 'Elevated', 
    probability: '65%', 
    timeline: '5-7 Days',
    primaryNeed: 'Thermal Blankets & Heating',
    factors: [
      { name: 'Unseasonal Temperature Drop', impact: 'High', icon: TrendingUp, color: 'text-blue-500' },
      { name: 'Low Regional Inventory', impact: 'Medium', icon: BarChart2, color: 'text-orange-500' }
    ],
    recommendedAction: 'Initiate Inventory-Share request for 1,200 thermal blankets.'
  },
  { 
    id: 'PR-03', 
    region: 'Downtown Logistics Hub', 
    riskLevel: 'Moderate', 
    probability: '42%', 
    timeline: 'Next 14 Days',
    primaryNeed: 'Medical Supplies',
    factors: [
      { name: 'Supply Chain Bottleneck', impact: 'Medium', icon: Activity, color: 'text-yellow-500' }
    ],
    recommendedAction: 'Monitor inbound shipments; prepare backup local suppliers.'
  }
];

const CrisisPredictor = () => {
  const [selectedRegion, setSelectedRegion] = useState(predictedHotspots[0]);

  return (
    <div className="p-4 md:p-8 max-w-7xl mx-auto h-full flex flex-col">
      {/* Header */}
      <div className="mb-6 flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900 flex items-center gap-3">
            <TrendingUp className="text-red-600" size={32} />
            Crisis-Predictor AI
          </h1>
          <p className="text-gray-500 mt-1 text-sm md:text-base">Predictive modeling for resource pre-positioning.</p>
        </div>
        <div className="flex gap-3 bg-white p-2 rounded-lg border border-gray-200 shadow-sm">
          <div className="px-4 py-1 text-center border-r border-gray-200">
            <p className="text-xl font-bold text-gray-900">8</p>
            <p className="text-xs text-gray-500 font-medium uppercase">Active Models</p>
          </div>
          <div className="px-4 py-1 text-center">
            <p className="text-xl font-bold text-red-600">3</p>
            <p className="text-xs text-red-500 font-medium uppercase">Hotspots Detected</p>
          </div>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-6 flex-1 min-h-[600px] overflow-hidden">
        
        {/* Left Column: Watchlist */}
        <div className="lg:w-1/3 bg-white rounded-xl border border-gray-200 shadow-sm flex flex-col h-full overflow-hidden">
          <div className="p-4 border-b border-gray-100 bg-gray-50 flex justify-between items-center">
            <h2 className="font-semibold text-gray-800 flex items-center gap-2">
              <ShieldAlert size={18} className="text-red-500" />
              Predicted Hotspots
            </h2>
          </div>
          
          <div className="flex-1 overflow-y-auto p-3 space-y-3 bg-slate-50">
            {predictedHotspots.map(spot => (
              <div 
                key={spot.id}
                onClick={() => setSelectedRegion(spot)}
                className={`p-4 rounded-xl border cursor-pointer transition-all duration-200 group ${
                  selectedRegion.id === spot.id 
                    ? 'bg-red-50 border-red-300 shadow-sm' 
                    : 'bg-white border-gray-200 hover:border-red-200 hover:shadow-md'
                }`}
              >
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-bold text-gray-900 text-sm">{spot.region}</h3>
                  <span className={`text-[10px] font-bold uppercase px-2 py-1 rounded-md ${
                    spot.riskLevel === 'Critical' ? 'bg-red-100 text-red-700' :
                    spot.riskLevel === 'Elevated' ? 'bg-orange-100 text-orange-700' : 'bg-yellow-100 text-yellow-700'
                  }`}>
                    {spot.riskLevel}
                  </span>
                </div>
                
                <div className="mt-4 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-1 text-gray-500 font-medium">
                    <Activity size={14} className={selectedRegion.id === spot.id ? 'text-red-500' : ''}/>
                    {spot.probability} Probability
                  </div>
                  <span className="font-medium text-gray-700 bg-gray-100 px-2 py-1 rounded">
                    {spot.timeline}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: AI Analysis & Action Plan */}
        <div className="lg:w-2/3 bg-white rounded-xl border border-gray-200 shadow-sm flex flex-col overflow-hidden">
          {/* Analysis Header */}
          <div className="p-6 border-b border-gray-100 bg-gradient-to-r from-slate-900 to-slate-800 text-white">
            <div className="flex justify-between items-start mb-4">
              <div>
                <span className="text-slate-400 text-sm font-medium uppercase tracking-wider">Target Region</span>
                <h2 className="text-3xl font-bold mt-1">{selectedRegion.region}</h2>
              </div>
              <div className="text-right">
                <span className="text-slate-400 text-sm font-medium uppercase tracking-wider">Confidence</span>
                <p className="text-3xl font-bold text-red-400">{selectedRegion.probability}</p>
              </div>
            </div>
            
            <div className="inline-flex items-center gap-2 bg-white/10 px-4 py-2 rounded-lg border border-white/10 backdrop-blur-sm">
              <AlertTriangle size={18} className="text-yellow-400" />
              <span className="text-sm font-medium text-slate-200">
                Predicted Primary Need: <span className="text-white font-bold ml-1">{selectedRegion.primaryNeed}</span>
              </span>
            </div>
          </div>

          <div className="flex-1 p-6 bg-[#fafafa] overflow-y-auto">
            
            {/* Contributing Factors */}
            <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-4 flex items-center gap-2">
              <BarChart2 size={16} /> Data Vectors & Factors
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
              {selectedRegion.factors.map((factor, idx) => {
                const Icon = factor.icon;
                return (
                  <div key={idx} className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm flex items-start gap-3">
                    <div className={`p-2 rounded-lg bg-gray-50 border border-gray-100 ${factor.color}`}>
                      <Icon size={20} />
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900 text-sm">{factor.name}</h4>
                      <p className="text-xs text-gray-500 mt-1">Impact Weight: {factor.impact}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* AI Recommendation Panel */}
            <div className="bg-blue-50 rounded-xl border border-blue-100 p-5 relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4 opacity-10">
                <Zap size={64} className="text-blue-600" />
              </div>
              <h3 className="text-sm font-bold text-blue-800 uppercase tracking-wider mb-2 flex items-center gap-2 relative z-10">
                <Zap size={16} /> AI Recommended Action
              </h3>
              <p className="text-blue-900 text-lg font-medium leading-relaxed mb-6 relative z-10">
                "{selectedRegion.recommendedAction}"
              </p>
              
              <div className="flex gap-3 relative z-10">
                <button className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg transition-colors flex items-center gap-2 text-sm shadow-sm">
                  Execute Pre-positioning
                </button>
                <button className="px-5 py-2.5 bg-white hover:bg-gray-50 border border-blue-200 text-blue-700 font-bold rounded-lg transition-colors flex items-center gap-2 text-sm">
                  Alert Local Partners
                </button>
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};

export default CrisisPredictor;