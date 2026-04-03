import React, { useEffect, useState } from 'react';
import { CheckCircle2, Clock3, Heart, MapPin, ShieldAlert, X } from 'lucide-react';

const initialMockTasks = [
  {
    id: 101,
    title: 'Rapid Relief Inventory Sort Lead',
    ngo: 'CityCare Response Network',
    requiredSkill: 'Warehouse Coordination',
    urgency: 'High',
    location: 'Ward 7 Emergency Depot, East Delhi',
    estimatedTime: '3 hours',
    volunteersNeeded: 4,
    peopleImpacted: 320,
    postedAt: '22 minutes ago',
    summary:
      'Coordinate incoming relief boxes, verify item labels, and route essential medicines and dry food supplies for same-day dispatch.',
  },
  {
    id: 102,
    title: 'Neighborhood Meal Route Volunteer',
    ngo: 'Meals for Tomorrow Foundation',
    requiredSkill: 'Two-Wheeler Delivery',
    urgency: 'Medium',
    location: 'Lajpat Nagar to Jangpura Cluster',
    estimatedTime: '2.5 hours',
    volunteersNeeded: 6,
    peopleImpacted: 140,
    postedAt: '45 minutes ago',
    summary:
      'Deliver pre-packed nutrition kits to elderly households and confirm handoff via simple checklist in the volunteer app.',
  },
  {
    id: 103,
    title: 'Field Data Verification Assistant',
    ngo: 'NeedMapper Collective',
    requiredSkill: 'Data Validation',
    urgency: 'Medium',
    location: 'Remote, with one office visit in Noida Sector 62',
    estimatedTime: '4 hours',
    volunteersNeeded: 3,
    peopleImpacted: 510,
    postedAt: '1 hour ago',
    summary:
      'Cross-check community survey sheets and geo-tags so response teams can prioritize neighborhoods with severe water shortages.',
  },
  {
    id: 104,
    title: 'Emergency Call Translation Support',
    ngo: 'BridgeAid Helpline',
    requiredSkill: 'Hindi to Bengali Translation',
    urgency: 'High',
    location: 'Remote Helpline Desk',
    estimatedTime: '90 minutes',
    volunteersNeeded: 2,
    peopleImpacted: 75,
    postedAt: '12 minutes ago',
    summary:
      'Translate urgent calls between affected families and relief coordinators to speed up ambulance routing and shelter placement.',
  },
  {
    id: 105,
    title: 'Solar Lantern Repair Camp Helper',
    ngo: 'LightForAll Initiative',
    requiredSkill: 'Basic Electrical Repair',
    urgency: 'Low',
    location: 'Govindpuri Community Hall',
    estimatedTime: '5 hours',
    volunteersNeeded: 5,
    peopleImpacted: 210,
    postedAt: '2 hours ago',
    summary:
      'Support technicians by testing battery packs, replacing damaged connectors, and preparing repaired units for evening distribution.',
  },
  {
    id: 106,
    title: 'Safe Shelter Intake Desk',
    ngo: 'HopeLine Alliance',
    requiredSkill: 'People Support and Documentation',
    urgency: 'High',
    location: 'Yamuna Relief Camp Gate 2',
    estimatedTime: '3.5 hours',
    volunteersNeeded: 3,
    peopleImpacted: 190,
    postedAt: '30 minutes ago',
    summary:
      'Help families complete intake forms, allocate sleeping zones, and escalate medical cases to the on-site triage team.',
  },
];

const urgencyStyles = {
  High: 'bg-red-100 text-red-700 border border-red-200',
  Medium: 'bg-amber-100 text-amber-700 border border-amber-200',
  Low: 'bg-emerald-100 text-emerald-700 border border-emerald-200',
};

