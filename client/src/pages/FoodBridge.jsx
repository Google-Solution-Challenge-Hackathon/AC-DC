import React from 'react';
import { Truck, Store, Home, Clock, ArrowRight, PackageOpen } from 'lucide-react';

const availableSurplus = [
  { id: 'FB-01', store: "FreshMart Downtown", items: "Produce & Bakery", weight: "45 lbs", expiresIn: "2 hours", urgency: "High" },
  { id: 'FB-02', store: "WholeFoods West", items: "Dairy & Deli", weight: "20 lbs", expiresIn: "4 hours", urgency: "Medium" },
  { id: 'FB-03', store: "Local Grocer Market", items: "Canned Goods", weight: "150 lbs", expiresIn: "48 hours", urgency: "Low" },
];

const activeRoutes = [
  { id: 'RT-88', driver: "Sarah J.", from: "FreshMart Downtown", to: "Hope Shelter", status: "In Transit", eta: "15 mins" },
  { id: 'RT-89', driver: "Mike T.", from: "Trader Joe's", to: "Community Kitchen", status: "Picking Up", eta: "45 mins" },
];

const FoodBridge = () => {
  return (
    <div className="p-8 max-w-7xl mx-auto h-full flex flex-col">
      {/* Header */}
      <div className="mb-8 flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Food-Bridge</h1>
          <p className="text-gray-500 mt-1">Real-time rescue and routing for perishable surplus.</p>
        </div>
        <div className="bg-green-50 text-green-700 px-4 py-2 rounded-lg border border-green-200 flex items-center gap-2 font-semibold">
          <PackageOpen size={20} />
          2,450 lbs Rescued This Week
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 flex-1">
        
        {/* Left Column: Surplus Waiting for Pickup */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm flex flex-col">
          <div className="p-5 border-b border-gray-100 bg-gray-50 flex justify-between items-center rounded-t-xl">
            <h2 className="font-semibold text-gray-800 flex items-center gap-2">
              <Store size={18} className="text-orange-500" />
              Available Surplus
            </h2>
            <span className="bg-orange-100 text-orange-700 text-xs font-bold px-2 py-1 rounded-full">
              {availableSurplus.length} Pending
            </span>
          </div>
          
          <div className="p-2 flex-1 overflow-y-auto">
            {availableSurplus.map((item) => (
              <div key={item.id} className="p-4 mb-2 hover:bg-gray-50 rounded-lg border border-gray-100 transition-all flex justify-between items-center group">
                <div>
                  <h3 className="font-bold text-gray-800">{item.store}</h3>
                  <p className="text-sm text-gray-500 mt-1">{item.items} • {item.weight}</p>
                </div>
                <div className="text-right flex flex-col items-end">
                  <span className={`text-xs font-bold px-2 py-1 rounded-md flex items-center gap-1 mb-2 ${
                    item.urgency === 'High' ? 'bg-red-100 text-red-700' : 
                    item.urgency === 'Medium' ? 'bg-yellow-100 text-yellow-700' : 'bg-green-100 text-green-700'
                  }`}>
                    <Clock size={12} />
                    Expires in {item.expiresIn}
                  </span>
                  <button className="text-sm text-blue-600 font-medium opacity-0 group-hover:opacity-100 transition-opacity flex items-center">
                    Dispatch Driver <ArrowRight size={14} className="ml-1" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Active Rescue Routes */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm flex flex-col">
          <div className="p-5 border-b border-gray-100 bg-gray-50 flex justify-between items-center rounded-t-xl">
            <h2 className="font-semibold text-gray-800 flex items-center gap-2">
              <Truck size={18} className="text-blue-500" />
              Active Rescues
            </h2>
            <span className="bg-blue-100 text-blue-700 text-xs font-bold px-2 py-1 rounded-full">
              {activeRoutes.length} En Route
            </span>
          </div>

          <div className="p-2 flex-1 overflow-y-auto">
            {activeRoutes.map((route) => (
              <div key={route.id} className="p-4 mb-2 hover:bg-gray-50 rounded-lg border border-gray-100 transition-all">
                <div className="flex justify-between items-start mb-3">
                  <div className="flex items-center gap-2">
                    <div className="bg-blue-100 p-2 rounded-full text-blue-600">
                      <Truck size={16} />
                    </div>
                    <div>
                      <p className="font-bold text-gray-800 text-sm">{route.driver}</p>
                      <p className="text-xs text-gray-500">{route.id}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-xs font-bold bg-gray-100 text-gray-600 px-2 py-1 rounded-md inline-block mb-1">
                      {route.status}
                    </span>
                    <p className="text-xs text-blue-600 font-medium">ETA: {route.eta}</p>
                  </div>
                </div>

                <div className="flex items-center justify-between text-sm text-gray-600 bg-gray-50 p-3 rounded-lg border border-gray-100">
                  <div className="flex items-center gap-2 max-w-[40%]">
                    <Store size={14} className="text-gray-400 flex-shrink-0" />
                    <span className="truncate" title={route.from}>{route.from}</span>
                  </div>
                  <ArrowRight size={14} className="text-gray-300 flex-shrink-0" />
                  <div className="flex items-center gap-2 max-w-[40%]">
                    <Home size={14} className="text-gray-400 flex-shrink-0" />
                    <span className="truncate" title={route.to}>{route.to}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

export default FoodBridge;