import React from 'react';

// Static in this build. Wire to GET /api/activity for real data.
const teamActivity = [
  { name: 'Priya Menon', initials: 'PM', text: 'Advanced Riya Sharma to Technical Round', time: '12 min ago', color: 'var(--c1)' },
  { name: 'Nova (AI Agent)', initials: 'AI', text: 'Completed screening call with Arjun Nair (12m 04s)', time: '2 hours ago', color: 'var(--c3)' },
  { name: 'Gwen Fernandes', initials: 'GF', text: "Left a note on Tanishqua Bansal's profile", time: '3 hours ago', color: 'var(--c4)' },
  { name: 'Aditi Kapoor', initials: 'AK', text: 'Published new position: Data Scientist', time: '5 hours ago', color: 'var(--c5)' },
  { name: 'Nova (AI Agent)', initials: 'AI', text: 'Generated report for Karan Mehta — Reject (3.8)', time: '6 hours ago', color: 'var(--c3)' },
  { name: 'Priya Menon', initials: 'PM', text: 'Shortlisted Sneha Iyer for Data Scientist', time: 'Yesterday', color: 'var(--c1)' },
  { name: 'Gwen Fernandes', initials: 'GF', text: 'Scheduled 3 AI interviews for Product Designer', time: 'Yesterday', color: 'var(--c4)' },
  { name: 'Aditi Kapoor', initials: 'AK', text: 'Rejected Gaurav Malhotra — QA Automation Engineer', time: '2 days ago', color: 'var(--c5)' },
  { name: 'Nova (AI Agent)', initials: 'AI', text: 'Call with Mitang Shah dropped at 2m 10s', time: '2 days ago', color: 'var(--c3)' },
];

import { sx } from '../lib/style.js';

export default function TeamActivity() {
  return (
<div className="sr-page">
  <h1 style={sx(`font-size:23px;font-weight:800;letter-spacing:-.03em;color:var(--text)`)}>Team Activity</h1>
  <p style={sx(`font-size:13.5px;color:var(--muted);margin-top:3px;margin-bottom:20px`)}>Everything happening across recruiters and the AI agent</p>
  <div style={sx(`background:var(--surface);border:1px solid var(--border);border-radius:14px;box-shadow:var(--shadow);padding:22px;max-width:760px`)}>
    {(teamActivity||[]).map((a, $index) => (
<React.Fragment key={$index}>

      <div style={sx(`display:flex;gap:13px;padding-bottom:18px`)}>
        <div style={sx(`display:flex;flex-direction:column;align-items:center`)}>
          <div style={sx(`width:34px;height:34px;border-radius:50%;background:${a.color};color:#fff;display:flex;align-items:center;justify-content:center;font-size:11px;font-weight:800;flex-shrink:0`)}>{a.initials}</div>
          <div style={sx(`width:1.5px;flex:1;background:var(--border);margin-top:6px;min-height:14px`)}></div>
        </div>
        <div style={sx(`padding-top:4px`)}><div style={sx(`font-size:13px;color:var(--text-2);line-height:1.5`)}><strong style={sx(`color:var(--text)`)}>{a.name}</strong> {a.text}</div><div style={sx(`font-size:11px;color:var(--subtle);margin-top:3px;font-weight:600`)}>{a.time}</div></div>
      </div>
    
</React.Fragment>
))}

  </div>
</div>
  );
}
