import React, { useState } from 'react';
import { 
  Share2, Package, Search, Filter, 
  ArrowRight, RefreshCw, Plus, MapPin, Building2 
} from 'lucide-react';

const mockAvailable = [
  { id: 'INV-A1', item: 'Thermal Blankets', quantity: 500, ngo: 'Red Cross Local', distance: '2.4 miles', condition: 'New' },
  { id: 'INV-A2', item: 'Water Purifying Tablets', quantity: 2000, ngo: 'Clean Water Initiative', distance: '0.8 miles', condition: 'New' },
  { id: 'INV-A3', item: 'Diesel Generators (5kW)', quantity: 2, ngo: 'Build-Back Foundation', distance: '12 miles', condition: 'Used - Good' },
];

const mockRequests = [
  { id: 'INV-R1', item: 'Pediatric Antibiotics', quantity: 50, ngo: 'Doctors Without Borders', urgency: 'Critical', distance: '5 miles' },
  { id: 'INV-R2', item: 'Cots / Foldable Beds', quantity: 100, ngo: 'City Shelter Coalition', urgency: 'High', distance: '1.2 miles' },
];

const InventoryShare = () => {
  const [activeTab, setActiveTab] = useState('available'); // 'available' or 'requests'

  return (
    <div className="p-4 md:p-8 max-w-7xl mx-auto h-full flex flex-col">
      {/* Header */}
      <div className="mb-6 flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900 flex items-center gap-3">
            <Share2 className="text-purple-500" size={32} />
            Inventory-Share
          </h1>
          <p className="text-gray-500 mt-1 text-sm md:text-base">Cross-NGO supply trading and resource pooling.</p>
        </div>
        <div className="flex gap-3">
          <button className="bg-white border border-gray-200 text-gray-700 px-4 py-2 rounded-lg flex items-center gap-2 font-semibold hover:bg-gray-50 transition-colors shadow-sm text-sm">
            <RefreshCw size={16} />
            My Active Trades
          </button>
          <button className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 font-semibold transition-colors shadow-sm text-sm">
            <Plus size={16} />
            Post Item
          </button>
        </div>
      </div>

      {/* Main Marketplace Area */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm flex flex-col flex-1 overflow-hidden min-h-[600px]">
        
        {/* Top Controls & Tabs */}
        <div className="border-b border-gray-100 bg-gray-50 flex flex-col md:flex-row justify-between items-center px-4 py-3 gap-4">
          <div className="flex bg-gray-200 p-1 rounded-lg w-full md:w-auto">
            <button 
              onClick={() => setActiveTab('available')}
              className={`flex-1 md:flex-none px-6 py-1.5 text-sm font-semibold rounded-md transition-colors ${
                activeTab === 'available' ? 'bg-white text-purple-700 shadow-sm' : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              Available Surplus
            </button>
            <button 
              onClick={() => setActiveTab('requests')}
              className={`flex-1 md:flex-none px-6 py-1.5 text-sm font-semibold rounded-md transition-colors ${
                activeTab === 'requests' ? 'bg-white text-purple-700 shadow-sm' : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              Open Requests
            </button>
          </div>

          <div className="flex gap-2 w-full md:w-auto">
            <div className="relative flex-1 md:w-64">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input 
                type="text" 
                placeholder="Search inventory..." 
                className="w-full pl-9 pr-3 py-2 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none"
              />
            </div>
            <button className="p-2 border border-gray-200 rounded-lg text-gray-500 hover:bg-gray-50 transition-colors">
              <Filter size={18} />
            </button>
          </div>
        </div>

        {/* List View */}
        <div className="flex-1 overflow-y-auto p-4 md:p-6 bg-slate-50">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            
            {activeTab === 'available' && mockAvailable.map((item) => (
              <div key={item.id} className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm hover:border-purple-300 hover:shadow-md transition-all flex flex-col justify-between group">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center gap-3">
                    <div className="bg-purple-100 p-3 rounded-lg text-purple-600">
                      <Package size={24} />
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900 text-lg leading-tight">{item.item}</h3>
                      <p className="text-sm font-medium text-gray-500 mt-0.5">Qty: {item.quantity} • {item.condition}</p>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-2 mb-4 text-sm text-gray-600">
                  <div className="flex items-center gap-2">
                    <Building2 size={16} className="text-gray-400" />
                    <span className="font-medium">{item.ngo}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin size={16} className="text-gray-400" />
                    <span>{item.distance} away</span>
                  </div>
                </div>

                <div className="mt-auto border-t border-gray-100 pt-4 flex justify-between items-center">
                  <span className="text-xs text-gray-400">{item.id}</span>
                  <button className="bg-purple-50 text-purple-700 hover:bg-purple-100 px-4 py-2 rounded-lg font-semibold text-sm transition-colors flex items-center gap-2 group-hover:bg-purple-600 group-hover:text-white">
                    Propose Trade <ArrowRight size={16} />
                  </button>
                </div>
              </div>
            ))}

            {activeTab === 'requests' && mockRequests.map((req) => (
              <div key={req.id} className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm hover:border-orange-300 hover:shadow-md transition-all flex flex-col justify-between group">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center gap-3">
                    <div className="bg-orange-100 p-3 rounded-lg text-orange-600">
                      <RefreshCw size={24} />
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900 text-lg leading-tight">{req.item}</h3>
                      <p className="text-sm font-medium text-gray-500 mt-0.5">Needs: {req.quantity}</p>
                    </div>
                  </div>
                  <span className={`text-[10px] font-bold uppercase px-2 py-1 rounded-md ${
                    req.urgency === 'Critical' ? 'bg-red-100 text-red-700' : 'bg-orange-100 text-orange-700'
                  }`}>
                    {req.urgency}
                  </span>
                </div>

                <div className="flex flex-col gap-2 mb-4 text-sm text-gray-600">
                  <div className="flex items-center gap-2">
                    <Building2 size={16} className="text-gray-400" />
                    <span className="font-medium">{req.ngo}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin size={16} className="text-gray-400" />
                    <span>{req.distance} away</span>
                  </div>
                </div>

                <div className="mt-auto border-t border-gray-100 pt-4 flex justify-between items-center">
                  <span className="text-xs text-gray-400">{req.id}</span>
                  <button className="bg-orange-50 text-orange-700 hover:bg-orange-100 px-4 py-2 rounded-lg font-semibold text-sm transition-colors flex items-center gap-2 group-hover:bg-orange-600 group-hover:text-white">
                    Fulfill Request <ArrowRight size={16} />
                  </button>
                </div>
              </div>
            ))}

          </div>
          
          {/* Empty State Fallback (just in case arrays are empty) */}
          {(activeTab === 'available' && mockAvailable.length === 0) || (activeTab === 'requests' && mockRequests.length === 0) ? (
            <div className="h-64 flex flex-col items-center justify-center text-gray-400">
              <Package size={48} className="mb-4 opacity-20" />
              <p>No items found in this category.</p>
            </div>
          ) : null}

        </div>
      </div>
    </div>
  );
};

export default InventoryShare;