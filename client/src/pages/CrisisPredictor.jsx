import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  BarChart3,
  Cpu,
  Gauge,
  Radar,
  ShieldAlert,
  Siren,
  TrendingUp,
} from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';

const historicalData = [
  { month: 'Oct', floods: 18, medicalShortages: 26, foodCrises: 14 },
  { month: 'Nov', floods: 22, medicalShortages: 20, foodCrises: 17 },
  { month: 'Dec', floods: 27, medicalShortages: 29, foodCrises: 21 },
  { month: 'Jan', floods: 14, medicalShortages: 31, foodCrises: 24 },
  { month: 'Feb', floods: 19, medicalShortages: 25, foodCrises: 20 },
  { month: 'Mar', floods: 24, medicalShortages: 34, foodCrises: 28 },
];

const predictionAlerts = [
  {
    id: 'AL-01',
    region: 'Ashta Urban Belt',
    confidenceScore: '87%',
    recommendedAction:
      'Pre-stage 3 mobile water tankers and activate ward-level ration points within 72 hours.',
  },
  {
    id: 'AL-02',
    region: 'Bhopal Peri-Industrial Corridor',
    confidenceScore: '74%',
    recommendedAction:
      'Move emergency medicine pallets to Hamidia and JP district nodes before weekly demand spike.',
  },
  {
    id: 'AL-03',
    region: 'Sehore-Ashta Rural Link',
    confidenceScore: '68%',
    recommendedAction:
      'Deploy rescue boat teams and satellite communication kits to flood-prone access bridges.',
  },
];

const currentWeekBurnRate = [
  { resource: 'Medical Kits', burnRate: 82 },
  { resource: 'Food Packs', burnRate: 67 },
  { resource: 'Water Units', burnRate: 91 },
  { resource: 'Shelter Cots', burnRate: 58 },
  { resource: 'Fuel Reserve', burnRate: 73 },
];

const burnColors = ['#22d3ee', '#60a5fa', '#818cf8', '#f59e0b', '#f43f5e'];

