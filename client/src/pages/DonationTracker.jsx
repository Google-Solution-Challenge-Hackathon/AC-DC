import React from 'react';
import { ArrowRight, DollarSign, CheckCircle, Target } from 'lucide-react';

const mockDonations = [
  { id: 'TXN-092', amount: 500, fund: "Clean Water Initiative", status: "Deployed", impact: "Fixed main pump in Village Outskirts. Restored water to 200 people.", date: "Today, 10:30 AM" },
  { id: 'TXN-091', amount: 150, fund: "Emergency Medical", status: "In Transit", impact: "Purchased 10 sterile bandage kits for Sector 4 Clinic.", date: "Yesterday" },
  { id: 'TXN-090', amount: 1000, fund: "Shelter Logistics", status: "Deployed", impact: "Funded rerouting of 3 food trucks via Route B.", date: "Oct 24, 2023" },
];

const DonationTracker = () => {
  return (
    <div className="p-8 max-w-5xl mx-auto">
      <div className="mb-8 flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Donation-Tracker</h1>
          <p className="text-gray-500 mt-1">Transparent impact tracking from wallet to field.</p>
        </div>
        <div className="text-right">
          <p className="text-sm text-gray-500 font-medium">Total Tracked Impact</p>
          <p className="text-3xl font-bold text-green-600">$1,650.00</p>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="p-5 border-b border-gray-100 bg-gray-50 grid grid-cols-12 gap-4 font-semibold text-gray-600 text-sm">
          <div className="col-span-3">Transaction / Fund</div>
          <div className="col-span-2">Amount</div>
          <div className="col-span-2">Status</div>
          <div className="col-span-5">Direct Impact</div>
        </div>

        <div className="divide-y divide-gray-100">
          {mockDonations.map((tx) => (
            <div key={tx.id} className="p-5 grid grid-cols-12 gap-4 items-center hover:bg-gray-50 transition-colors">
              <div className="col-span-3">
                <p className="font-bold text-gray-900 text-sm">{tx.id}</p>
                <p className="text-xs text-gray-500 mt-1">{tx.fund}</p>
              </div>
              
              <div className="col-span-2 flex items-center text-gray-900 font-medium">
                <DollarSign size={16} className="text-green-500 mr-1" />
                {tx.amount}
              </div>

              <div className="col-span-2">
                <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ${
                  tx.status === 'Deployed' ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'
                }`}>
                  {tx.status === 'Deployed' ? <CheckCircle size={12} /> : <Target size={12} />}
                  {tx.status}
                </span>
              </div>

              <div className="col-span-5 flex items-start gap-3">
                <ArrowRight size={16} className="text-gray-400 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-sm text-gray-800">{tx.impact}</p>
                  <p className="text-xs text-gray-400 mt-1">{tx.date}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DonationTracker;