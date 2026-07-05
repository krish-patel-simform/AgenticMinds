import React, { useState } from 'react';
import { sx } from '../lib/style.js';
import { getReviewQueue } from '../data/mockData.js';
import { verdictStyle, scoreColor } from '../lib/helpers.js';

// props: { onOpenReport, toast } — TODO: wire decideCandidate to
// PATCH /api/candidates/:id/decision on your backend.
export default function Review({ onOpenReport, toast }) {
  const [compareIds, setCompareIds] = useState([]);

  const RQ = getReviewQueue();
  const toggleCompare = (id) => setCompareIds((ids) => {
    if (ids.includes(id)) return ids.filter((x) => x !== id);
    if (ids.length >= 3) return ids;
    return [...ids, id];
  });
  const decideCandidate = (name, action) => {
    const map = {
      advance: ['→', 'Advanced', name + ' moved to Technical Round.'],
      hold: ['↻', 'Marked on hold', name + ' — reschedule link sent.'],
      reject: ['✕', 'Candidate rejected', name + ' moved to Rejected.'],
    };
    const m = map[action];
    toast(m[0], m[1], m[2]);
  };
  const exportReports = () => toast('⬇', 'Export started', 'Preparing PDF export for selected reports.');
  const shareReports = () => toast('🔗', 'Share link copied', 'Internal link copied to clipboard.');
  const clearCompare = () => setCompareIds([]);

  const reviewQueue = RQ.map((r) => ({
    ...r,
    verdictSt: verdictStyle(r.verdict),
    scoreColor: `var(${scoreColor(r.score)})`,
    compareSt: `width:20px;height:20px;border-radius:6px;border:2px solid ${compareIds.includes(r.id) ? 'var(--primary)' : 'var(--border-strong)'};background:${compareIds.includes(r.id) ? 'var(--primary)' : 'transparent'};color:#fff;display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:800;cursor:pointer;flex-shrink:0`,
    toggle: () => toggleCompare(r.id),
    openRep: () => onOpenReport(r.id === 'riya' || r.id === 'arjun' ? 'riya' : 'tanishqua'),
    advance: () => decideCandidate(r.name, 'advance'),
    hold: () => decideCandidate(r.name, 'hold'),
    reject: () => decideCandidate(r.name, 'reject'),
  }));
  const compareList = RQ.filter((r) => compareIds.includes(r.id)).map((r) => ({ ...r, verdictSt: verdictStyle(r.verdict), scoreColor: `var(${scoreColor(r.score)})` }));
  const hasCompare = compareList.length > 0;
  const compareCount = compareIds.length;

  return (
<div className="sr-page">
  <div style={sx(`display:flex;align-items:flex-start;justify-content:space-between;margin-bottom:18px`)}>
    <div><h1 style={sx(`font-size:23px;font-weight:800;letter-spacing:-.03em;color:var(--text)`)}>Recruiter Review Queue</h1><p style={sx(`font-size:13.5px;color:var(--muted);margin-top:3px`)}>Select up to 3 candidates to compare side-by-side</p></div>
    <div style={sx(`display:flex;gap:9px`)}>
      <button onClick={shareReports} style={sx(`height:38px;padding:0 15px;border-radius:10px;border:1px solid var(--border);background:var(--surface);color:var(--text-2);font-size:13px;font-weight:600;cursor:pointer`)} data-hz="26">Share</button>
      <button onClick={exportReports} style={sx(`height:38px;padding:0 15px;border-radius:10px;border:1px solid var(--border);background:var(--surface);color:var(--text-2);font-size:13px;font-weight:600;cursor:pointer`)} data-hz="27">Export</button>
    </div>
  </div>

  {/* compare panel */}
  {Boolean(hasCompare) && (
<React.Fragment>

  <div style={sx(`background:var(--surface);border:1px solid var(--primary);border-radius:14px;box-shadow:var(--shadow);padding:20px;margin-bottom:18px`)}>
    <div style={sx(`display:flex;align-items:center;justify-content:space-between;margin-bottom:14px`)}><div style={sx(`font-size:13.5px;font-weight:800;color:var(--primary)`)}>Comparing {compareCount} candidates</div><button onClick={clearCompare} style={sx(`font-size:11.5px;font-weight:700;color:var(--muted);background:none;border:none;cursor:pointer`)}>Clear ×</button></div>
    <div style={sx(`display:grid;grid-template-columns:repeat(3,1fr);gap:14px`)}>
      {(compareList||[]).map((c, $index) => (
<React.Fragment key={$index}>

        <div style={sx(`border:1px solid var(--border);border-radius:12px;padding:15px`)}>
          <div style={sx(`display:flex;align-items:center;gap:10px;margin-bottom:12px`)}><div style={sx(`width:36px;height:36px;border-radius:50%;background:var(--primary-soft);color:var(--primary);display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:700`)}>{c.initials}</div><div><div style={sx(`font-size:13px;font-weight:700;color:var(--text)`)}>{c.name}</div><div style={sx(`font-size:10.5px;color:var(--muted)`)}>{c.role}</div></div></div>
          <div style={sx(`display:flex;align-items:center;gap:8px;margin-bottom:10px`)}><span className="sr-mono" style={sx(`font-size:18px;font-weight:800;color:${c.scoreColor}`)}>{c.score}</span><span style={sx(`${c.verdictSt}`)}>{c.verdict}</span></div>
          <div style={sx(`display:flex;flex-direction:column;gap:6px`)}>
            <div style={sx(`display:flex;justify-content:space-between;font-size:11.5px`)}><span style={sx(`color:var(--muted)`)}>Technical</span><span style={sx(`font-weight:700;color:var(--text-2)`)}>{c.technical}</span></div>
            <div style={sx(`display:flex;justify-content:space-between;font-size:11.5px`)}><span style={sx(`color:var(--muted)`)}>Communication</span><span style={sx(`font-weight:700;color:var(--text-2)`)}>{c.communication}</span></div>
            <div style={sx(`display:flex;justify-content:space-between;font-size:11.5px`)}><span style={sx(`color:var(--muted)`)}>Behavioral</span><span style={sx(`font-weight:700;color:var(--text-2)`)}>{c.behavioral}</span></div>
            <div style={sx(`display:flex;justify-content:space-between;font-size:11.5px`)}><span style={sx(`color:var(--muted)`)}>Resume Match</span><span style={sx(`font-weight:700;color:var(--text-2)`)}>{c.resumeMatch}%</span></div>
          </div>
        </div>
      
</React.Fragment>
))}

    </div>
  </div>
  
</React.Fragment>
)}


  <div style={sx(`display:flex;flex-direction:column;gap:14px`)}>
    {(reviewQueue||[]).map((r, $index) => (
<React.Fragment key={$index}>

      <div style={sx(`background:var(--surface);border:1px solid var(--border);border-radius:14px;box-shadow:var(--shadow);padding:18px;display:flex;align-items:center;gap:18px`)}>
        <div onClick={r.toggle} style={sx(`${r.compareSt}`)}>✓</div>
        <div style={sx(`width:42px;height:42px;border-radius:50%;background:var(--primary-soft);color:var(--primary);display:flex;align-items:center;justify-content:center;font-size:13px;font-weight:700;flex-shrink:0`)}>{r.initials}</div>
        <div style={sx(`width:180px;flex-shrink:0`)}><div style={sx(`font-size:13.5px;font-weight:700;color:var(--text)`)}>{r.name}</div><div style={sx(`font-size:11.5px;color:var(--muted)`)}>{r.role}</div></div>
        <div style={sx(`text-align:center;width:60px;flex-shrink:0`)}><div className="sr-mono" style={sx(`font-size:18px;font-weight:800;color:${r.scoreColor}`)}>{r.score}</div><div style={sx(`font-size:9.5px;color:var(--subtle)`)}>AI SCORE</div></div>
        <span style={sx(`${r.verdictSt}`)}>{r.verdict}</span>
        <div style={sx(`flex:1;min-width:0;padding:0 8px`)}>
          <div style={sx(`font-size:11.5px;color:var(--st-shortlist);font-weight:600;margin-bottom:2px`)}>✓ {r.topStrength}</div>
          <div style={sx(`font-size:11.5px;color:var(--st-hold);font-weight:600`)}>⚠ {r.topConcern}</div>
        </div>
        <button onClick={r.openRep} style={sx(`font-size:12px;font-weight:700;color:var(--primary);background:none;border:none;cursor:pointer;white-space:nowrap`)}>View report →</button>
        <div style={sx(`display:flex;gap:7px;flex-shrink:0`)}>
          <button onClick={r.reject} style={sx(`height:36px;padding:0 13px;border-radius:9px;border:1px solid var(--st-rejected);background:var(--st-rejected-bg);color:var(--st-rejected);font-size:12px;font-weight:700;cursor:pointer`)}>Reject</button>
          <button onClick={r.hold} style={sx(`height:36px;padding:0 13px;border-radius:9px;border:1px solid var(--st-hold);background:var(--st-hold-bg);color:var(--st-hold);font-size:12px;font-weight:700;cursor:pointer`)}>Hold</button>
          <button onClick={r.advance} style={sx(`height:36px;padding:0 15px;border-radius:9px;border:none;background:var(--primary);color:var(--on-primary);font-size:12px;font-weight:700;cursor:pointer`)}>Advance</button>
        </div>
      </div>
    
</React.Fragment>
))}

  </div>
</div>
  );
}