const CrisisPredictor = () => {
  const [activeAlertId, setActiveAlertId] = useState(predictionAlerts[0].id);

  const activeAlert = useMemo(
    () => predictionAlerts.find((alert) => alert.id === activeAlertId) || predictionAlerts[0],
    [activeAlertId],
  );

  const kpiMetrics = useMemo(() => {
    const latestMonth = historicalData[historicalData.length - 1];
    const systemStress = Math.round((latestMonth.floods + latestMonth.medicalShortages + latestMonth.foodCrises) / 3);

    return [
      { label: 'Active Alerts', value: predictionAlerts.length, icon: Siren, tone: 'text-rose-300' },
      { label: 'System Stress Index', value: `${systemStress}/100`, icon: Gauge, tone: 'text-cyan-300' },
      { label: 'Models Running', value: '12', icon: Cpu, tone: 'text-indigo-300' },
      { label: 'Escalation Watch', value: activeAlert.confidenceScore, icon: Radar, tone: 'text-amber-300' },
    ];
  }, [activeAlert]);

  return (
    <section className="min-h-full bg-slate-950 px-4 py-6 text-slate-100 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-[1500px] grid-rows-[auto_auto_1fr] gap-5">
        <header className="rounded-2xl border border-slate-800 bg-gradient-to-r from-slate-950 via-slate-900 to-slate-950 p-5 shadow-[0_0_30px_rgba(6,182,212,0.12)]">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h1 className="flex items-center gap-3 text-2xl font-bold tracking-wide sm:text-3xl">
                <TrendingUp className="h-8 w-8 text-cyan-300" />
                Crisis Predictor AI Console
              </h1>
              <p className="mt-1 text-sm text-slate-400 sm:text-base">
                Forecasting humanitarian stress patterns for proactive resource allocation.
              </p>
            </div>
            <div className="rounded-lg border border-slate-700 bg-slate-900/70 px-4 py-2 text-xs uppercase tracking-[0.2em] text-cyan-300">
              Predictive Mode: Live
            </div>
          </div>
        </header>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
          {kpiMetrics.map((kpi) => {
            const Icon = kpi.icon;
            return (
              <article
                key={kpi.label}
                className="rounded-xl border border-slate-800 bg-slate-900/70 p-4 backdrop-blur-sm transition hover:border-cyan-500/40"
              >
                <div className="mb-3 flex items-center justify-between">
                  <p className="text-xs uppercase tracking-[0.16em] text-slate-400">{kpi.label}</p>
                  <Icon className={`h-4 w-4 ${kpi.tone}`} />
                </div>
                <p className="text-3xl font-bold text-slate-100">{kpi.value}</p>
              </article>
            );
          })}
        </div>

        <div className="grid grid-cols-1 gap-5 xl:grid-cols-12">
          <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4 xl:col-span-12">
            <div className="mb-4 flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.16em] text-slate-300">
              <BarChart3 className="h-4 w-4 text-cyan-300" />
              6-Month Crisis Trend Signal
            </div>
            <div className="h-[320px] w-full">
              <ResponsiveContainer>
                <LineChart data={historicalData} margin={{ top: 12, right: 18, left: 0, bottom: 8 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                  <XAxis dataKey="month" stroke="#94a3b8" tick={{ fill: '#94a3b8', fontSize: 12 }} />
                  <YAxis stroke="#94a3b8" tick={{ fill: '#94a3b8', fontSize: 12 }} />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#020617', border: '1px solid #334155', borderRadius: '10px' }}
                    labelStyle={{ color: '#cbd5e1' }}
                  />
                  <Legend wrapperStyle={{ color: '#cbd5e1', fontSize: '12px' }} />
                  <Line type="monotone" dataKey="floods" stroke="#22d3ee" strokeWidth={3} dot={{ r: 3 }} />
                  <Line type="monotone" dataKey="medicalShortages" stroke="#f43f5e" strokeWidth={3} dot={{ r: 3 }} />
                  <Line type="monotone" dataKey="foodCrises" stroke="#f59e0b" strokeWidth={3} dot={{ r: 3 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4 xl:col-span-7">
            <div className="mb-4 flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.16em] text-slate-300">
              <ShieldAlert className="h-4 w-4 text-indigo-300" />
              Current Week Resource Burn Rate
            </div>
            <div className="h-[300px] w-full">
              <ResponsiveContainer>
                <BarChart data={currentWeekBurnRate} margin={{ top: 8, right: 12, left: 0, bottom: 18 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                  <XAxis
                    dataKey="resource"
                    stroke="#94a3b8"
                    tick={{ fill: '#94a3b8', fontSize: 11 }}
                    interval={0}
                    angle={-8}
                    textAnchor="end"
                  />
                  <YAxis stroke="#94a3b8" tick={{ fill: '#94a3b8', fontSize: 12 }} domain={[0, 100]} />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#020617', border: '1px solid #334155', borderRadius: '10px' }}
                    labelStyle={{ color: '#cbd5e1' }}
                  />
                  <Bar dataKey="burnRate" radius={[8, 8, 0, 0]}>
                    {currentWeekBurnRate.map((entry, index) => (
                      <Cell key={`${entry.resource}-${index}`} fill={burnColors[index % burnColors.length]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4 xl:col-span-5">
            <div className="mb-4 flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.16em] text-slate-300">
              <AlertTriangle className="h-4 w-4 text-rose-300" />
              Prediction Alerts
            </div>
            <div className="space-y-3">
              {predictionAlerts.map((alert) => {
                const confidenceValue = Number.parseInt(alert.confidenceScore.replace('%', ''), 10);
                const isActive = activeAlert.id === alert.id;

                return (
                  <button
                    key={alert.id}
                    type="button"
                    onClick={() => setActiveAlertId(alert.id)}
                    className={`w-full rounded-xl border p-4 text-left transition-all ${
                      isActive
                        ? 'border-cyan-400/60 bg-slate-800 shadow-[0_0_20px_rgba(34,211,238,0.16)]'
                        : 'border-slate-700 bg-slate-900 hover:border-slate-500'
                    }`}
                  >
                    <div className="mb-2 flex items-start justify-between gap-3">
                      <p className="text-sm font-semibold text-slate-100">{alert.region}</p>
                      <span className="rounded-md bg-rose-500/20 px-2 py-1 text-xs font-semibold text-rose-300">
                        {alert.confidenceScore}
                      </span>
                    </div>

                    <p className="text-xs leading-relaxed text-slate-300">{alert.recommendedAction}</p>

                    <div className="mt-3">
                      <div className="mb-1 flex justify-between text-[11px] uppercase tracking-[0.14em] text-slate-400">
                        <span>Confidence</span>
                        <span>{alert.confidenceScore}</span>
                      </div>
                      <div className="h-2 w-full overflow-hidden rounded-full bg-slate-700">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-indigo-400 transition-all duration-500"
                          style={{ width: `${confidenceValue}%` }}
                        />
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CrisisPredictor;