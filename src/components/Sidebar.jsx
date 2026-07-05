import React from 'react';
import { sx } from '../lib/style.js';

const navBadge = 'margin-left:auto;background:var(--accent);color:#fff;font-size:10px;font-weight:800;padding:1px 7px;border-radius:10px';
const navDot = 'margin-left:auto;width:7px;height:7px;border-radius:50%;background:var(--st-shortlist)';

// props: { page, onNavigate }
export default function Sidebar({ page, onNavigate }) {
  const navStyle = (key) => {
    const active = page === key;
    let s = 'display:flex;align-items:center;gap:11px;padding:9px 11px;border-radius:9px;font-size:13.5px;font-weight:500;cursor:pointer;border:none;width:100%;text-align:left;transition:all .13s;';
    s += active ? 'background:var(--primary-soft);color:var(--primary);font-weight:700;' : 'background:none;color:var(--muted);';
    return s;
  };

  return (
<aside style={sx(`position:fixed;top:58px;left:0;bottom:0;width:236px;background:var(--surface);border-right:1px solid var(--border);overflow-y:auto;z-index:50;padding:14px 12px;display:flex;flex-direction:column;gap:2px`)}>
  <div style={sx(`font-size:10px;font-weight:800;color:var(--subtle);letter-spacing:.1em;padding:8px 10px 5px`)}>MAIN</div>
  <button onClick={() => onNavigate('dashboard')} style={sx(navStyle('dashboard'))} data-hz="4"><svg width="17" height="17" viewBox="0 0 16 16" fill="none"><rect x="1.5" y="1.5" width="5.5" height="5.5" rx="1.6" stroke="currentColor" stroke-width="1.4"/><rect x="9" y="1.5" width="5.5" height="5.5" rx="1.6" stroke="currentColor" stroke-width="1.4"/><rect x="1.5" y="9" width="5.5" height="5.5" rx="1.6" stroke="currentColor" stroke-width="1.4"/><rect x="9" y="9" width="5.5" height="5.5" rx="1.6" stroke="currentColor" stroke-width="1.4"/></svg>Dashboard</button>
  <button onClick={() => onNavigate('jobs')} style={sx(navStyle('jobs'))} data-hz="5"><svg width="17" height="17" viewBox="0 0 16 16" fill="none"><rect x="1.5" y="5" width="13" height="9.5" rx="2" stroke="currentColor" stroke-width="1.4"/><path d="M5.5 5V4a2.5 2.5 0 0 1 5 0v1" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>Job Openings</button>
  <button onClick={() => onNavigate('candidates')} style={sx(navStyle('candidates'))} data-hz="6"><svg width="17" height="17" viewBox="0 0 16 16" fill="none"><circle cx="8" cy="5" r="2.8" stroke="currentColor" stroke-width="1.4"/><path d="M2.5 13.5c0-3 2.4-4.6 5.5-4.6s5.5 1.6 5.5 4.6" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>Candidates<span style={sx(navBadge)}>26</span></button>
  <button onClick={() => onNavigate('interviews')} style={sx(navStyle('interviews'))} data-hz="7"><svg width="17" height="17" viewBox="0 0 16 16" fill="none"><path d="M2.5 4.5a2 2 0 0 1 2-2h1.2c.4 0 .8.3.9.7l.5 1.9c.1.4 0 .8-.3 1l-1 .8c.7 1.5 1.9 2.7 3.4 3.4l.8-1c.2-.3.6-.4 1-.3l1.9.5c.4.1.7.5.7.9V12a2 2 0 0 1-2 2C7 14 2.5 9.5 2.5 4.5Z" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/></svg>AI Interviews<span style={sx(navDot)}></span></button>

  <div style={sx(`font-size:10px;font-weight:800;color:var(--subtle);letter-spacing:.1em;padding:14px 10px 5px`)}>SCREENING</div>
  <button onClick={() => onNavigate('reports')} style={sx(navStyle('reports'))} data-hz="8"><svg width="17" height="17" viewBox="0 0 16 16" fill="none"><rect x="2.5" y="1.5" width="11" height="13" rx="2" stroke="currentColor" stroke-width="1.4"/><path d="M5 5h6M5 8h6M5 11h4" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>Interview Reports</button>
  <button onClick={() => onNavigate('review')} style={sx(navStyle('review'))} data-hz="9"><svg width="17" height="17" viewBox="0 0 16 16" fill="none"><path d="M2 8l2.5 2.5L8 6" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M8.5 8l2.5 2.5L14.5 6" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>Review Queue<span style={sx(navBadge)}>5</span></button>
  <button onClick={() => onNavigate('pipeline')} style={sx(navStyle('pipeline'))} data-hz="10"><svg width="17" height="17" viewBox="0 0 16 16" fill="none"><rect x="1.5" y="2" width="3.5" height="12" rx="1" stroke="currentColor" stroke-width="1.4"/><rect x="6.2" y="2" width="3.5" height="8" rx="1" stroke="currentColor" stroke-width="1.4"/><rect x="11" y="2" width="3.5" height="10" rx="1" stroke="currentColor" stroke-width="1.4"/></svg>Hiring Pipeline</button>

  <div style={sx(`font-size:10px;font-weight:800;color:var(--subtle);letter-spacing:.1em;padding:14px 10px 5px`)}>INSIGHTS</div>
  <button onClick={() => onNavigate('calendar')} style={sx(navStyle('calendar'))} data-hz="11"><svg width="17" height="17" viewBox="0 0 16 16" fill="none"><rect x="1.8" y="3" width="12.4" height="11" rx="2" stroke="currentColor" stroke-width="1.4"/><path d="M1.8 6.5h12.4M5 1.5v3M11 1.5v3" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>Calendar</button>
  <button onClick={() => onNavigate('analytics')} style={sx(navStyle('analytics'))} data-hz="12"><svg width="17" height="17" viewBox="0 0 16 16" fill="none"><path d="M2 14V2M2 14h12" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/><path d="M5 11l2.5-3 2 1.6L14 4" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>Analytics</button>
  <button onClick={() => onNavigate('activity')} style={sx(navStyle('activity'))} data-hz="13"><svg width="17" height="17" viewBox="0 0 16 16" fill="none"><path d="M1.5 8h3l1.5-4 3 8 1.5-4h4" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>Team Activity</button>

  <div style={sx(`font-size:10px;font-weight:800;color:var(--subtle);letter-spacing:.1em;padding:14px 10px 5px`)}>SYSTEM</div>
  <button onClick={() => onNavigate('notifications')} style={sx(navStyle('notifications'))} data-hz="14"><svg width="17" height="17" viewBox="0 0 16 16" fill="none"><path d="M8 2a4 4 0 0 0-4 4c0 3-1.2 4-1.2 4h10.4S12 9 12 6a4 4 0 0 0-4-4Z" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/><path d="M6.5 13a1.6 1.6 0 0 0 3 0" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>Notifications<span style={sx(navBadge)}>8</span></button>
  <button onClick={() => onNavigate('settings')} style={sx(navStyle('settings'))} data-hz="15"><svg width="17" height="17" viewBox="0 0 16 16" fill="none"><circle cx="8" cy="8" r="2.4" stroke="currentColor" stroke-width="1.4"/><path d="M8 1.5v1.8M8 12.7v1.8M2 8H.5M15.5 8H14M3.5 3.5l1.1 1.1M11.4 11.4l1.1 1.1M3.5 12.5l1.1-1.1M11.4 4.6l1.1-1.1" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/></svg>Settings</button>

  <div style={sx(`flex:1`)}></div>
  <div style={sx(`margin:8px 4px 2px;padding:13px;border-radius:12px;background:linear-gradient(135deg,var(--primary-soft),var(--surface-2));border:1px solid var(--border)`)}>
    <div style={sx(`font-size:11.5px;font-weight:800;color:var(--primary);margin-bottom:3px`)}>AI Agent · Online</div>
    <div style={sx(`font-size:11px;color:var(--muted);line-height:1.45`)}>2 screening calls scheduled next hour.</div>
  </div>
</aside>
  );
}
