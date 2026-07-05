import React, { useState } from 'react';
import { sx } from '../lib/style.js';
import { getCandidates } from '../data/mockData.js';
import { candStatusStyle, verdictStyle, scoreColor } from '../lib/helpers.js';

const FILTERS = ['All', 'Applied', 'Scheduled', 'Completed', 'Awaiting Review', 'Reviewed', 'Rejected'];

function matchColorFor(pct) {
  return pct >= 80 ? 'var(--st-shortlist)' : pct >= 65 ? 'var(--st-hold)' : 'var(--st-rejected)';
}

// props: { onOpenReport } — TODO: replace getCandidates() with
// GET /api/candidates (+ query params for filter/search) and wire
// "Upload candidates" to a real resume-parsing endpoint.
export default function Candidates({ onOpenReport }) {
  const [view, setView] = useState('list'); // 'list' | 'detail'
  const [candFilter, setCandFilter] = useState('All');
  const [selectedCand, setSelectedCand] = useState(1);

  const CANDS = getCandidates();
  const openCand = (id) => { setSelectedCand(id); setView('detail'); };
  const backCandidates = () => setView('list');
  const openReportFromCand = () => onOpenReport(selectedCand === 5 ? 'tanishqua' : 'riya');

  const filtered = candFilter === 'All' ? CANDS : CANDS.filter((c) => c.status === candFilter);
  const candsList = filtered.map((c) => ({
    ...c,
    statusSt: candStatusStyle(c.status),
    scoreColor: c.score != null ? `var(${scoreColor(c.score)})` : 'var(--subtle)',
    scoreTxt: c.score != null ? c.score.toFixed(1) : '—',
    matchColor: matchColorFor(c.resumeMatch),
    open: () => openCand(c.id),
  }));
  const candFilters = FILTERS.map((f) => ({
    label: f,
    active: f === candFilter,
    st: `padding:7px 15px;border-radius:20px;font-size:12.5px;font-weight:600;cursor:pointer;border:1px solid ${f === candFilter ? 'var(--primary)' : 'var(--border)'};background:${f === candFilter ? 'var(--primary-soft)' : 'var(--surface)'};color:${f === candFilter ? 'var(--primary)' : 'var(--muted)'}`,
    pick: () => setCandFilter(f),
  }));
  const candCount = CANDS.length;

  const cdRaw = CANDS.find((c) => c.id === selectedCand) || CANDS[0];
  const candDetail = {
    ...cdRaw,
    statusSt: candStatusStyle(cdRaw.status),
    matchColor: matchColorFor(cdRaw.resumeMatch),
    hasScore: cdRaw.score != null,
    scoreTxt: cdRaw.score != null ? cdRaw.score.toFixed(1) : '—',
    scoreColor: cdRaw.score != null ? `var(${scoreColor(cdRaw.score)})` : 'var(--subtle)',
    verdictSt: cdRaw.verdict ? verdictStyle(cdRaw.verdict) : '',
  };

  if (view === 'detail') {
    return (
<div className="sr-page">
  <button onClick={backCandidates} style={sx(`display:inline-flex;align-items:center;gap:6px;color:var(--primary);font-size:13px;font-weight:700;background:none;border:none;cursor:pointer;margin-bottom:16px`)}><svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M9 2L4 7l5 5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>Back to Candidates</button>
  <div style={sx(`display:grid;grid-template-columns:320px 1fr;gap:18px;align-items:start`)}>
    {/* profile column */}
    <div style={sx(`display:flex;flex-direction:column;gap:16px`)}>
      <div style={sx(`background:var(--surface);border:1px solid var(--border);border-radius:14px;box-shadow:var(--shadow);padding:20px;text-align:center`)}>
        <div style={sx(`width:72px;height:72px;border-radius:50%;background:linear-gradient(135deg,var(--primary),var(--primary-2));color:#fff;display:flex;align-items:center;justify-content:center;font-size:24px;font-weight:800;margin:0 auto 12px`)}>{candDetail.initials}</div>
        <div style={sx(`font-size:17px;font-weight:800;color:var(--text)`)}>{candDetail.name}</div>
        <div style={sx(`font-size:12.5px;color:var(--muted);margin-top:2px`)}>{candDetail.role}</div>
        <div style={sx(`margin-top:10px`)}><span style={sx(`${candDetail.statusSt}`)}>{candDetail.status}</span></div>
        <div style={sx(`display:flex;gap:8px;margin-top:16px`)}>
          <button onClick={openReportFromCand} style={sx(`flex:1;height:38px;border-radius:10px;border:none;background:var(--primary);color:var(--on-primary);font-size:12.5px;font-weight:700;cursor:pointer`)}>View report</button>
          <button style={sx(`height:38px;padding:0 13px;border-radius:10px;border:1px solid var(--border);background:var(--surface);color:var(--text-2);font-size:12.5px;font-weight:700;cursor:pointer`)}>Message</button>
        </div>
      </div>
      <div style={sx(`background:var(--surface);border:1px solid var(--border);border-radius:14px;box-shadow:var(--shadow);padding:18px`)}>
        <div style={sx(`font-size:11px;font-weight:800;color:var(--muted);letter-spacing:.06em;text-transform:uppercase;margin-bottom:12px`)}>Details</div>
        <div style={sx(`display:flex;justify-content:space-between;padding:8px 0;border-bottom:1px solid var(--border)`)}><span style={sx(`font-size:12px;color:var(--muted);font-weight:600`)}>Experience</span><span style={sx(`font-size:12px;color:var(--text);font-weight:700`)}>{candDetail.exp}</span></div>
        <div style={sx(`display:flex;justify-content:space-between;padding:8px 0;border-bottom:1px solid var(--border)`)}><span style={sx(`font-size:12px;color:var(--muted);font-weight:600`)}>Location</span><span style={sx(`font-size:12px;color:var(--text);font-weight:700`)}>{candDetail.location}</span></div>
        <div style={sx(`display:flex;justify-content:space-between;padding:8px 0;border-bottom:1px solid var(--border)`)}><span style={sx(`font-size:12px;color:var(--muted);font-weight:600`)}>Source</span><span style={sx(`font-size:12px;color:var(--text);font-weight:700`)}>{candDetail.source}</span></div>
        <div style={sx(`display:flex;justify-content:space-between;padding:8px 0;border-bottom:1px solid var(--border)`)}><span style={sx(`font-size:12px;color:var(--muted);font-weight:600`)}>Applied</span><span style={sx(`font-size:12px;color:var(--text);font-weight:700`)}>{candDetail.applied}</span></div>
        <div style={sx(`display:flex;justify-content:space-between;padding:8px 0`)}><span style={sx(`font-size:12px;color:var(--muted);font-weight:600`)}>Owner</span><span style={sx(`font-size:12px;color:var(--text);font-weight:700`)}>{candDetail.owner}</span></div>
      </div>
      <div style={sx(`background:var(--surface);border:1px solid var(--border);border-radius:14px;box-shadow:var(--shadow);padding:18px`)}>
        <div style={sx(`display:flex;align-items:center;justify-content:space-between;margin-bottom:10px`)}><span style={sx(`font-size:11px;font-weight:800;color:var(--muted);letter-spacing:.06em;text-transform:uppercase`)}>Resume Match</span><span className="sr-mono" style={sx(`font-size:15px;font-weight:800;color:${candDetail.matchColor}`)}>{candDetail.resumeMatch}%</span></div>
        <div style={sx(`height:9px;border-radius:5px;background:var(--surface-3);overflow:hidden`)}><div style={sx(`height:100%;border-radius:5px;width:${candDetail.resumeMatch}%;background:${candDetail.matchColor}`)}></div></div>
        <div style={sx(`margin-top:14px;font-size:10.5px;font-weight:800;color:var(--muted);letter-spacing:.05em;text-transform:uppercase;margin-bottom:9px`)}>Skills</div>
        <div style={sx(`display:flex;gap:6px;flex-wrap:wrap`)}>{(candDetail.skills||[]).map((s, $index) => (
<React.Fragment key={$index}>
<span style={sx(`font-size:11.5px;font-weight:700;color:var(--primary);background:var(--primary-soft);padding:4px 10px;border-radius:7px`)}>{s}</span>
</React.Fragment>
))}
</div>
      </div>
    </div>
    {/* main column */}
    <div style={sx(`display:flex;flex-direction:column;gap:16px`)}>
      {Boolean(candDetail.hasScore) && (
<React.Fragment>

      <div style={sx(`background:linear-gradient(135deg,var(--primary-soft),var(--surface));border:1px solid var(--border);border-radius:14px;box-shadow:var(--shadow);padding:20px;display:flex;align-items:center;gap:20px`)}>
        <div style={sx(`text-align:center`)}><div className="sr-mono" style={sx(`font-size:32px;font-weight:800;color:${candDetail.scoreColor};line-height:1`)}>{candDetail.scoreTxt}</div><div style={sx(`font-size:10px;color:var(--muted);font-weight:700`)}>AI SCORE</div></div>
        <div style={sx(`width:1px;height:44px;background:var(--border)`)}></div>
        <div style={sx(`flex:1`)}><div style={sx(`display:flex;align-items:center;gap:9px;margin-bottom:5px`)}><span style={sx(`${candDetail.verdictSt}`)}>{candDetail.verdict}</span></div><div style={sx(`font-size:12.5px;color:var(--muted);line-height:1.5`)}>AI screening complete. Open the full report for competency breakdown and question-by-question evaluation.</div></div>
        <button onClick={openReportFromCand} style={sx(`height:40px;padding:0 18px;border-radius:10px;border:none;background:var(--primary);color:var(--on-primary);font-size:13px;font-weight:700;cursor:pointer;white-space:nowrap`)}>Open report →</button>
      </div>
      
</React.Fragment>
)}

      <div style={sx(`background:var(--surface);border:1px solid var(--border);border-radius:14px;box-shadow:var(--shadow);padding:20px`)}>
        <div style={sx(`font-size:13.5px;font-weight:700;color:var(--text);margin-bottom:16px`)}>Application Timeline</div>
        <div style={sx(`display:flex;flex-direction:column`)}>
          <div style={sx(`display:flex;gap:11px`)}><div style={sx(`display:flex;flex-direction:column;align-items:center`)}><div style={sx(`width:10px;height:10px;border-radius:50%;background:var(--st-shortlist);margin-top:3px`)}></div><div style={sx(`width:1.5px;flex:1;background:var(--border);margin:3px 0;min-height:16px`)}></div></div><div style={sx(`padding-bottom:14px`)}><div style={sx(`font-size:12.5px;font-weight:600;color:var(--text)`)}>Applied via {candDetail.source}</div><div className="sr-mono" style={sx(`font-size:10.5px;color:var(--subtle)`)}>{candDetail.applied}</div></div></div>
          <div style={sx(`display:flex;gap:11px`)}><div style={sx(`display:flex;flex-direction:column;align-items:center`)}><div style={sx(`width:10px;height:10px;border-radius:50%;background:var(--st-shortlist);margin-top:3px`)}></div><div style={sx(`width:1.5px;flex:1;background:var(--border);margin:3px 0;min-height:16px`)}></div></div><div style={sx(`padding-bottom:14px`)}><div style={sx(`font-size:12.5px;font-weight:600;color:var(--text)`)}>Resume parsed — {candDetail.resumeMatch}% match</div><div className="sr-mono" style={sx(`font-size:10.5px;color:var(--subtle)`)}>automated</div></div></div>
          <div style={sx(`display:flex;gap:11px`)}><div style={sx(`display:flex;flex-direction:column;align-items:center`)}><div style={sx(`width:10px;height:10px;border-radius:50%;background:var(--primary);margin-top:3px`)}></div></div><div><div style={sx(`font-size:12.5px;font-weight:600;color:var(--text)`)}>AI screening — {candDetail.status}</div><div className="sr-mono" style={sx(`font-size:10.5px;color:var(--subtle)`)}>current stage</div></div></div>
        </div>
      </div>
      <div style={sx(`display:grid;grid-template-columns:1fr 1fr;gap:16px`)}>
        <div style={sx(`background:var(--surface);border:1px solid var(--border);border-radius:14px;box-shadow:var(--shadow);padding:18px`)}>
          <div style={sx(`font-size:13.5px;font-weight:700;color:var(--text);margin-bottom:12px`)}>Resume Viewer</div>
          <div style={sx(`border:1px solid var(--border);border-radius:11px;background:var(--surface-2);height:220px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px`)}><div style={sx(`width:44px;height:44px;border-radius:11px;background:var(--primary-soft);color:var(--primary);display:flex;align-items:center;justify-content:center;font-size:20px`)}>📄</div><div style={sx(`font-size:12.5px;font-weight:700;color:var(--text)`)}>resume.pdf</div><button style={sx(`font-size:12px;font-weight:700;color:var(--primary);background:none;border:none;cursor:pointer`)}>Open full resume →</button></div>
        </div>
        <div style={sx(`background:var(--surface);border:1px solid var(--border);border-radius:14px;box-shadow:var(--shadow);padding:18px`)}>
          <div style={sx(`font-size:13.5px;font-weight:700;color:var(--text);margin-bottom:12px`)}>Internal Notes</div>
          <div style={sx(`border:1px solid var(--border);border-radius:11px;padding:12px;background:var(--surface-2);margin-bottom:10px`)}><div style={sx(`font-size:12px;color:var(--text-2);line-height:1.5`)}>Strong communication in the call — worth fast-tracking if technical round confirms.</div><div style={sx(`font-size:10.5px;color:var(--subtle);margin-top:6px`)}>— {candDetail.owner}, 2 days ago</div></div>
          <textarea placeholder="Add an internal note…" style={sx(`width:100%;height:64px;border:1px solid var(--border);border-radius:10px;padding:10px 12px;font-size:12.5px;font-family:inherit;background:var(--surface);color:var(--text);resize:none;outline:none`)} data-hf="2"></textarea>
        </div>
      </div>
    </div>
  </div>
</div>
    );
  }

  return (
<div className="sr-page">
  <div style={sx(`display:flex;align-items:flex-start;justify-content:space-between;margin-bottom:18px`)}>
    <div><h1 style={sx(`font-size:23px;font-weight:800;letter-spacing:-.03em;color:var(--text)`)}>Candidates</h1><p style={sx(`font-size:13.5px;color:var(--muted);margin-top:3px`)}>{candCount} candidates across 7 positions</p></div>
    <button style={sx(`height:40px;padding:0 16px;border-radius:10px;border:1px solid var(--border);background:var(--surface);color:var(--text-2);font-size:13px;font-weight:600;cursor:pointer;display:flex;align-items:center;gap:7px`)} data-hz="32">↑ Upload candidates</button>
  </div>
  <div style={sx(`display:flex;gap:8px;margin-bottom:16px;flex-wrap:wrap;align-items:center`)}>
    {(candFilters||[]).map((f, $index) => (
<React.Fragment key={$index}>
<button onClick={f.pick} style={sx(`${f.st}`)}>{f.label}</button>
</React.Fragment>
))}

    <div style={sx(`position:relative;margin-left:auto`)}><svg style={sx(`position:absolute;left:11px;top:50%;transform:translateY(-50%)`)} width="14" height="14" viewBox="0 0 14 14" fill="none"><circle cx="6" cy="6" r="4.5" stroke="var(--subtle)" stroke-width="1.3"/><path d="M10 10l2.5 2.5" stroke="var(--subtle)" stroke-width="1.3" stroke-linecap="round"/></svg><input placeholder="Search…" style={sx(`height:38px;width:220px;border:1px solid var(--border);border-radius:10px;padding:0 12px 0 34px;font-size:13px;font-family:inherit;background:var(--surface);color:var(--text);outline:none`)} data-hf="1" /></div>
  </div>
  <div style={sx(`background:var(--surface);border:1px solid var(--border);border-radius:14px;box-shadow:var(--shadow);overflow:hidden`)}>
    <div style={sx(`display:grid;grid-template-columns:2.2fr 1.6fr 1fr 1.1fr .8fr .9fr 1.3fr;gap:12px;padding:12px 20px;background:var(--surface-2);border-bottom:1px solid var(--border);font-size:10.5px;font-weight:800;color:var(--muted);letter-spacing:.05em;text-transform:uppercase`)}>
      <span>Candidate</span><span>Position</span><span>Status</span><span>Resume Match</span><span>AI Score</span><span>Applied</span><span>Owner</span>
    </div>
    {(candsList||[]).map((c, $index) => (
<React.Fragment key={$index}>

      <div onClick={c.open} style={sx(`display:grid;grid-template-columns:2.2fr 1.6fr 1fr 1.1fr .8fr .9fr 1.3fr;gap:12px;padding:12px 20px;border-bottom:1px solid var(--border);align-items:center;cursor:pointer`)} data-hz="33">
        <div style={sx(`display:flex;align-items:center;gap:11px;min-width:0`)}><div style={sx(`width:34px;height:34px;border-radius:50%;background:var(--primary-soft);color:var(--primary);display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:700;flex-shrink:0`)}>{c.initials}</div><div style={sx(`min-width:0`)}><div style={sx(`font-size:13px;font-weight:700;color:var(--text)`)}>{c.name}</div><div style={sx(`font-size:11px;color:var(--subtle)`)}>{c.exp} · {c.location}</div></div></div>
        <span style={sx(`font-size:12.5px;color:var(--muted)`)}>{c.role}</span>
        <span><span style={sx(`${c.statusSt}`)}>{c.status}</span></span>
        <div style={sx(`display:flex;align-items:center;gap:8px`)}><div style={sx(`flex:1;height:6px;border-radius:4px;background:var(--surface-3);overflow:hidden;max-width:70px`)}><div style={sx(`height:100%;border-radius:4px;width:${c.resumeMatch}%;background:${c.matchColor}`)}></div></div><span className="sr-mono" style={sx(`font-size:11.5px;font-weight:700;color:var(--text-2)`)}>{c.resumeMatch}%</span></div>
        <span className="sr-mono" style={sx(`font-size:14px;font-weight:800;color:${c.scoreColor}`)}>{c.scoreTxt}</span>
        <span style={sx(`font-size:11.5px;color:var(--muted)`)}>{c.applied}</span>
        <span style={sx(`font-size:11.5px;color:var(--muted)`)}>{c.owner}</span>
      </div>
    
</React.Fragment>
))}

    <div style={sx(`display:flex;align-items:center;justify-content:space-between;padding:14px 20px`)}>
      <span style={sx(`font-size:12px;color:var(--muted)`)}>Showing {candCount} candidates</span>
      <div style={sx(`display:flex;gap:6px`)}>
        <button style={sx(`width:32px;height:32px;border-radius:8px;border:1px solid var(--border);background:var(--surface);color:var(--muted);cursor:pointer`)}>‹</button>
        <button style={sx(`width:32px;height:32px;border-radius:8px;border:none;background:var(--primary);color:var(--on-primary);font-weight:700;cursor:pointer`)}>1</button>
        <button style={sx(`width:32px;height:32px;border-radius:8px;border:1px solid var(--border);background:var(--surface);color:var(--muted);cursor:pointer`)}>2</button>
        <button style={sx(`width:32px;height:32px;border-radius:8px;border:1px solid var(--border);background:var(--surface);color:var(--muted);cursor:pointer`)}>›</button>
      </div>
    </div>
  </div>
</div>
  );
}
