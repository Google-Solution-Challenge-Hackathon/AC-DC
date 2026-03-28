import React, { useState } from 'react';
import { Mic, Globe2, Volume2 } from 'lucide-react';

const LanguageBridge = () => {
  const [recording, setRecording] = useState(false);

  return (
    <div className="p-4 md:p-8 max-w-5xl mx-auto h-full flex flex-col">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900 flex items-center justify-center gap-3">
          <Globe2 className="text-cyan-500" size={32} />
          Language-Bridge
        </h1>
        <p className="text-gray-500 mt-2">Real-time medical voice translation.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-0 border border-gray-200 rounded-2xl shadow-lg overflow-hidden flex-1 max-h-[600px] bg-white">
        
        {/* Doctor Side (English) */}
        <div className="p-8 flex flex-col items-center justify-center bg-gray-50 border-b md:border-b-0 md:border-r border-gray-200 relative">
          <div className="absolute top-4 left-4 bg-white px-3 py-1 rounded-full text-xs font-bold text-gray-600 border border-gray-200 shadow-sm">
            Doctor (English)
          </div>
          <p className="text-xl md:text-2xl text-gray-800 font-medium text-center mb-8 h-24 flex items-center">
            "Where exactly does it hurt when you breathe?"
          </p>
          <button 
            onClick={() => setRecording(!recording)}
            className={`w-20 h-20 rounded-full flex items-center justify-center shadow-lg transition-all ${recording ? 'bg-red-500 text-white animate-pulse' : 'bg-cyan-600 text-white hover:bg-cyan-700'}`}
          >
            <Mic size={32} />
          </button>
        </div>

        {/* Patient Side (Local Language - e.g. Swahili) */}
        <div className="p-8 flex flex-col items-center justify-center bg-cyan-900 text-white relative">
          <div className="absolute top-4 right-4 bg-cyan-800 px-3 py-1 rounded-full text-xs font-bold text-cyan-200 border border-cyan-700 shadow-sm">
            Patient (Swahili)
          </div>
          <p className="text-xl md:text-2xl font-medium text-center mb-8 h-24 flex items-center text-cyan-50">
            "Inauma wapi hasa unapopumua?"
          </p>
          <button className="w-20 h-20 rounded-full flex items-center justify-center shadow-lg bg-cyan-800 text-cyan-400 hover:text-white transition-all border border-cyan-700">
            <Volume2 size={32} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default LanguageBridge;