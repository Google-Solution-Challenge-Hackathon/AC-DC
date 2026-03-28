import React, { useState } from 'react';
import { 
  Sparkles, FileText, BarChart3, Settings2, 
  Copy, Download, Share2, Wand2, CheckCircle2 
} from 'lucide-react';

const mockCampaigns = [
  { id: 'c1', name: 'Operation Clean Water', metrics: 'Fixed 3 pumps, restored water to 600 people, zero new cholera cases.' },
  { id: 'c2', name: 'Winter Shelter Drive', metrics: 'Distributed 1,200 blankets, housed 450 families, 4-hour average response time.' }
];

const generatedMockStory = `The sun was just beginning to set over the village when the final pump clicked into place. For the 600 residents here, the sound of rushing water wasn't just a convenience—it was a lifeline. 

Over the past two weeks, our dedicated ground teams, supported by your generous contributions to Operation Clean Water, worked around the clock to repair three critical water infrastructures. 

Before this intervention, families walked up to four miles a day just to secure water that often wasn't safe to drink. Today, we are thrilled to report zero new cases of waterborne illnesses in the sector. 

This isn't just about infrastructure; it's about health, dignity, and giving children the time to return to school instead of fetching water. Thank you for making this reality possible.`;

const ImpactStoryAI = () => {
  const [isGenerating, setIsGenerating] = useState(false);
  const [story, setStory] = useState('');
  const [copied, setCopied] = useState(false);

  const handleGenerate = () => {
    setIsGenerating(true);
    setStory('');
    // Simulate API delay
    setTimeout(() => {
      setStory(generatedMockStory);
      setIsGenerating(false);
    }, 1500);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(story);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="p-4 md:p-8 max-w-7xl mx-auto h-full flex flex-col">
      {/* Header */}
      <div className="mb-6 flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900 flex items-center gap-3">
            <Sparkles className="text-indigo-500" size={32} />
            Impact-Story AI
          </h1>
          <p className="text-gray-500 mt-1 text-sm md:text-base">Turn raw field data into compelling donor communications.</p>
        </div>
        <div className="bg-indigo-50 text-indigo-700 px-4 py-2 rounded-lg border border-indigo-100 flex items-center gap-2 font-semibold text-sm">
          <FileText size={18} />
          42 Stories Generated This Month
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-6 flex-1 min-h-[600px]">
        
        {/* Left Column: AI Configuration Panel */}
        <div className="lg:w-1/3 bg-white rounded-xl border border-gray-200 shadow-sm flex flex-col p-5">
          <div className="flex items-center gap-2 border-b border-gray-100 pb-4 mb-4">
            <Settings2 size={20} className="text-gray-500" />
            <h2 className="font-semibold text-gray-800">Generation Parameters</h2>
          </div>

          <div className="space-y-5 flex-1 overflow-y-auto pr-2">
            {/* Data Source Selection */}
            <div>
              <label className="text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
                <BarChart3 size={16} className="text-blue-500" />
                Select Data Source (Campaign)
              </label>
              <select className="w-full border border-gray-300 rounded-lg p-2.5 text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none bg-gray-50">
                <option value="">-- Choose Campaign Metrics --</option>
                {mockCampaigns.map(c => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </select>
            </div>

            {/* Target Audience */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Target Audience</label>
              <div className="grid grid-cols-2 gap-2">
                {['Major Donors', 'Email Newsletter', 'Social Media (IG/Twitter)', 'Annual Report'].map(aud => (
                  <label key={aud} className="border border-gray-200 rounded-lg p-2 flex items-center gap-2 cursor-pointer hover:bg-gray-50 transition-colors">
                    <input type="radio" name="audience" className="text-indigo-600 focus:ring-indigo-500" defaultChecked={aud === 'Email Newsletter'} />
                    <span className="text-xs font-medium text-gray-700">{aud}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Tone of Voice */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Tone & Style</label>
              <select className="w-full border border-gray-300 rounded-lg p-2.5 text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none bg-gray-50">
                <option>Inspiring & Emotional</option>
                <option>Data-Driven & Professional</option>
                <option>Urgent & Action-Oriented</option>
                <option>Gratitude & Community-Focused</option>
              </select>
            </div>
            
            {/* Additional Context */}
            <div>
               <label className="block text-sm font-medium text-gray-700 mb-2">Additional Context (Optional)</label>
               <textarea 
                 rows="3" 
                 placeholder="E.g., Mention the specific village name, or thank our corporate sponsor..."
                 className="w-full border border-gray-300 rounded-lg p-2.5 text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none bg-gray-50 resize-none"
               ></textarea>
            </div>
          </div>

          <button 
            onClick={handleGenerate}
            disabled={isGenerating}
            className={`mt-4 w-full py-3 rounded-lg font-bold text-white flex justify-center items-center gap-2 transition-all shadow-sm ${
              isGenerating ? 'bg-indigo-400 cursor-not-allowed' : 'bg-indigo-600 hover:bg-indigo-700'
            }`}
          >
            {isGenerating ? (
              <><Wand2 size={18} className="animate-spin" /> Synthesizing Data...</>
            ) : (
              <><Sparkles size={18} /> Generate Impact Story</>
            )}
          </button>
        </div>

        {/* Right Column: Document Editor / Output */}
        <div className="lg:w-2/3 bg-white rounded-xl border border-gray-200 shadow-sm flex flex-col overflow-hidden">
          <div className="p-4 border-b border-gray-100 bg-gray-50 flex justify-between items-center">
            <h2 className="font-semibold text-gray-800">Generated Draft</h2>
            <div className="flex gap-2">
              <button 
                onClick={handleCopy}
                disabled={!story}
                className={`p-2 rounded-md border transition-colors flex items-center gap-2 text-sm font-medium ${
                  story ? 'bg-white border-gray-300 text-gray-700 hover:bg-gray-50' : 'bg-gray-100 border-transparent text-gray-400 cursor-not-allowed'
                }`}
              >
                {copied ? <CheckCircle2 size={16} className="text-green-600" /> : <Copy size={16} />}
                {copied ? 'Copied!' : 'Copy'}
              </button>
              <button 
                disabled={!story}
                className={`p-2 rounded-md border transition-colors ${
                  story ? 'bg-white border-gray-300 text-gray-700 hover:bg-gray-50' : 'bg-gray-100 border-transparent text-gray-400 cursor-not-allowed'
                }`}
              >
                <Download size={16} />
              </button>
              <button 
                disabled={!story}
                className={`p-2 rounded-md border transition-colors ${
                  story ? 'bg-indigo-50 border-indigo-200 text-indigo-700 hover:bg-indigo-100' : 'bg-gray-100 border-transparent text-gray-400 cursor-not-allowed'
                }`}
              >
                <Share2 size={16} />
              </button>
            </div>
          </div>
          
          <div className="flex-1 p-8 bg-[#fafafa] overflow-y-auto">
            {!story && !isGenerating ? (
              <div className="h-full flex flex-col items-center justify-center text-center text-gray-400">
                <FileText size={48} className="mb-4 opacity-20" />
                <p>Configure parameters on the left and click Generate.</p>
              </div>
            ) : (
              <div className="max-w-2xl mx-auto bg-white p-8 rounded-lg shadow-sm border border-gray-100 min-h-full">
                {isGenerating ? (
                  <div className="space-y-4 animate-pulse">
                    <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                    <div className="h-4 bg-gray-200 rounded w-full"></div>
                    <div className="h-4 bg-gray-200 rounded w-5/6"></div>
                    <div className="h-4 bg-gray-200 rounded w-full mt-8"></div>
                    <div className="h-4 bg-gray-200 rounded w-4/5"></div>
                  </div>
                ) : (
                  <div className="prose prose-indigo max-w-none">
                    {story.split('\n\n').map((paragraph, idx) => (
                      <p key={idx} className="text-gray-700 leading-relaxed mb-4">{paragraph}</p>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
};

export default ImpactStoryAI;