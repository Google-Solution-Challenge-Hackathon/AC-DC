import React, { useState } from 'react';
import { 
  Smartphone, MessageCircle, Bot, AlertTriangle, 
  MapPin, CheckCircle, Globe, ChevronRight, Zap, ShieldAlert 
} from 'lucide-react';

const mockMessages = [
  { 
    id: 'MSG-001', 
    sender: '+1 (555) 019-2834', 
    time: '2 mins ago', 
    preview: 'Necesitamos agua urgente en la escuela central...', 
    urgency: 'Critical',
    status: 'Pending',
    fullText: 'Necesitamos agua urgente en la escuela central. El techo colapsó y hay 40 personas aquí.',
    translated: 'We need water urgently at the central school. The roof collapsed and there are 40 people here.',
    extractedNeed: 'Clean Water, Temporary Shelter',
    extractedLocation: 'Central School (Coordinate Match: 84%)'
  },
  { 
    id: 'MSG-002', 
    sender: '+1 (555) 018-9921', 
    time: '14 mins ago', 
    preview: 'Road is completely blocked by trees on Route 4...', 
    urgency: 'High',
    status: 'Pending',
    fullText: 'Road is completely blocked by trees on Route 4. No trucks can get through to the northern camps.',
    translated: 'Road is completely blocked by trees on Route 4. No trucks can get through to the northern camps.',
    extractedNeed: 'Logistics / Road Clearing',
    extractedLocation: 'Route 4 (Coordinate Match: 95%)'
  },
  { 
    id: 'MSG-003', 
    sender: '+1 (555) 017-3310', 
    time: '1 hour ago', 
    preview: 'The medical tent is running low on bandages...', 
    urgency: 'Medium',
    status: 'Verified',
    fullText: 'The medical tent is running low on bandages and basic pain meds. We can last until tomorrow.',
    translated: 'The medical tent is running low on bandages and basic pain meds. We can last until tomorrow.',
    extractedNeed: 'Medical Supplies',
    extractedLocation: 'Medical Tent A (Coordinate Match: 100%)'
  }
];

