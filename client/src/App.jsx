import React from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import LandingPage from './pages/LandingPage';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import NeedMapper from './pages/NeedMapper';
import SkillSwipe from './pages/SkillSwipe';
import DonationTracker from './pages/DonationTracker';
import FoodBridge from './pages/FoodBridge';
import MicroTasker from './pages/MicroTasker';
import VolunteerRoute from './pages/VolunteerRoute';
import CrowdSurveys from './pages/CrowdSurveys';
import ImpactStoryAI from './pages/ImpactStoryAI';
import InventoryShare from './pages/InventoryShare';
import CrisisPredictor from './pages/CrisisPredictor';
import DigitalTriage from './pages/DigitalTriage';
import PaperDigitizer from './pages/PaperDigitizer';
import LanguageBridge from './pages/LanguageBridge';
import SolarMapper from './pages/SolarMapper';

function App() {
  const location = useLocation();
  const isAuthPage = location.pathname === '/' || location.pathname === '/login';

  return (
    <div className="flex h-screen bg-gray-50 font-sans">
      {!isAuthPage && <Sidebar />}
        <main className={`flex-1 overflow-y-auto ${isAuthPage ? 'w-full' : ''}`}>
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/login" element={<Login />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/need-mapper" element={<NeedMapper />} />
            <Route path="/skill-swipe" element={<SkillSwipe />} />
            <Route path="/donation-tracker" element={<DonationTracker />} />
            <Route path="/food-bridge" element={<FoodBridge />} />
            <Route path="/micro-tasks" element={<MicroTasker />} />
            <Route path="/volunteer-route" element={<VolunteerRoute />} />
            <Route path="/bot-surveys" element={<CrowdSurveys />} />
            <Route path="/impact-ai" element={<ImpactStoryAI />} />
            <Route path="/inventory-share" element={<InventoryShare />} />
            <Route path="/crisis-predictor" element={<CrisisPredictor />} />
            <Route path="/triage" element={<DigitalTriage />} />
            <Route path="/digitizer" element={<PaperDigitizer />} />
            <Route path="/language-bridge" element={<LanguageBridge />} />
            <Route path="/solar-mapper" element={<SolarMapper />} />
            
            {/* Fallback route */}
            <Route path="*" element={<LandingPage />} /> 
          </Routes>
        </main>
      </div>
  );
}

export default App;