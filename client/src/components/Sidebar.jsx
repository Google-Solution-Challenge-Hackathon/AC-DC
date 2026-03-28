import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  Globe, HeartHandshake, Map, Box, Activity, 
  Users, Smartphone, FileText, Share2, AlertTriangle, 
  MessageSquare, Camera, CheckSquare, Languages, Sun, LogOut
} from 'lucide-react';

const Sidebar = () => {
  const location = useLocation();

  const navItems = [
    { name: 'Dashboard', path: '/dashboard', icon: Globe },
    { name: 'Need-Mapper', path: '/need-mapper', icon: Map },
    { name: 'Skill-Swipe', path: '/skill-swipe', icon: HeartHandshake },
    { name: 'Donation-Tracker', path: '/donation-tracker', icon: Activity },
    { name: 'Food-Bridge', path: '/food-bridge', icon: Box },
    { name: 'Volunteer-Route', path: '/volunteer-route', icon: Users },
    { name: 'WhatsApp Bot', path: '/bot-surveys', icon: Smartphone },
    { name: 'Impact-Story AI', path: '/impact-ai', icon: FileText },
    { name: 'Inventory-Share', path: '/inventory-share', icon: Share2 },
    { name: 'Crisis-Predictor', path: '/crisis-predictor', icon: AlertTriangle },
    { name: 'Digital-Triage', path: '/triage', icon: MessageSquare },
    { name: 'Paper-Digitizer', path: '/digitizer', icon: Camera },
    { name: 'Micro-Tasker', path: '/micro-tasks', icon: CheckSquare },
    { name: 'Language-Bridge', path: '/language-bridge', icon: Languages },
    { name: 'Solar Mapper', path: '/solar-mapper', icon: Sun },
  ];

  return (
    <div className="w-64 bg-slate-900 h-full shadow-xl hidden md:flex flex-col">
      <div className="p-6 border-b border-slate-700">
        <h1 className="text-2xl font-bold text-white tracking-wider flex items-center gap-2">
          <Globe className="text-blue-400" />
          NexaNGO
        </h1>
        <p className="text-slate-400 text-xs mt-1">Smart Resource Allocation</p>
      </div>
      
      <div className="flex-1 overflow-y-auto py-4">
        <nav className="space-y-1 px-3">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.name}
                to={item.path}
                className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  isActive 
                    ? 'bg-blue-600 text-white' 
                    : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                }`}
              >
                <Icon size={18} />
                {item.name}
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="p-4 border-t border-slate-700">
        <Link 
          to="/"
          className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium text-red-400 hover:bg-slate-800 hover:text-red-300 transition-colors"
        >
          <LogOut size={18} />
          Sign Out
        </Link>
      </div>
    </div>
  );
};

export default Sidebar;