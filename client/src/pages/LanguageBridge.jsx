import React, { useEffect, useMemo, useState } from 'react';
import { Activity, Globe2, Mic, ShieldCheck } from 'lucide-react';

const patientWords = ['Mera', 'pet', 'bahut', 'dard', 'kar', 'raha', 'hai'];
const doctorWords = ['Patient', 'reports', 'severe', 'abdominal', 'pain'];
const highConfidenceTerms = new Set(['severe', 'abdominal', 'pain']);

const LanguageBridge = () => {
  const [isRecording, setIsRecording] = useState(false);
  const [patientStream, setPatientStream] = useState('');
  const [doctorStream, setDoctorStream] = useState('');
  const [waveBars, setWaveBars] = useState(Array.from({ length: 24 }, () => 8));

  useEffect(() => {
    if (!isRecording) {
      return;
    }

    let patientIndex = 0;
    let doctorIndex = 0;

    const patientInterval = window.setInterval(() => {
      if (patientIndex >= patientWords.length) {
        window.clearInterval(patientInterval);
        return;
      }

      setPatientStream((prev) => `${prev}${prev ? ' ' : ''}${patientWords[patientIndex]}...`);
      patientIndex += 1;
    }, 620);

    const doctorInterval = window.setInterval(() => {
      if (doctorIndex >= doctorWords.length) {
        window.clearInterval(doctorInterval);
        return;
      }

      setDoctorStream((prev) => `${prev}${prev ? ' ' : ''}${doctorWords[doctorIndex]}`);
      doctorIndex += 1;
    }, 820);

    const waveformInterval = window.setInterval(() => {
      setWaveBars((prev) => prev.map(() => Math.floor(Math.random() * 46) + 8));
    }, 160);

    return () => {
      window.clearInterval(patientInterval);
      window.clearInterval(doctorInterval);
      window.clearInterval(waveformInterval);
    };
  }, [isRecording]);

  const doctorTokens = useMemo(() => doctorStream.split(' ').filter(Boolean), [doctorStream]);

  const initializeLink = () => {
    setPatientStream('');
    setDoctorStream('');
    setIsRecording(true);
  };

  return (
    <section className="min-h-full bg-slate-950 p-4 text-slate-100 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl">
        <header className="mb-5 rounded-2xl border border-teal-900 bg-gradient-to-r from-slate-950 to-slate-900 px-5 py-4">
          <h1 className="flex items-center gap-3 text-2xl font-bold tracking-tight sm:text-3xl">
            <Globe2 className="h-8 w-8 text-teal-300" />
            Language Bridge: Medical Link Terminal
          </h1>
          <p className="mt-1 text-sm text-slate-400 sm:text-base">
            High-contrast triage communications channel between local patients and international responders.
          </p>
        </header>

        <div className="mb-5 rounded-2xl border border-slate-800 bg-slate-900 p-4">
          <div className="mb-3 flex items-center justify-between">
            <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">
              <Activity className="h-4 w-4 text-teal-300" />
              Live Audio Visualizer
            </p>
            <button
              type="button"
              onClick={initializeLink}
              className="inline-flex items-center gap-2 rounded-lg bg-teal-500 px-4 py-2 text-sm font-bold text-slate-950 transition hover:bg-teal-400"
            >
              <Mic className="h-4 w-4" />
              Initialize Link
            </button>
          </div>

          <div className="flex h-16 items-end gap-1 rounded-lg border border-slate-800 bg-slate-950 px-3 py-2">
            {waveBars.map((height, index) => (
              <div
                key={index}
                className={`w-full rounded-t ${isRecording ? 'bg-teal-400' : 'bg-slate-700'}`}
                style={{ height: isRecording ? `${height}px` : '8px', transition: 'height 120ms linear' }}
              />
            ))}
          </div>
        </div>

        <div className="grid min-h-[520px] grid-cols-1 gap-5 lg:grid-cols-2">
          <article className="rounded-2xl border border-slate-800 bg-slate-900 p-5">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-amber-300">Local Audio Feed (Hindi)</p>
            <div className="h-[420px] rounded-xl border border-slate-800 bg-slate-950 p-4">
              <p className="text-sm leading-7 text-slate-200">
                {patientStream || 'Awaiting patient speech...'}
              </p>
            </div>
          </article>

          <article className="rounded-2xl border border-slate-800 bg-slate-900 p-5">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-cyan-300">Processed Translation (English)</p>
            <div className="h-[420px] rounded-xl border border-slate-800 bg-slate-950 p-4">
              <div className="flex flex-wrap gap-2">
                {doctorTokens.length === 0 && <p className="text-sm text-slate-400">Translation stream not started...</p>}

                {doctorTokens.map((token, index) => {
                  const normalized = token.toLowerCase().replace(/[^a-z]/g, '');
                  const isMedicalKeyword = highConfidenceTerms.has(normalized);

                  return (
                    <span
                      key={`${token}-${index}`}
                      className={`rounded-md px-2 py-1 text-sm ${
                        isMedicalKeyword ? 'bg-emerald-900/40 text-emerald-200 border border-emerald-700' : 'bg-slate-800 text-slate-200'
                      }`}
                    >
                      {token}
                      {isMedicalKeyword && (
                        <span className="ml-2 inline-flex items-center gap-1 rounded-full bg-emerald-500/20 px-2 py-0.5 text-[10px] font-bold uppercase text-emerald-300">
                          <ShieldCheck className="h-3 w-3" />
                          High Confidence
                        </span>
                      )}
                    </span>
                  );
                })}
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
};

export default LanguageBridge;