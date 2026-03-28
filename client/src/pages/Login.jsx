import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Globe, Lock } from 'lucide-react';

const Login = () => {
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    navigate('/dashboard'); // Simulates successful login
  };

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-3xl shadow-xl p-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/10 rounded-full blur-[80px] pointer-events-none"></div>

        <div className="flex flex-col items-center mb-8">
          <Globe className="text-blue-500 mb-4" size={48} />
          <h2 className="text-3xl font-bold text-white tracking-tight">Welcome Back</h2>
          <p className="text-slate-400 mt-2 text-sm">Secure access to NexaNGO Command Center</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-5 relative z-10">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Organization Email</label>
            <input 
              type="email" 
              defaultValue="demo@nexango.org"
              className="w-full bg-slate-950 border border-slate-800 text-white rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
              required 
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Password</label>
            <input 
              type="password" 
              defaultValue="••••••••"
              className="w-full bg-slate-950 border border-slate-800 text-white rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
              required 
            />
          </div>

          <div className="flex items-center justify-between text-sm">
            <label className="flex items-center text-slate-400 gap-2 cursor-pointer">
              <input type="checkbox" className="rounded border-slate-700 bg-slate-800 text-blue-500 focus:ring-blue-500 focus:ring-offset-slate-900" defaultChecked />
              Remember me
            </label>
            <span className="text-blue-400 hover:text-blue-300 cursor-pointer transition">Forgot password?</span>
          </div>

          <button 
            type="submit" 
            className="w-full py-3.5 mt-4 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-semibold shadow-lg shadow-blue-600/20 transition flex items-center justify-center gap-2"
          >
            <Lock size={18} />
            Authenticate
          </button>
        </form>
        
        <div className="mt-8 pt-6 border-t border-slate-800 text-center">
          <p className="text-sm text-slate-500">
            For emergency demo access, just click authenticate.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
