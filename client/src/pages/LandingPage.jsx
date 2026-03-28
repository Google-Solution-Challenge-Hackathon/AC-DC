import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Globe, Shield, Zap, ArrowRight, HeartHandshake } from 'lucide-react';

const LandingPage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-slate-950 text-white flex flex-col font-sans overflow-hidden">
      {/* Navbar */}
      <nav className="p-6 md:px-12 flex justify-between items-center border-b border-slate-800">
        <div className="flex items-center gap-2">
          <Globe className="text-blue-500" size={28} />
          <span className="text-2xl font-bold tracking-wider">NexaNGO</span>
        </div>
        <button 
          onClick={() => navigate('/login')}
          className="px-6 py-2 rounded-full border border-slate-700 hover:bg-slate-800 transition text-sm font-medium"
        >
          Sign In
        </button>
      </nav>

      {/* Hero Section */}
      <div className="flex-1 flex flex-col items-center justify-center text-center p-6 mt-12 relative z-10">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/20 rounded-full blur-[120px] -z-10 pointer-events-none"></div>
        
        <span className="px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-semibold tracking-wide mb-6">
          AI-Powered Crisis Response
        </span>
        
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight max-w-4xl leading-tight">
          Smart Resource Allocation for <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">
            Global Impact.
          </span>
        </h1>
        
        <p className="mt-6 text-slate-400 max-w-2xl text-lg md:text-xl leading-relaxed">
          NexaNGO integrates live mapping, predictive AI, and blockchain tracking to ensure resources, volunteers, and aid reach the right places at exactly the right time.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row gap-4">
          <button 
            onClick={() => navigate('/login')}
            className="px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-full font-semibold transition flex items-center justify-center gap-2 shadow-lg shadow-blue-600/30"
          >
            Access Command Center <ArrowRight size={18} />
          </button>
        </div>

        {/* Feature Highlights */}
        <div className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl w-full">
          <div className="p-6 bg-slate-900 border border-slate-800 rounded-2xl">
            <Zap className="text-yellow-400 mb-4" size={32} />
            <h3 className="text-xl font-bold mb-2">Real-time Triage</h3>
            <p className="text-slate-400 text-sm">AI instantly prioritizes field reports, SMS logic via Gemini, and handwritten surveys.</p>
          </div>
          <div className="p-6 bg-slate-900 border border-slate-800 rounded-2xl">
            <Globe className="text-emerald-400 mb-4" size={32} />
            <h3 className="text-xl font-bold mb-2">Live Need-Mapping</h3>
            <p className="text-slate-400 text-sm">Visualize crises globally and deploy volunteer fleets with hyper-accurate routing.</p>
          </div>
          <div className="p-6 bg-slate-900 border border-slate-800 rounded-2xl">
            <Shield className="text-indigo-400 mb-4" size={32} />
            <h3 className="text-xl font-bold mb-2">Verified Donations</h3>
            <p className="text-slate-400 text-sm">Blockchain-styled transparency lets donors see exactly where their funds physically go.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;
