import React from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Map, HeartHandshake, Activity, Box, Users, 
  Smartphone, FileText, Share2, AlertTriangle, MessageSquare, 
  Camera, CheckSquare, Languages, Sun, ArrowRight
} from 'lucide-react';

const modules = [
  { id: 'need-mapper', title: "Need-Mapper", desc: "Live Crisis Map from field surveys", icon: Map, color: "bg-red-500" },
  { id: 'skill-swipe', title: "Skill-Swipe", desc: "Tinder-style app for volunteers", icon: HeartHandshake, color: "bg-pink-500" },
  { id: 'donation-tracker', title: "Donation-Tracker", desc: "Shows donors where money goes", icon: Activity, color: "bg-green-500" },
  { id: 'food-bridge', title: "Food-Bridge", desc: "Connects grocery waste to shelters", icon: Box, color: "bg-orange-500" },
  { id: 'volunteer-route', title: "Volunteer-Route", desc: "Optimizes remote transport routes", icon: Users, color: "bg-blue-500" },
  { id: 'bot-surveys', title: "Crowd-Surveys", desc: "WhatsApp bot for community reports", icon: Smartphone, color: "bg-teal-500" },
  { id: 'impact-ai', title: "Impact-Story AI", desc: "Turns raw data into success stories", icon: FileText, color: "bg-indigo-500" },
  { id: 'inventory-share', title: "Inventory-Share", desc: "Trading platform for NGO supplies", icon: Share2, color: "bg-purple-500" },
  { id: 'crisis-predictor', title: "Crisis-Predictor", desc: "Predicts where needs pop up next", icon: AlertTriangle, color: "bg-red-600" },
  { id: 'triage', title: "Digital-Triage", desc: "Gemini bot for victim interviews", icon: MessageSquare, color: "bg-blue-600" },
  { id: 'digitizer', title: "Paper-Digitizer", desc: "Vision AI for handwritten reports", icon: Camera, color: "bg-gray-600" },
  { id: 'micro-tasks', title: "Micro-Tasker", desc: "15-minute tasks for busy volunteers", icon: CheckSquare, color: "bg-emerald-500" },
  { id: 'language-bridge', title: "Language-Bridge", desc: "Real-time medical translation", icon: Languages, color: "bg-cyan-500" },
  { id: 'solar-mapper', title: "Solar-Grid Mapper", desc: "Identifies houses for solar panels", icon: Sun, color: "bg-yellow-500" },
];

const Dashboard = () => {
  const navigate = useNavigate();

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <div className="mb-10">
        <h1 className="text-3xl font-bold text-gray-900">Command Center</h1>
        <p className="text-gray-500 mt-2">Manage resources, track volunteers, and monitor crises in real-time.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {modules.map((mod) => {
          const Icon = mod.icon;
          return (
            <div 
              key={mod.id} 
              onClick={() => navigate(`/${mod.id}`)}
              className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md hover:-translate-y-1 transition-all cursor-pointer group flex flex-col h-full"
            >
              <div className={`${mod.color} w-12 h-12 rounded-lg flex items-center justify-center text-white mb-4 shadow-sm group-hover:scale-110 transition-transform`}>
                <Icon size={24} />
              </div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">{mod.title}</h3>
              <p className="text-sm text-gray-500 flex-grow">{mod.desc}</p>
              
              <div className="mt-4 flex items-center text-blue-600 text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                Launch Module <ArrowRight size={16} className="ml-1" />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Dashboard;