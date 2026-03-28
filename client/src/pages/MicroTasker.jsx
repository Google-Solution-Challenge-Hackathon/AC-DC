import React, { useState } from 'react';
import { Clock, Zap, Star, CheckCircle, ChevronRight, FileText, Globe, Phone } from 'lucide-react';

const availableTasks = [
  { id: 'MT-01', title: "Translate a Medical Flyer", category: "Language", time: "15 mins", points: 50, icon: Globe, color: "text-blue-500", bg: "bg-blue-100" },
  { id: 'MT-02', title: "Verify Shelter Coordinates", category: "Data", time: "5 mins", points: 20, icon: FileText, color: "text-emerald-500", bg: "bg-emerald-100" },
  { id: 'MT-03', title: "Call Driver for ETA", category: "Logistics", time: "10 mins", points: 35, icon: Phone, color: "text-amber-500", bg: "bg-amber-100" },
  { id: 'MT-04', title: "Tag Damage in Drone Photos", category: "Vision", time: "15 mins", points: 60, icon: Zap, color: "text-purple-500", bg: "bg-purple-100" },
];

const MicroTasker = () => {
  const [activeTask, setActiveTask] = useState(null);

  return (
    <div className="p-8 max-w-5xl mx-auto h-full flex flex-col">
      {/* Header & Gamification Stats */}
      <div className="mb-8 flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Micro-Tasker</h1>
          <p className="text-gray-500 mt-1">Got 10 minutes? Make an impact right now.</p>
        </div>
        <div className="flex gap-4">
          <div className="bg-white px-4 py-2 rounded-lg border border-gray-200 shadow-sm flex items-center gap-2">
            <Clock size={18} className="text-blue-500" />
            <div>
              <p className="text-xs text-gray-500 font-medium">Time Donated</p>
              <p className="text-sm font-bold text-gray-900">4h 15m</p>
            </div>
          </div>
          <div className="bg-white px-4 py-2 rounded-lg border border-gray-200 shadow-sm flex items-center gap-2">
            <Star size={18} className="text-yellow-500" />
            <div>
              <p className="text-xs text-gray-500 font-medium">Impact Points</p>
              <p className="text-sm font-bold text-gray-900">1,250 XP</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 flex-1">
        
        {/* Left Column: Task Board */}
        <div className="lg:col-span-2 bg-white rounded-xl border border-gray-200 shadow-sm flex flex-col overflow-hidden">
          <div className="p-5 border-b border-gray-100 bg-gray-50">
            <h2 className="font-semibold text-gray-800 flex items-center gap-2">
              <Zap size={18} className="text-yellow-500" />
              Bite-Sized Tasks Available
            </h2>
          </div>
          
          <div className="p-4 grid grid-cols-1 md:grid-cols-2 gap-4 flex-1 overflow-y-auto bg-gray-50/50">
            {availableTasks.map((task) => {
              const Icon = task.icon;
              return (
                <div 
                  key={task.id} 
                  className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm hover:shadow-md hover:border-blue-300 transition-all cursor-pointer group flex flex-col justify-between h-40"
                  onClick={() => setActiveTask(task)}
                >
                  <div className="flex justify-between items-start mb-2">
                    <div className={`${task.bg} ${task.color} p-2 rounded-lg`}>
                      <Icon size={20} />
                    </div>
                    <span className="flex items-center gap-1 text-xs font-bold text-gray-500 bg-gray-100 px-2 py-1 rounded-md">
                      <Clock size={12} /> {task.time}
                    </span>
                  </div>
                  
                  <div>
                    <h3 className="font-bold text-gray-800 leading-tight">{task.title}</h3>
                    <p className="text-xs text-gray-400 mt-1">{task.category}</p>
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-gray-50 pt-3">
                    <span className="text-xs font-bold text-yellow-600 flex items-center gap-1">
                      <Star size={12} /> +{task.points} XP
                    </span>
                    <span className="text-sm text-blue-600 font-medium opacity-0 group-hover:opacity-100 transition-opacity flex items-center">
                      Claim <ChevronRight size={16} />
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Column: Active Task Workspace */}
        <div className="lg:col-span-1 bg-white rounded-xl border border-gray-200 shadow-sm flex flex-col">
          <div className="p-5 border-b border-gray-100 bg-gray-50">
            <h2 className="font-semibold text-gray-800 flex items-center gap-2">
              <CheckCircle size={18} className="text-green-500" />
              Active Workspace
            </h2>
          </div>

          <div className="p-6 flex-1 flex flex-col items-center justify-center text-center bg-gray-50/30">
            {!activeTask ? (
              <>
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4 text-gray-400">
                  <Zap size={32} />
                </div>
                <h3 className="text-lg font-bold text-gray-700">Ready to help?</h3>
                <p className="text-sm text-gray-500 mt-2 max-w-[200px]">Select a task from the board to begin your micro-volunteering session.</p>
              </>
            ) : (
              <div className="w-full flex flex-col h-full">
                <div className="flex-1 flex flex-col items-center justify-center">
                  <activeTask.icon size={48} className={`${activeTask.color} mb-4`} />
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{activeTask.title}</h3>
                  <p className="text-sm text-gray-500 mb-6">Complete this task to earn {activeTask.points} impact points.</p>
                  
                  {/* Fake action button depending on task */}
                  <button className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg transition-colors shadow-sm mb-3">
                    Launch Task Interface
                  </button>
                  <button 
                    onClick={() => setActiveTask(null)}
                    className="w-full py-2 bg-white border border-gray-200 hover:bg-gray-50 text-gray-600 font-medium rounded-lg transition-colors"
                  >
                    Release Task
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
};

export default MicroTasker;