function SkillSwipe() {
  const [tasks, setTasks] = useState(initialMockTasks);
  const [swipeDirection, setSwipeDirection] = useState('');
  const [acceptedCount, setAcceptedCount] = useState(0);
  const [declinedCount, setDeclinedCount] = useState(0);

  const currentTask = tasks[0];

  const handleDecision = (direction) => {
    if (!currentTask) {
      return;
    }

    setSwipeDirection(direction);
    if (direction === 'right') {
      setAcceptedCount((prev) => prev + 1);
    } else {
      setDeclinedCount((prev) => prev + 1);
    }
  };

  useEffect(() => {
    if (!swipeDirection) {
      return;
    }

    const timeoutId = window.setTimeout(() => {
      setTasks((prev) => prev.slice(1));
      setSwipeDirection('');
    }, 260);

    return () => window.clearTimeout(timeoutId);
  }, [swipeDirection]);

  return (
    <section className="min-h-full bg-gradient-to-b from-slate-50 via-white to-slate-100 px-4 py-10 sm:px-8">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center gap-6">
        <div className="w-full max-w-2xl rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">SkillSwipe</h1>
              <p className="text-sm text-slate-600 sm:text-base">
                Match your skills with nearby NGO missions that need immediate action.
              </p>
            </div>
            <div className="flex items-center gap-2 rounded-xl bg-slate-50 px-3 py-2 text-sm font-medium text-slate-700">
              <span className="text-emerald-600">Accepted: {acceptedCount}</span>
              <span className="text-slate-300">|</span>
              <span className="text-rose-600">Declined: {declinedCount}</span>
            </div>
          </div>
        </div>

        <div className="relative h-[540px] w-full max-w-2xl">
          {currentTask ? (
            <article
              className={`absolute inset-0 flex flex-col rounded-3xl border border-slate-200 bg-white p-6 shadow-xl transition duration-300 ease-out sm:p-8 ${
                swipeDirection === 'right'
                  ? 'translate-x-[120%] rotate-6 opacity-0'
                  : swipeDirection === 'left'
                    ? '-translate-x-[120%] -rotate-6 opacity-0'
                    : 'translate-x-0 rotate-0 opacity-100'
              }`}
            >
              <div className="mb-5 flex flex-wrap items-start justify-between gap-3">
                <span
                  className={`rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wide ${urgencyStyles[currentTask.urgency]}`}
                >
                  {currentTask.urgency} Urgency
                </span>
                <p className="text-sm font-medium text-slate-500">Posted {currentTask.postedAt}</p>
              </div>

              <h2 className="text-2xl font-bold leading-tight text-slate-900 sm:text-3xl">{currentTask.title}</h2>
              <p className="mt-2 text-sm font-semibold text-slate-600 sm:text-base">{currentTask.ngo}</p>

              <div className="mt-6 grid gap-3 rounded-2xl bg-slate-50 p-4 text-sm text-slate-700 sm:grid-cols-2">
                <div className="flex items-center gap-2">
                  <ShieldAlert className="h-4 w-4 text-sky-600" />
                  <span className="font-medium">Skill: {currentTask.requiredSkill}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock3 className="h-4 w-4 text-sky-600" />
                  <span>Estimated Time: {currentTask.estimatedTime}</span>
                </div>
                <div className="flex items-center gap-2 sm:col-span-2">
                  <MapPin className="h-4 w-4 text-sky-600" />
                  <span>{currentTask.location}</span>
                </div>
              </div>

              <p className="mt-6 flex-grow text-sm leading-relaxed text-slate-700 sm:text-base">{currentTask.summary}</p>

              <div className="mt-6 grid grid-cols-2 gap-3 rounded-2xl border border-slate-200 bg-white p-4 text-center">
                <div>
                  <p className="text-xl font-bold text-slate-900">{currentTask.volunteersNeeded}</p>
                  <p className="text-xs uppercase tracking-wide text-slate-500">Volunteers Needed</p>
                </div>
                <div>
                  <p className="text-xl font-bold text-slate-900">{currentTask.peopleImpacted}</p>
                  <p className="text-xs uppercase tracking-wide text-slate-500">People Impacted</p>
                </div>
              </div>
            </article>
          ) : (
            <div className="absolute inset-0 flex flex-col items-center justify-center rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-md">
              <CheckCircle2 className="h-16 w-16 text-emerald-500" />
              <h2 className="mt-4 text-2xl font-bold text-slate-900">No more tasks available in your area</h2>
              <p className="mt-2 max-w-md text-sm text-slate-600 sm:text-base">
                You have reviewed all currently active opportunities. Check back soon for new missions posted by partner NGOs.
              </p>
              <button
                type="button"
                onClick={() => {
                  setTasks(initialMockTasks);
                  setAcceptedCount(0);
                  setDeclinedCount(0);
                }}
                className="mt-6 rounded-xl bg-sky-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-sky-700 active:scale-[0.98]"
              >
                Reload Nearby Tasks
              </button>
            </div>
          )}
        </div>

        <div className="flex items-center gap-5">
          <button
            type="button"
            onClick={() => handleDecision('left')}
            disabled={!currentTask || Boolean(swipeDirection)}
            className="inline-flex h-14 w-36 items-center justify-center gap-2 rounded-full border border-rose-200 bg-rose-50 text-sm font-semibold text-rose-700 transition hover:bg-rose-100 active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-50"
          >
            <X className="h-5 w-5" />
            Decline
          </button>

          <button
            type="button"
            onClick={() => handleDecision('right')}
            disabled={!currentTask || Boolean(swipeDirection)}
            className="inline-flex h-14 w-36 items-center justify-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 text-sm font-semibold text-emerald-700 transition hover:bg-emerald-100 active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Heart className="h-5 w-5" />
            Accept
          </button>
        </div>
      </div>
    </section>
  );
}

export default SkillSwipe;