const CrowdSurveys = () => {
  const [activeMessage, setActiveMessage] = useState(mockMessages[0]);
  const [showTranslation, setShowTranslation] = useState(true);

  return (
    <div className="p-4 md:p-8 max-w-7xl mx-auto h-full flex flex-col">
      {/* Header */}
      <div className="mb-6 flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900 flex items-center gap-3">
            <Smartphone className="text-teal-500" size={32} />
            Crowd-Sourced Surveys
          </h1>
          <p className="text-gray-500 mt-1 text-sm md:text-base">WhatsApp Bot Inbox & AI Triage Center.</p>
        </div>
        <div className="flex gap-3 bg-white p-2 rounded-lg border border-gray-200 shadow-sm">
          <div className="px-4 py-1 text-center border-r border-gray-200">
            <p className="text-xl font-bold text-gray-900">142</p>
            <p className="text-xs text-gray-500 font-medium uppercase">Reports Today</p>
          </div>
          <div className="px-4 py-1 text-center">
            <p className="text-xl font-bold text-red-600">12</p>
            <p className="text-xs text-red-500 font-medium uppercase">Pending Triage</p>
          </div>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-6 flex-1 min-h-[600px] overflow-hidden">
        
        {/* Left Column: Inbox Queue */}
        <div className="lg:w-1/3 bg-white rounded-xl border border-gray-200 shadow-sm flex flex-col h-full overflow-hidden">
          <div className="p-4 border-b border-gray-100 bg-gray-50 flex justify-between items-center">
            <h2 className="font-semibold text-gray-800 flex items-center gap-2">
              <MessageCircle size={18} className="text-teal-500" />
              Incoming Queue
            </h2>
            <span className="bg-teal-100 text-teal-800 text-xs font-bold px-2 py-1 rounded-full">
              Live Sync
            </span>
          </div>
          
          <div className="flex-1 overflow-y-auto p-2 space-y-2">
            {mockMessages.map(msg => (
              <div 
                key={msg.id}
                onClick={() => setActiveMessage(msg)}
                className={`p-4 rounded-lg border cursor-pointer transition-all duration-200 ${
                  activeMessage.id === msg.id 
                    ? 'bg-teal-50 border-teal-300 shadow-sm' 
                    : 'bg-white border-gray-100 hover:border-teal-200 hover:bg-gray-50'
                }`}
              >
                <div className="flex justify-between items-start mb-2">
                  <span className="font-bold text-gray-900 text-sm">{msg.sender}</span>
                  <span className="text-xs text-gray-400">{msg.time}</span>
                </div>
                <p className="text-sm text-gray-600 line-clamp-2 mb-3">{msg.preview}</p>
                <div className="flex justify-between items-center">
                  <span className={`text-[10px] font-bold uppercase px-2 py-1 rounded-md ${
                    msg.urgency === 'Critical' ? 'bg-red-100 text-red-700' :
                    msg.urgency === 'High' ? 'bg-orange-100 text-orange-700' : 'bg-yellow-100 text-yellow-700'
                  }`}>
                    {msg.urgency}
                  </span>
                  {msg.status === 'Verified' && <CheckCircle size={14} className="text-green-500" />}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Active Conversation & AI Extraction */}
        <div className="lg:w-2/3 flex flex-col gap-6 h-full overflow-hidden">
          
          {/* Top: Chat Interface */}
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm flex-1 flex flex-col overflow-hidden">
            <div className="p-4 border-b border-gray-100 flex justify-between items-center bg-gray-50">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-teal-100 rounded-full flex items-center justify-center text-teal-600">
                  <Bot size={20} />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 text-sm">Bot Session: {activeMessage.sender}</h3>
                  <p className="text-xs text-gray-500">Language Auto-detected: Spanish</p>
                </div>
              </div>
              <button 
                onClick={() => setShowTranslation(!showTranslation)}
                className="flex items-center gap-2 text-sm font-semibold text-blue-600 bg-blue-50 px-3 py-1.5 rounded-lg hover:bg-blue-100 transition-colors"
              >
                <Globe size={16} />
                {showTranslation ? 'Show Original' : 'Translate to English'}
              </button>
            </div>

            <div className="flex-1 p-6 bg-slate-50 overflow-y-auto flex flex-col gap-4">
              {/* Bot Greeting */}
              <div className="flex items-start gap-3 max-w-[80%]">
                <div className="w-8 h-8 bg-teal-100 rounded-full flex items-center justify-center text-teal-600 flex-shrink-0 mt-1">
                  <Bot size={16} />
                </div>
                <div className="bg-white border border-gray-200 p-3 rounded-2xl rounded-tl-sm shadow-sm text-sm text-gray-700">
                  NexaNGO Bot: Please describe the emergency and your location. If you can, send a photo.
                </div>
              </div>

              {/* User Reply */}
              <div className="flex items-start gap-3 max-w-[80%] self-end flex-row-reverse">
                <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center text-gray-500 flex-shrink-0 mt-1">
                  <Smartphone size={16} />
                </div>
                <div className="bg-teal-600 text-white p-3 rounded-2xl rounded-tr-sm shadow-sm text-sm">
                  {showTranslation ? activeMessage.translated : activeMessage.fullText}
                </div>
              </div>
            </div>
          </div>

          {/* Bottom: AI Extraction Panel */}
          <div className="bg-gradient-to-r from-slate-900 to-slate-800 rounded-xl border border-slate-700 shadow-md p-5 text-white flex-shrink-0">
            <h2 className="text-sm font-semibold flex items-center gap-2 mb-4 text-teal-400 uppercase tracking-wider">
              <Zap size={16} />
              AI Insight Extraction
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-5">
              <div className="bg-white/10 rounded-lg p-3 border border-white/5">
                <p className="text-xs text-slate-400 font-medium flex items-center gap-1 mb-1">
                  <AlertTriangle size={14} /> Identified Needs
                </p>
                <p className="text-sm font-semibold text-white">{activeMessage.extractedNeed}</p>
              </div>
              <div className="bg-white/10 rounded-lg p-3 border border-white/5">
                <p className="text-xs text-slate-400 font-medium flex items-center gap-1 mb-1">
                  <MapPin size={14} /> Extracted Location
                </p>
                <p className="text-sm font-semibold text-white">{activeMessage.extractedLocation}</p>
              </div>
            </div>

            <div className="flex gap-3">
              <button className="flex-1 py-2.5 bg-teal-500 hover:bg-teal-400 text-slate-900 font-bold rounded-lg transition-colors flex items-center justify-center gap-2 text-sm shadow-sm">
                <MapPin size={16} />
                Promote to Crisis Map
              </button>
              <button className="flex-1 py-2.5 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-medium rounded-lg transition-colors flex items-center justify-center gap-2 text-sm">
                <ShieldAlert size={16} />
                Flag for Human Review
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default CrowdSurveys;