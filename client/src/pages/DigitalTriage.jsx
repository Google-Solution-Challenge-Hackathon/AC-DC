import React, { useState } from 'react';
import { Stethoscope, Activity, Bot, User, AlertCircle, Check, Clock, ChevronRight } from 'lucide-react';

const mockQueue = [
  { id: 'DT-01', name: 'Anonymous User (SMS)', age: 'Est. 40s', urgency: 'Immediate', issue: 'Severe bleeding, leg injury', aiScore: 98, time: '2 mins ago' },
  { id: 'DT-02', name: 'Maria G.', age: '65', urgency: 'Delayed', issue: 'Shortness of breath, no medication', aiScore: 75, time: '12 mins ago' },
  { id: 'DT-03', name: 'Family of 4', age: 'Mixed', urgency: 'Minor', issue: 'Needs clean water, minor scrapes', aiScore: 30, time: '22 mins ago' }
];

const DigitalTriage = () => {
  const [activePatient, setActivePatient] = useState(mockQueue[0]);

  return (
    <div className="p-4 md:p-8 max-w-7xl mx-auto h-full flex flex-col">
      <div className="mb-6 flex justify-between items-end">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900 flex items-center gap-3">
            <Stethoscope className="text-red-500" size={32} />
            Digital-Triage
          </h1>
          <p className="text-gray-500 mt-1">AI-assisted patient intake and prioritization queue.</p>
        </div>
        <div className="text-right">
          <span className="text-sm font-bold text-red-600 bg-red-100 px-3 py-1 rounded-full animate-pulse">
            1 Immediate Priority
          </span>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-6 flex-1 min-h-[600px]">
        {/* Triage Queue */}
        <div className="lg:w-1/3 bg-white rounded-xl border border-gray-200 shadow-sm flex flex-col">
          <div className="p-4 border-b border-gray-100 bg-gray-50 font-semibold text-gray-800 flex items-center gap-2">
            <Activity size={18} className="text-red-500" /> Intake Queue
          </div>
          <div className="flex-1 overflow-y-auto p-2">
            {mockQueue.map(patient => (
              <div 
                key={patient.id} 
                onClick={() => setActivePatient(patient)}
                className={`p-4 mb-2 rounded-lg border cursor-pointer transition-all ${activePatient.id === patient.id ? 'bg-red-50 border-red-200' : 'hover:bg-gray-50 border-gray-100'}`}
              >
                <div className="flex justify-between mb-1">
                  <span className="font-bold text-gray-900">{patient.name}</span>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase ${patient.urgency === 'Immediate' ? 'bg-red-600 text-white' : patient.urgency === 'Delayed' ? 'bg-yellow-400 text-yellow-900' : 'bg-green-100 text-green-700'}`}>
                    {patient.urgency}
                  </span>
                </div>
                <p className="text-sm text-gray-600 line-clamp-1">{patient.issue}</p>
                <div className="text-xs text-gray-400 mt-2 flex justify-between items-center">
                  <span><Clock size={12} className="inline mr-1"/>{patient.time}</span>
                  <span className="font-semibold text-red-500">Score: {patient.aiScore}/100</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* AI Interview Transcript */}
        <div className="lg:w-2/3 bg-white rounded-xl border border-gray-200 shadow-sm flex flex-col">
          <div className="p-4 border-b border-gray-100 bg-gray-50 flex justify-between items-center">
            <h2 className="font-semibold text-gray-800 flex items-center gap-2">
              <Bot size={18} className="text-blue-500" /> AI Interview Transcript
            </h2>
            <button className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2 transition-colors shadow-sm">
              Dispatch Medic <ChevronRight size={16} />
            </button>
          </div>
          <div className="flex-1 p-6 bg-slate-50 overflow-y-auto space-y-4">
            <div className="bg-white border border-gray-200 p-4 rounded-xl shadow-sm text-sm">
              <strong className="text-gray-900 flex items-center gap-2 mb-2"><User size={16}/> Victim:</strong>
              <p className="text-gray-700">"Help, a wall collapsed. My leg is trapped and bleeding heavily. I feel dizzy."</p>
            </div>
            <div className="bg-blue-50 border border-blue-100 p-4 rounded-xl shadow-sm text-sm ml-8">
              <strong className="text-blue-800 flex items-center gap-2 mb-2"><Bot size={16}/> Gemini Triage Bot:</strong>
              <p className="text-blue-900">"I am dispatching help immediately. Stay calm. Can you apply pressure to the bleeding with a cloth? Are you alone?"</p>
            </div>
            <div className="bg-white border border-gray-200 p-4 rounded-xl shadow-sm text-sm">
              <strong className="text-gray-900 flex items-center gap-2 mb-2"><User size={16}/> Victim:</strong>
              <p className="text-gray-700">"Yes, I tied my shirt around it. Alone."</p>
            </div>
            
            <div className="mt-8 border-t border-gray-200 pt-4">
              <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">AI Extracted Vitals</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                 <div className="bg-red-50 text-red-800 p-3 rounded-lg border border-red-100 text-sm font-semibold">Trauma: Severe</div>
                 <div className="bg-yellow-50 text-yellow-800 p-3 rounded-lg border border-yellow-100 text-sm font-semibold">Mobility: Trapped</div>
                 <div className="bg-orange-50 text-orange-800 p-3 rounded-lg border border-orange-100 text-sm font-semibold">Risk: Shock</div>
                 <div className="bg-green-50 text-green-800 p-3 rounded-lg border border-green-100 text-sm font-semibold">Status: Conscious</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DigitalTriage;