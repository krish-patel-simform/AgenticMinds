import React from 'react';
import { sx } from '../lib/style.js';
import { buildMonthGrid } from '../lib/helpers.js';

// Days-of-month that carry an event dot in this demo month.
const EVENT_DAYS = [5, 7, 8, 9, 12, 15, 18, 22, 25, 29];

const AGENDA = [
  { time: '11:30 AM', title: 'AI Interview — Sneha Iyer', sub: 'Data Scientist · auto-conducted', type: 'AI Screening', color: 'var(--primary)' },
  { time: '12:15 PM', title: 'AI Interview — Rohan Gupta', sub: 'QA Automation Engineer', type: 'AI Screening', color: 'var(--primary)' },
  { time: '02:00 PM', title: 'AI Interview — Meera Shah', sub: 'Product Designer', type: 'AI Screening', color: 'var(--primary)' },
  { time: '04:30 PM', title: 'Technical Round — Neha Kulkarni', sub: 'with Priya Menon · Google Meet', type: 'Recruiter Meeting', color: 'var(--st-interview)' },
  { time: '05:15 PM', title: 'Follow-up call — Mitang Shah', sub: 'Reschedule after dropped call', type: 'Follow-up', color: 'var(--st-hold)' },
  { time: 'Fri, Jul 10', title: 'Offer deadline — Riya Sharma', sub: 'Response due from candidate', type: 'Deadline', color: 'var(--st-rejected)' },
];

export default function CalendarPage() {
  const now = new Date();
  const monthLabel = now.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
  const calGrid = buildMonthGrid(now.getFullYear(), now.getMonth(), EVENT_DAYS).map((c) => ({
    ...c,
    cellSt: c.blank
      ? 'visibility:hidden'
      : `position:relative;height:38px;display:flex;align-items:center;justify-content:center;border-radius:9px;font-size:12.5px;font-weight:${c.isToday ? '800' : '600'};cursor:pointer;background:${c.isToday ? 'var(--primary)' : 'transparent'};color:${c.isToday ? 'var(--on-primary)' : 'var(--text-2)'}`,
  }));
  const agenda = AGENDA;

  return (
<div className="sr-page">
  <div style={sx(`display:flex;align-items:flex-start;justify-content:space-between;margin-bottom:18px`)}>
    <div><h1 style={sx(`font-size:23px;font-weight:800;letter-spacing:-.03em;color:var(--text)`)}>Calendar</h1><p style={sx(`font-size:13.5px;color:var(--muted);margin-top:3px`)}>AI interviews, recruiter meetings & deadlines</p></div>
    <button style={sx(`height:38px;padding:0 16px;border-radius:10px;border:none;background:var(--primary);color:var(--on-primary);font-size:13px;font-weight:700;cursor:pointer`)}>+ Schedule</button>
  </div>
  <div style={sx(`display:grid;grid-template-columns:320px 1fr;gap:18px;align-items:start`)}>
    <div style={sx(`background:var(--surface);border:1px solid var(--border);border-radius:14px;box-shadow:var(--shadow);padding:18px`)}>
      <div style={sx(`font-size:13.5px;font-weight:800;color:var(--text);margin-bottom:14px;text-align:center`)}>{monthLabel}</div>
      <div style={sx(`display:grid;grid-template-columns:repeat(7,1fr);gap:4px;margin-bottom:6px`)}>
        <span style={sx(`text-align:center;font-size:10px;font-weight:800;color:var(--subtle)`)}>S</span><span style={sx(`text-align:center;font-size:10px;font-weight:800;color:var(--subtle)`)}>M</span><span style={sx(`text-align:center;font-size:10px;font-weight:800;color:var(--subtle)`)}>T</span><span style={sx(`text-align:center;font-size:10px;font-weight:800;color:var(--subtle)`)}>W</span><span style={sx(`text-align:center;font-size:10px;font-weight:800;color:var(--subtle)`)}>T</span><span style={sx(`text-align:center;font-size:10px;font-weight:800;color:var(--subtle)`)}>F</span><span style={sx(`text-align:center;font-size:10px;font-weight:800;color:var(--subtle)`)}>S</span>
      </div>
      <div style={sx(`display:grid;grid-template-columns:repeat(7,1fr);gap:4px`)}>
        {(calGrid||[]).map((d, $index) => (
<React.Fragment key={$index}>

          <div style={sx(`${d.cellSt}`)}>{d.day}{Boolean(d.hasEvent) && (
<React.Fragment>
<span style={sx(`position:absolute;bottom:3px;width:4px;height:4px;border-radius:50%;background:var(--accent)`)}></span>
</React.Fragment>
)}
</div>
        
</React.Fragment>
))}

      </div>
      <div style={sx(`margin-top:16px;padding-top:14px;border-top:1px solid var(--border);display:flex;flex-direction:column;gap:8px`)}>
        <div style={sx(`display:flex;align-items:center;gap:8px;font-size:11.5px;color:var(--muted)`)}><span style={sx(`width:9px;height:9px;border-radius:3px;background:var(--primary)`)}></span>AI Screening</div>
        <div style={sx(`display:flex;align-items:center;gap:8px;font-size:11.5px;color:var(--muted)`)}><span style={sx(`width:9px;height:9px;border-radius:3px;background:var(--st-interview)`)}></span>Recruiter Meeting</div>
        <div style={sx(`display:flex;align-items:center;gap:8px;font-size:11.5px;color:var(--muted)`)}><span style={sx(`width:9px;height:9px;border-radius:3px;background:var(--st-hold)`)}></span>Follow-up</div>
        <div style={sx(`display:flex;align-items:center;gap:8px;font-size:11.5px;color:var(--muted)`)}><span style={sx(`width:9px;height:9px;border-radius:3px;background:var(--st-rejected)`)}></span>Deadline</div>
      </div>
    </div>
    <div style={sx(`background:var(--surface);border:1px solid var(--border);border-radius:14px;box-shadow:var(--shadow);padding:20px`)}>
      <div style={sx(`font-size:13.5px;font-weight:700;color:var(--text);margin-bottom:16px`)}>Today's Agenda</div>
      {(agenda||[]).map((a, $index) => (
<React.Fragment key={$index}>

        <div style={sx(`display:flex;gap:14px;padding:13px 0;border-bottom:1px solid var(--border);align-items:center`)}>
          <span className="sr-mono" style={sx(`font-size:11.5px;font-weight:700;color:var(--muted);width:76px;flex-shrink:0`)}>{a.time}</span>
          <div style={sx(`width:3px;height:32px;border-radius:2px;background:${a.color};flex-shrink:0`)}></div>
          <div style={sx(`flex:1`)}><div style={sx(`font-size:13px;font-weight:700;color:var(--text)`)}>{a.title}</div><div style={sx(`font-size:11.5px;color:var(--muted)`)}>{a.sub}</div></div>
          <span style={sx(`font-size:10.5px;font-weight:700;color:${a.color};background:var(--surface-2);border:1px solid var(--border);padding:3px 10px;border-radius:20px;white-space:nowrap`)}>{a.type}</span>
        </div>
      
</React.Fragment>
))}

    </div>
  </div>
</div>
  );
}
