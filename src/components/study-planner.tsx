"use client";

import { useMemo, useState } from "react";

const plans: Record<string, string[]> = {
  "CA Foundation": ["Principles of Accounting", "Business Laws", "Quantitative Aptitude", "Business Economics"],
  "CA Intermediate": ["Advanced Accounting", "Corporate Laws", "Taxation", "Costing", "Auditing", "Financial Management"],
  "CA Final": ["Financial Reporting", "Advanced Financial Management", "Audit", "Direct Tax", "Indirect Tax"],
  "CMA Foundation": ["Fundamentals of Business Laws", "Fundamentals of Accounting", "Fundamentals of Economics", "Fundamentals of Business Mathematics"],
  "CMA Intermediate": ["Business Laws", "Financial Accounting", "Direct Taxation", "Cost Accounting", "Operations Management", "Management Accounting"],
  "CMA Final": ["Corporate Financial Reporting", "Strategic Financial Management", "Direct Tax", "Indirect Tax", "Cost and Management Audit"],
};

const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

export function StudyPlanner() {
  const levels = Object.keys(plans);
  const [level, setLevel] = useState(levels[0]);
  const [hours, setHours] = useState(4);
  const [attempt, setAttempt] = useState("May");
  const subjects = plans[level];
  const week = useMemo(() => days.map((day, index) => ({
    day,
    subject: subjects[index % subjects.length],
    focus: index === 6 ? "Revision and a short test" : index % 2 === 0 ? "Concept class and notes" : "Question practice",
  })), [subjects]);

  return (
    <div className="rounded-3xl border border-sky-100 bg-white p-6 shadow-card sm:p-8">
      <div className="grid gap-4 md:grid-cols-3">
        <label className="text-sm font-semibold text-ink">Level
          <select className="field mt-1" value={level} onChange={(event) => setLevel(event.target.value)}>
            {levels.map((item) => <option key={item}>{item}</option>)}
          </select>
        </label>
        <label className="text-sm font-semibold text-ink">Attempt
          <select className="field mt-1" value={attempt} onChange={(event) => setAttempt(event.target.value)}>
            {["January", "May", "June", "September", "November", "December"].map((item) => <option key={item}>{item}</option>)}
          </select>
        </label>
        <label className="text-sm font-semibold text-ink">Hours a day: {hours}
          <input className="mt-3 w-full accent-sky-600" type="range" min={2} max={10} value={hours} onChange={(event) => setHours(Number(event.target.value))} />
        </label>
      </div>
      <p className="mt-4 text-sm text-slate-600">{level} · {attempt} attempt · {hours} hours a day, rotating {subjects.length} subjects and leaving Sunday for revision.</p>
      <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {week.map((slot) => (
          <article key={slot.day} className="rounded-2xl bg-sky-50 p-4">
            <p className="text-xs font-bold uppercase tracking-wide text-purple">{slot.day}</p>
            <p className="mt-1 font-display text-base font-semibold text-ink">{slot.subject}</p>
            <p className="mt-1 text-sm text-slate-600">{slot.focus} · {slot.day === "Sunday" ? Math.max(2, hours - 1) : hours} hrs</p>
          </article>
        ))}
      </div>
    </div>
  );
}
