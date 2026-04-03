import React, { useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Camera, Database, FileCode2, Save, UploadCloud } from 'lucide-react';

const extractedMockData = {
  documentId: 'doc-8842',
  type: 'Field Report',
  location: 'Kothri Kalan',
  criticalNeeds: ['Tents', 'Water Purifiers'],
  confidenceScore: 0.94,
};

const PaperDigitizer = () => {
  const [hasUploaded, setHasUploaded] = useState(false);
  const [streamedLines, setStreamedLines] = useState([]);
  const [streamProgress, setStreamProgress] = useState(0);
  const terminalRef = useRef(null);

  const outputLines = useMemo(
    () => [
      '[VISION-AI] Input image accepted.',
      '[VISION-AI] Handwriting detection: 3 blocks.',
      '[OCR] Parsing entity: documentId = "doc-8842"',
      '[OCR] Parsing entity: type = "Field Report"',
      '[NLP] Geolocation inference: location = "Kothri Kalan"',
      '[NLP] Critical need extracted: "Tents"',
      '[NLP] Critical need extracted: "Water Purifiers"',
      '[SCORING] confidenceScore = 0.94',
      '[SERIALIZER] Final object assembled.',
      JSON.stringify(extractedMockData, null, 2),
    ],
    [],
  );

  useEffect(() => {
    if (!hasUploaded) {
      return;
    }

    setStreamedLines([]);
    setStreamProgress(0);

    let index = 0;
    const interval = window.setInterval(() => {
      index += 1;
      setStreamedLines(outputLines.slice(0, index));
      setStreamProgress(Math.round((index / outputLines.length) * 100));

      if (index >= outputLines.length) {
        window.clearInterval(interval);
      }
    }, 350);

    return () => window.clearInterval(interval);
  }, [hasUploaded, outputLines]);

  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
    }
  }, [streamedLines]);

  return (
    <section className="min-h-full bg-slate-100 p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl">
        <header className="mb-6">
          <h1 className="flex items-center gap-3 text-2xl font-bold text-slate-900 sm:text-3xl">
            <Camera className="h-8 w-8 text-emerald-600" />
            Paper Digitizer
          </h1>
          <p className="mt-1 text-sm text-slate-600 sm:text-base">
            OCR simulation pipeline for converting handwritten NGO field logs into structured digital records.
          </p>
        </header>

        <div className="grid min-h-[620px] grid-cols-1 gap-5 lg:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="mb-4 text-sm font-semibold uppercase tracking-[0.14em] text-slate-500">Scanner</h2>

            {!hasUploaded ? (
              <button
                type="button"
                onClick={() => setHasUploaded(true)}
                className="flex h-[500px] w-full flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-300 bg-slate-50 px-8 text-center transition hover:border-emerald-400 hover:bg-emerald-50"
              >
                <UploadCloud className="mb-3 h-12 w-12 text-slate-400" />
                <p className="text-lg font-semibold text-slate-800">Drop a field-report image to begin OCR</p>
                <p className="mt-1 text-sm text-slate-500">Simulated upload will trigger laser scan and structured extraction</p>
              </button>
            ) : (
              <div className="relative h-[500px] overflow-hidden rounded-xl border border-slate-300 bg-slate-100 p-4">
                <div className="relative h-full rounded-lg border border-slate-300 bg-white p-6 shadow-inner">
                  <div
                    className="absolute inset-0 opacity-35"
                    style={{
                      backgroundImage: 'linear-gradient(#d1d5db 1px, transparent 1px)',
                      backgroundSize: '100% 2rem',
                    }}
                  />
                  <div className="relative z-10 whitespace-pre-line font-serif text-[15px] italic leading-8 text-slate-700">
                    1. Shelter tents urgent for 58 families. {'\n'}
                    2. Borewell down since last night, potable water exhausted. {'\n'}
                    3. Two children reported with dehydration symptoms. {'\n'}
                    4. Request dispatch before sunset.
                  </div>

                  <motion.div
                    className="pointer-events-none absolute left-0 right-0 h-1.5 bg-emerald-400/80 shadow-[0_0_20px_rgba(74,222,128,0.9)]"
                    animate={{ y: ['0%', '100%', '0%'] }}
                    transition={{ duration: 2.2, repeat: Infinity, ease: 'linear' }}
                  />
                </div>
              </div>
            )}
          </div>

          <div className="flex min-h-0 flex-col rounded-2xl border border-emerald-900 bg-black text-emerald-300 shadow-[0_12px_40px_rgba(0,0,0,0.35)]">
            <div className="flex items-center justify-between border-b border-emerald-900 px-4 py-3">
              <h2 className="flex items-center gap-2 font-mono text-sm font-semibold uppercase tracking-[0.15em]">
                <FileCode2 className="h-4 w-4" />
                Output Terminal
              </h2>
              <span className="rounded-full border border-emerald-800 bg-emerald-900/30 px-2 py-1 font-mono text-[11px]">
                STREAM {streamProgress}%
              </span>
            </div>

            <div className="px-4 pt-3">
              <div className="h-2 w-full overflow-hidden rounded-full bg-emerald-950">
                <div
                  className="h-full bg-gradient-to-r from-emerald-500 to-lime-300 transition-all duration-300"
                  style={{ width: `${streamProgress}%` }}
                />
              </div>
            </div>

            <div ref={terminalRef} className="mt-3 flex-1 overflow-y-auto px-4 pb-4 font-mono text-sm leading-6">
              {!hasUploaded ? (
                <p className="text-emerald-600">$ waiting_for_document_input...</p>
              ) : (
                streamedLines.map((line, index) => (
                  <pre key={`${index}-${line.slice(0, 8)}`} className="whitespace-pre-wrap break-words text-emerald-300">
                    {line}
                  </pre>
                ))
              )}
            </div>

            <div className="border-t border-emerald-900 px-4 py-3">
              {streamProgress === 100 ? (
                <button
                  type="button"
                  className="inline-flex items-center gap-2 rounded-lg border border-emerald-600 bg-emerald-700/20 px-4 py-2 font-mono text-sm font-semibold text-emerald-200 transition hover:bg-emerald-700/35"
                >
                  <Save className="h-4 w-4" />
                  Save to Database
                </button>
              ) : (
                <p className="flex items-center gap-2 font-mono text-xs text-emerald-600">
                  <Database className="h-4 w-4" />
                  commit_locked_until_stream_completion
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PaperDigitizer;