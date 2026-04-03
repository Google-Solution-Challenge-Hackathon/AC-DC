import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Activity, Bot, MapPinned, SendHorizontal, ShieldAlert, User } from 'lucide-react';

const DigitalTriage = () => {
  const [chatHistory, setChatHistory] = useState([
    {
      id: 'msg-1',
      sender: 'bot',
      text: 'Emergency triage channel connected. Please describe what happened, your location, and immediate injuries.',
    },
  ]);
  const [inputText, setInputText] = useState('');
  const [liveAssessment, setLiveAssessment] = useState({
    severity: 'Pending',
    location: 'Unknown',
    requiredResource: 'Scanning...',
    confidence: 0,
  });

  const scrollRef = useRef(null);
  const timeoutRef = useRef(null);

  const severityBadgeClass = useMemo(() => {
    if (liveAssessment.severity === 'CRITICAL') {
      return 'bg-red-500/20 text-red-300 border border-red-500/30';
    }
    if (liveAssessment.severity === 'MODERATE') {
      return 'bg-amber-500/20 text-amber-300 border border-amber-500/30';
    }
    return 'bg-slate-700 text-slate-300 border border-slate-600';
  }, [liveAssessment.severity]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [chatHistory]);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        window.clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const handleSubmit = (event) => {
    event.preventDefault();
    const trimmed = inputText.trim();

    if (!trimmed) {
      return;
    }

    const userMessage = {
      id: `msg-${Date.now()}`,
      sender: 'user',
      text: trimmed,
    };

    setChatHistory((prev) => [...prev, userMessage]);
    setInputText('');

    if (timeoutRef.current) {
      window.clearTimeout(timeoutRef.current);
    }

    timeoutRef.current = window.setTimeout(() => {
      const botMessage = {
        id: `msg-${Date.now() + 1}`,
        sender: 'bot',
        text: 'Understood. I have logged the location. Are there any injuries or signs of heavy bleeding?',
      };

      setChatHistory((prev) => [...prev, botMessage]);
      setLiveAssessment({
        severity: 'CRITICAL',
        location: 'Ashta Sector 4',
        requiredResource: 'Ambulance + Trauma Team',
        confidence: 85,
      });
    }, 1500);
  };

  return (
    <section className="min-h-full bg-slate-100 p-4 sm:p-6 lg:p-8">
      <div className="mx-auto grid h-[calc(100vh-5rem)] max-w-[1500px] grid-cols-1 gap-5 lg:grid-cols-10">
        <div className="flex h-full min-h-0 flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm lg:col-span-6">
          <div className="border-b border-slate-100 bg-slate-50 px-5 py-4">
            <h1 className="flex items-center gap-2 text-xl font-bold text-slate-900 sm:text-2xl">
              <Bot className="h-6 w-6 text-sky-600" />
              Digital Triage Chat
            </h1>
            <p className="mt-1 text-sm text-slate-600">AI-assisted intake conversation for emergency response routing.</p>
          </div>

          <div ref={scrollRef} className="flex-1 space-y-4 overflow-y-auto bg-slate-50 p-5">
            {chatHistory.map((message) => {
              const isBot = message.sender === 'bot';

              return (
                <div key={message.id} className={`flex ${isBot ? 'justify-start' : 'justify-end'}`}>
                  <div
                    className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm shadow-sm sm:max-w-[75%] ${
                      isBot
                        ? 'bg-white text-slate-800 border border-slate-200'
                        : 'bg-sky-600 text-white border border-sky-500'
                    }`}
                  >
                    <div className="mb-1 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide opacity-80">
                      {isBot ? <Bot className="h-3.5 w-3.5" /> : <User className="h-3.5 w-3.5" />}
                      {isBot ? 'Triage Bot' : 'User'}
                    </div>
                    <p className="leading-relaxed">{message.text}</p>
                  </div>
                </div>
              );
            })}
          </div>

          <form onSubmit={handleSubmit} className="border-t border-slate-200 bg-white p-4">
            <div className="flex items-center gap-3 rounded-xl border border-slate-300 bg-white p-2 focus-within:border-sky-500">
              <input
                type="text"
                value={inputText}
                onChange={(event) => setInputText(event.target.value)}
                placeholder="Describe the emergency situation..."
                className="w-full bg-transparent px-2 py-2 text-sm text-slate-800 outline-none placeholder:text-slate-400"
              />
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-lg bg-sky-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-sky-700 active:scale-[0.98]"
              >
                Send
                <SendHorizontal className="h-4 w-4" />
              </button>
            </div>
          </form>
        </div>

        <aside className="flex h-full min-h-0 flex-col overflow-hidden rounded-2xl border border-slate-800 bg-slate-950 text-slate-100 shadow-lg lg:col-span-4">
          <div className="border-b border-slate-800 px-5 py-4">
            <h2 className="flex items-center gap-2 text-lg font-bold tracking-wide text-cyan-300">
              <Activity className="h-5 w-5" />
              Live Telemetry / Triage Analysis
            </h2>
            <p className="mt-1 text-xs uppercase tracking-[0.16em] text-slate-400">Natural Language Parsing</p>
          </div>

          <div className="flex-1 space-y-4 overflow-y-auto p-5">
            <div className="rounded-xl border border-slate-800 bg-slate-900 p-4">
              <p className="mb-2 text-xs uppercase tracking-[0.16em] text-slate-400">Severity</p>
              <span className={`inline-block rounded-full px-3 py-1 text-xs font-bold uppercase ${severityBadgeClass}`}>
                {liveAssessment.severity}
              </span>
            </div>

            <div className="rounded-xl border border-slate-800 bg-slate-900 p-4">
              <p className="mb-2 text-xs uppercase tracking-[0.16em] text-slate-400">Parsed Location</p>
              <div className="flex items-center gap-2 text-sm font-semibold text-slate-100">
                <MapPinned className="h-4 w-4 text-cyan-300" />
                {liveAssessment.location}
              </div>
            </div>

            <div className="rounded-xl border border-slate-800 bg-slate-900 p-4">
              <p className="mb-2 text-xs uppercase tracking-[0.16em] text-slate-400">Required Resource</p>
              <div className="flex items-center gap-2 text-sm font-semibold text-slate-100">
                <ShieldAlert className="h-4 w-4 text-amber-300" />
                {liveAssessment.requiredResource}
              </div>
            </div>

            <div className="rounded-xl border border-slate-800 bg-slate-900 p-4">
              <div className="mb-2 flex items-center justify-between text-xs uppercase tracking-[0.16em] text-slate-400">
                <span>Extraction Confidence</span>
                <span>{liveAssessment.confidence}%</span>
              </div>
              <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-700">
                <div
                  className={`h-full rounded-full transition-all duration-700 ${
                    liveAssessment.confidence >= 80
                      ? 'bg-gradient-to-r from-red-500 to-orange-400'
                      : 'bg-gradient-to-r from-cyan-500 to-blue-500'
                  }`}
                  style={{ width: `${liveAssessment.confidence}%` }}
                />
              </div>
              <p className="mt-2 text-xs text-slate-400">AI confidence rises as more situational details are captured.</p>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
};

export default DigitalTriage;