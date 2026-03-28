import React, { useState } from 'react';
import { X, Heart, MapPin, Clock, Tag } from 'lucide-react';

const mockTasks = [
  {
    id: 1,
    title: "Emergency Medical Translator",
    ngo: "Doctors Without Borders",
    location: "Remote / Digital",
    time: "2 hours",
    urgency: "High",
    skills: ["Spanish", "Medical Terms", "Empathy"],
    description: "We need an immediate translator for a remote consultation with a family in a crisis zone."
  },
  {
    id: 2,
    title: "Pack Hygiene Kits",
    ngo: "Red Cross Local",
    location: "Downtown Community Center",
    time: "4 hours",
    urgency: "Medium",
    skills: ["Physical Labor", "Organization"],
    description: "Help us assemble 500 hygiene kits for the displaced families arriving this weekend."
  },
  {
    id: 3,
    title: "Data Entry: handwritten surveys",
    ngo: "Need-Mapper Initiative",
    location: "Remote",
    time: "1 hour chunks",
    urgency: "Low",
    skills: ["Typing", "Attention to Detail"],
    description: "Help us digitize field reports so our crisis maps update faster."
  }
];

const SkillSwipe = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [swiped, setSwiped] = useState(null); // 'left' or 'right'

  const handleSwipe = (direction) => {
    setSwiped(direction);
    setTimeout(() => {
      setCurrentIndex((prev) => prev + 1);
      setSwiped(null);
    }, 300); // Wait for animation
  };

  if (currentIndex >= mockTasks.length) {
    return (
      <div className="h-full flex flex-col items-center justify-center p-8 text-center">
        <Heart size={64} className="text-pink-500 mb-4" />
        <h2 className="text-2xl font-bold text-gray-800">You're all caught up!</h2>
        <p className="text-gray-500 mt-2">We'll notify you when new tasks matching your skills appear.</p>
        <button 
          onClick={() => setCurrentIndex(0)}
          className="mt-6 px-6 py-2 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition"
        >
          Review Passed Tasks
        </button>
      </div>
    );
  }

  const task = mockTasks[currentIndex];

  return (
    <div className="h-full bg-gray-100 flex flex-col items-center py-12 px-4 relative overflow-hidden">
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold text-gray-900">Skill-Swipe</h1>
        <p className="text-gray-600">Find your next impact.</p>
      </div>

      <div className="relative w-full max-w-md h-[500px]">
        {/* Card */}
        <div 
          className={`absolute w-full h-full bg-white rounded-3xl shadow-xl border border-gray-200 p-6 flex flex-col transition-transform duration-300 ease-in-out ${
            swiped === 'right' ? 'translate-x-[150%] rotate-12 opacity-0' : 
            swiped === 'left' ? '-translate-x-[150%] -rotate-12 opacity-0' : 
            'translate-x-0 rotate-0 opacity-100'
          }`}
        >
          {/* Urgency Badge */}
          <div className="flex justify-between items-start mb-4">
            <span className={`px-3 py-1 rounded-full text-xs font-bold ${
              task.urgency === 'High' ? 'bg-red-100 text-red-700' :
              task.urgency === 'Medium' ? 'bg-yellow-100 text-yellow-700' :
              'bg-green-100 text-green-700'
            }`}>
              {task.urgency} Urgency
            </span>
            <span className="text-gray-400 text-sm font-medium">{task.ngo}</span>
          </div>

          <h2 className="text-2xl font-bold text-gray-800 leading-tight mb-2">{task.title}</h2>
          
          <div className="flex flex-col gap-2 mt-4 text-gray-600 text-sm">
            <div className="flex items-center gap-2"><MapPin size={16} className="text-blue-500"/> {task.location}</div>
            <div className="flex items-center gap-2"><Clock size={16} className="text-blue-500"/> {task.time}</div>
          </div>

          <p className="mt-6 text-gray-700 leading-relaxed flex-grow">
            {task.description}
          </p>

          <div className="mt-4 mb-6 flex flex-wrap gap-2">
            {task.skills.map(skill => (
              <span key={skill} className="flex items-center gap-1 bg-gray-100 text-gray-600 px-3 py-1 rounded-full text-xs">
                <Tag size={12}/> {skill}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="flex gap-6 mt-8">
        <button 
          onClick={() => handleSwipe('left')}
          className="w-16 h-16 bg-white rounded-full shadow-lg flex items-center justify-center text-red-500 hover:bg-red-50 hover:scale-110 transition-all border border-gray-100"
        >
          <X size={32} />
        </button>
        <button 
          onClick={() => handleSwipe('right')}
          className="w-16 h-16 bg-white rounded-full shadow-lg flex items-center justify-center text-green-500 hover:bg-green-50 hover:scale-110 transition-all border border-gray-100"
        >
          <Heart size={32} />
        </button>
      </div>
    </div>
  );
};

export default SkillSwipe;