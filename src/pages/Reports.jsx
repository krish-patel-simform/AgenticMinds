import React, { useMemo, useState } from 'react';
import Chart from 'react-apexcharts';
import { sx } from '../lib/style.js';
import { getReports } from '../data/mockData.js';
import { verdictStyle, scoreColor } from '../lib/helpers.js';
import { buildRadarChart } from '../lib/chartConfigs.js';

const REPORTS_LIST_META = [
  { id: 'riya', name: 'Riya Sharma', initials: 'RS', role: 'Senior React Engineer', date: 'Jun 13, 2026', score: '8.6', verdict: 'STRONG HIRE', conf: '92%' },
  { id: 'tanishqua', name: 'Tanishqua Bansal', initials: 'TB', role: 'Junior Python Developer', date: 'Jun 10, 2026', score: '6.5', verdict: 'HOLD', conf: '54%' },
  { id: 'riya', name: 'Arjun Nair', initials: 'AN', role: 'Senior React Engineer', date: 'Jun 11, 2026', score: '7.2', verdict: 'HIRE', conf: '81%' },
  { id: 'riya', name: 'Sneha Iyer', initials: 'SI', role: 'Data Scientist', date: 'Jun 09, 2026', score: '8.1', verdict: 'HIRE', conf: '87%' },
  { id: 'tanishqua', name: 'Karan Mehta', initials: 'KM', role: 'DevOps Engineer', date: 'Jun 08, 2026', score: '3.8', verdict: 'REJECT', conf: '76%' },
  { id: 'riya', name: 'Meera Shah', initials: 'MS', role: 'Product Designer', date: 'Jun 07, 2026', score: '7.9', verdict: 'HIRE', conf: '84%' },
];

// props: { initialReportId, themeKey } — TODO: replace getReports() with
// GET /api/reports and GET /api/reports/:id; wire doReject/doHold/doAdvance
// to POST /api/candidates/:id/decision.
export default function Reports({ initialReportId, themeKey, toast }) {
  const [view, setView] = useState(initialReportId ? 'report' : 'list');
  const [selectedReport, setSelectedReport] = useState(initialReportId || 'riya');

  const REPORTS = getReports();
  const openReport = (id) => { setSelectedReport(id); setView('report'); };
  const backReports = () => setView('list');

  // allow parent (e.g. dashboard "pending decisions" row) to deep-link in
  React.useEffect(() => {
    if (initialReportId) { setSelectedReport(initialReportId); setView('report'); }
  }, [initialReportId]);

  const reportsList = REPORTS_LIST_META.map((r) => ({
    ...r,
    verdictSt: verdictStyle(r.verdict),
    scoreColor: `var(${scoreColor(parseFloat(r.score))})`,
    open: () => openReport(r.id),
  }));

  const rd = REPORTS[selectedReport] || REPORTS.riya;
  const ringR = 52, circ = 2 * Math.PI * ringR;
  const rep = {
    ...rd,
    verdictSt: verdictStyle(rd.verdict),
    ringCirc: circ.toFixed(1),
    ringOffset: (circ - (rd.score / 10) * circ).toFixed(1),
    ringColor: `var(${scoreColor(rd.score)})`,
    subScores: rd.subScores.map((s) => ({ ...s, color: `var(${scoreColor(s.score)})`, pct: s.score * 10 + '%' })),
    questions: rd.questions.map((q, i) => ({ ...q, n: i + 1, color: `var(${scoreColor(q.score)})`, pct: q.score * 10 + '%' })),
    qMissing: rd.questions.length < 5,
    qMissingCount: 5 - rd.questions.length,
    hasFlags: rd.flags.length > 0,
    confColor: rd.confidence >= 75 ? 'var(--st-shortlist)' : rd.confidence >= 50 ? 'var(--st-hold)' : 'var(--st-rejected)',
    doReject: () => toast('✕', 'Candidate rejected', rd.name + ' moved to Rejected.'),
    doHold: () => toast('↻', 'Marked on hold', rd.name + ' — reschedule link sent.'),
    doAdvance: () => toast('→', 'Advanced', rd.name + ' moved to Technical Round.'),
  };

  const radarChart = useMemo(() => buildRadarChart(rd.competencies), [themeKey, selectedReport]);

  if (view === 'report') {
    return (
<div className="sr-page">
  <button onClick={backReports} style={sx(`display:inline-flex;align-items:center;gap:6px;color:var(--primary);font-size:13px;font-weight:700;background:none;border:none;cursor:pointer;margin-bottom:16px`)}><svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M9 2L4 7l5 5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>Back to Reports</button>

  <div style={sx(`display:flex;align-items:center;justify-content:space-between;margin-bottom:20px;flex-wrap:wrap;gap:14px`)}>
    <div style={sx(`display:flex;align-items:center;gap:15px`)}>
      <div style={sx(`width:54px;height:54px;border-radius:15px;background:linear-gradient(135deg,var(--primary),var(--primary-2));color:#fff;display:flex;align-items:center;justify-content:center;font-size:19px;font-weight:800`)}>{rep.initials}</div>
      <div>
        <div style={sx(`display:flex;align-items:center;gap:11px`)}><h1 style={sx(`font-size:22px;font-weight:800;letter-spacing:-.03em;color:var(--text);white-space:nowrap`)}>{rep.name}</h1><span style={sx(`${rep.verdictSt}`)}>{rep.verdict}</span></div>
        <p style={sx(`font-size:13px;color:var(--muted);margin-top:2px`)}>{rep.role} · screened by {rep.screenedBy} · {rep.duration}</p>
      </div>
    </div>
    <div style={sx(`display:flex;gap:9px`)}>
      <button style={sx(`height:38px;padding:0 15px;border-radius:10px;border:1px solid var(--border);background:var(--surface);color:var(--text-2);font-size:13px;font-weight:600;cursor:pointer`)} data-hz="36">Share</button>
      <button style={sx(`height:38px;padding:0 15px;border-radius:10px;border:1px solid var(--border);background:var(--surface);color:var(--text-2);font-size:13px;font-weight:600;cursor:pointer`)} data-hz="37">Export PDF</button>
    </div>
  </div>

  <div style={sx(`display:grid;grid-template-columns:320px 1fr;gap:18px;align-items:start`)}>
    {/* LEFT COLUMN */}
    <div style={sx(`display:flex;flex-direction:column;gap:16px`)}>
      {/* candidate card */}
      <div style={sx(`background:var(--surface);border:1px solid var(--border);border-radius:14px;box-shadow:var(--shadow);padding:18px`)}>
        <div style={sx(`font-size:11px;font-weight:800;color:var(--muted);letter-spacing:.06em;text-transform:uppercase;margin-bottom:12px`)}>Candidate</div>
        <div style={sx(`display:flex;flex-direction:column;gap:1px`)}>
          <div style={sx(`display:flex;justify-content:space-between;padding:8px 0;border-bottom:1px solid var(--border)`)}><span style={sx(`font-size:12px;color:var(--muted);font-weight:600`)}>Email</span><span style={sx(`font-size:12px;color:var(--text);font-weight:600`)}>{rep.email}</span></div>
          <div style={sx(`display:flex;justify-content:space-between;padding:8px 0;border-bottom:1px solid var(--border)`)}><span style={sx(`font-size:12px;color:var(--muted);font-weight:600`)}>Phone</span><span className="sr-mono" style={sx(`font-size:12px;color:var(--text);font-weight:600`)}>{rep.phone}</span></div>
          <div style={sx(`display:flex;justify-content:space-between;padding:8px 0;border-bottom:1px solid var(--border)`)}><span style={sx(`font-size:12px;color:var(--muted);font-weight:600`)}>Experience</span><span style={sx(`font-size:12px;color:var(--text);font-weight:600`)}>{rep.exp}</span></div>
          <div style={sx(`display:flex;justify-content:space-between;padding:8px 0;border-bottom:1px solid var(--border)`)}><span style={sx(`font-size:12px;color:var(--muted);font-weight:600`)}>Location</span><span style={sx(`font-size:12px;color:var(--text);font-weight:600`)}>{rep.location}</span></div>
          <div style={sx(`display:flex;justify-content:space-between;padding:8px 0`)}><span style={sx(`font-size:12px;color:var(--muted);font-weight:600`)}>Applied</span><span style={sx(`font-size:12px;color:var(--text);font-weight:600`)}>{rep.applied}</span></div>
        </div>
      </div>

      {/* call outcome + timeline */}
      <div style={sx(`background:var(--surface);border:1px solid var(--border);border-radius:14px;box-shadow:var(--shadow);padding:18px`)}>
        <div style={sx(`font-size:11px;font-weight:800;color:var(--muted);letter-spacing:.06em;text-transform:uppercase;margin-bottom:12px`)}>Call Outcome</div>
        <div style={sx(`display:flex;align-items:center;gap:11px;padding:12px;border-radius:11px;background:var(--surface-2);border:1px solid var(--border);margin-bottom:14px`)}>
          <div style={sx(`width:36px;height:36px;border-radius:10px;background:var(--primary-soft);color:var(--primary);display:flex;align-items:center;justify-content:center;font-size:16px`)}>🎧</div>
          <div><div style={sx(`font-size:13px;font-weight:700;color:var(--text)`)}>{rep.outcomeLabel}</div><div style={sx(`font-size:11px;color:var(--muted);margin-top:1px`)}>{rep.outcomeSub}</div></div>
        </div>
        <div style={sx(`font-size:10.5px;font-weight:800;color:var(--subtle);letter-spacing:.05em;text-transform:uppercase;margin-bottom:7px`)}>Call Timeline</div>
        <div style={sx(`height:26px;border-radius:7px;overflow:hidden;display:flex;gap:1.5px`)}>
          {(rep.callSegs||[]).map((s, $index) => (
<React.Fragment key={$index}>
<div style={sx(`height:100%;width:${s.p}%;background:var(${s.c})`)}></div>
</React.Fragment>
))}

        </div>
        <div style={sx(`display:flex;gap:14px;margin-top:9px;flex-wrap:wrap`)}>
          <span style={sx(`display:flex;align-items:center;gap:5px;font-size:11px;color:var(--muted)`)}><span style={sx(`width:9px;height:9px;border-radius:3px;background:var(--primary)`)}></span>Agent</span>
          <span style={sx(`display:flex;align-items:center;gap:5px;font-size:11px;color:var(--muted)`)}><span style={sx(`width:9px;height:9px;border-radius:3px;background:var(--st-interview)`)}></span>Candidate</span>
          <span style={sx(`display:flex;align-items:center;gap:5px;font-size:11px;color:var(--muted)`)}><span style={sx(`width:9px;height:9px;border-radius:3px;background:var(--st-rejected)`)}></span>Dropped</span>
        </div>
      </div>

      {/* AI confidence */}
      <div style={sx(`background:var(--surface);border:1px solid var(--border);border-radius:14px;box-shadow:var(--shadow);padding:18px`)}>
        <div style={sx(`display:flex;align-items:center;justify-content:space-between;margin-bottom:10px`)}><span style={sx(`font-size:11px;font-weight:800;color:var(--muted);letter-spacing:.06em;text-transform:uppercase`)}>AI Confidence</span><span className="sr-mono" style={sx(`font-size:15px;font-weight:800;color:${rep.confColor}`)}>{rep.confidence}%</span></div>
        <div style={sx(`height:9px;border-radius:5px;background:var(--surface-3);overflow:hidden`)}><div style={sx(`height:100%;border-radius:5px;width:${rep.confidence}%;background:${rep.confColor}`)}></div></div>
        <div style={sx(`font-size:11px;color:var(--muted);margin-top:9px;line-height:1.5`)}>Confidence in this assessment given call completeness and response clarity.</div>
      </div>

      {/* activity timeline */}
      <div style={sx(`background:var(--surface);border:1px solid var(--border);border-radius:14px;box-shadow:var(--shadow);padding:18px`)}>
        <div style={sx(`font-size:11px;font-weight:800;color:var(--muted);letter-spacing:.06em;text-transform:uppercase;margin-bottom:14px`)}>Activity Timeline</div>
        {(rep.timeline||[]).map((t, $index) => (
<React.Fragment key={$index}>

          <div style={sx(`display:flex;gap:11px`)}>
            <div style={sx(`display:flex;flex-direction:column;align-items:center`)}><div style={sx(`width:10px;height:10px;border-radius:50%;margin-top:3px;flex-shrink:0;background:var(--primary);border:2px solid var(--primary)`)}></div><div style={sx(`width:1.5px;flex:1;background:var(--border);margin:3px 0;min-height:12px`)}></div></div>
            <div style={sx(`padding-bottom:12px`)}><div style={sx(`font-size:12.5px;font-weight:600;color:var(--text)`)}>{t.label}</div><div className="sr-mono" style={sx(`font-size:10.5px;color:var(--subtle);margin-top:1px`)}>{t.time}</div></div>
          </div>
        
</React.Fragment>
))}

      </div>
    </div>

    {/* RIGHT COLUMN */}
    <div style={sx(`display:flex;flex-direction:column;gap:16px`)}>
      {/* score hero */}
      <div style={sx(`background:var(--surface);border:1px solid var(--border);border-radius:16px;box-shadow:var(--shadow);padding:22px;display:grid;grid-template-columns:auto 1fr auto;gap:26px;align-items:center`)}>
        <div style={sx(`position:relative;width:128px;height:128px;flex-shrink:0`)}>
          <svg width="128" height="128" viewBox="0 0 128 128" style={sx(`transform:rotate(-90deg)`)}><circle cx="64" cy="64" r="52" fill="none" stroke="var(--surface-3)" stroke-width="11"/><circle cx="64" cy="64" r="52" fill="none" stroke={rep.ringColor} stroke-width="11" stroke-linecap="round" stroke-dasharray={rep.ringCirc} stroke-dashoffset={rep.ringOffset}/></svg>
          <div style={sx(`position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center`)}><span className="sr-mono" style={sx(`font-size:34px;font-weight:800;color:${rep.ringColor};line-height:1`)}>{rep.score}</span><span style={sx(`font-size:11px;color:var(--muted);font-weight:700`)}>/ 10</span></div>
        </div>
        <div>
          <div style={sx(`font-size:11px;font-weight:800;color:var(--muted);letter-spacing:.06em;text-transform:uppercase;margin-bottom:6px`)}>Overall AI Assessment</div>
          <div style={sx(`display:flex;align-items:center;gap:10px;margin-bottom:12px`)}><span style={sx(`${rep.verdictSt}`)}>{rep.verdict}</span><span style={sx(`font-size:12.5px;color:var(--muted)`)}>Resume match <strong style={sx(`color:var(--text)`)}>{rep.resumeMatch}%</strong></span></div>
          <div style={sx(`display:flex;gap:8px;flex-wrap:wrap`)}>
            <span style={sx(`font-size:11px;font-weight:700;color:var(--st-rejected);background:var(--st-rejected-bg);padding:4px 11px;border-radius:8px`)}>Reject &lt; 5</span>
            <span style={sx(`font-size:11px;font-weight:700;color:var(--st-hold);background:var(--st-hold-bg);padding:4px 11px;border-radius:8px`)}>Hold 5–7.5</span>
            <span style={sx(`font-size:11px;font-weight:700;color:var(--st-shortlist);background:var(--st-shortlist-bg);padding:4px 11px;border-radius:8px`)}>Hire 7.5+</span>
          </div>
        </div>
        <div style={sx(`width:220px;height:190px`)}><Chart key={themeKey} type={radarChart.type} height={radarChart.height} series={radarChart.series} options={radarChart.options} /></div>
      </div>

      {/* LLM summary */}
      <div style={sx(`background:var(--surface);border:1px solid var(--border);border-radius:14px;box-shadow:var(--shadow);padding:20px`)}>
        <div style={sx(`display:flex;align-items:center;gap:8px;margin-bottom:11px`)}><span style={sx(`font-size:14px`)}>✨</span><span style={sx(`font-size:13.5px;font-weight:700;color:var(--text)`)}>LLM Summary</span></div>
        <p style={sx(`font-size:13.5px;color:var(--text-2);line-height:1.7`)}>{rep.summary}</p>
      </div>

      {/* sub-scores */}
      <div style={sx(`background:var(--surface);border:1px solid var(--border);border-radius:14px;box-shadow:var(--shadow);padding:20px`)}>
        <div style={sx(`font-size:13.5px;font-weight:700;color:var(--text);margin-bottom:16px`)}>Competency Breakdown</div>
        <div style={sx(`display:grid;grid-template-columns:1fr 1fr;gap:14px 26px`)}>
          {(rep.subScores||[]).map((s, $index) => (
<React.Fragment key={$index}>

            <div>
              <div style={sx(`display:flex;justify-content:space-between;margin-bottom:6px`)}><span style={sx(`font-size:12.5px;color:var(--text-2);font-weight:600`)}>{s.label}</span><span className="sr-mono" style={sx(`font-size:12.5px;font-weight:800;color:${s.color}`)}>{s.score}</span></div>
              <div style={sx(`height:7px;border-radius:4px;background:var(--surface-3);overflow:hidden`)}><div style={sx(`height:100%;border-radius:4px;width:${s.pct};background:${s.color}`)}></div></div>
            </div>
          
</React.Fragment>
))}

        </div>
      </div>

      {/* strengths / weaknesses / missing */}
      <div style={sx(`display:grid;grid-template-columns:1fr 1fr;gap:16px`)}>
        <div style={sx(`background:var(--surface);border:1px solid var(--border);border-radius:14px;box-shadow:var(--shadow);padding:18px`)}>
          <div style={sx(`font-size:11px;font-weight:800;color:var(--st-shortlist);letter-spacing:.06em;text-transform:uppercase;margin-bottom:12px`)}>✓ Strengths</div>
          {(rep.strengths||[]).map((s, $index) => (
<React.Fragment key={$index}>
<div style={sx(`display:flex;gap:8px;font-size:12.5px;color:var(--text-2);margin-bottom:9px;line-height:1.5`)}><span style={sx(`color:var(--st-shortlist);font-weight:800`)}>•</span>{s}</div>
</React.Fragment>
))}

        </div>
        <div style={sx(`background:var(--surface);border:1px solid var(--border);border-radius:14px;box-shadow:var(--shadow);padding:18px`)}>
          <div style={sx(`font-size:11px;font-weight:800;color:var(--st-hold);letter-spacing:.06em;text-transform:uppercase;margin-bottom:12px`)}>⚠ Areas of Concern</div>
          {(rep.weaknesses||[]).map((w, $index) => (
<React.Fragment key={$index}>
<div style={sx(`display:flex;gap:8px;font-size:12.5px;color:var(--text-2);margin-bottom:9px;line-height:1.5`)}><span style={sx(`color:var(--st-hold);font-weight:800`)}>•</span>{w}</div>
</React.Fragment>
))}

          <div style={sx(`margin-top:12px;padding-top:12px;border-top:1px solid var(--border)`)}><div style={sx(`font-size:10.5px;font-weight:800;color:var(--muted);letter-spacing:.05em;text-transform:uppercase;margin-bottom:8px`)}>Missing Skills</div><div style={sx(`display:flex;gap:6px;flex-wrap:wrap`)}>{(rep.missing||[]).map((m, $index) => (
<React.Fragment key={$index}>
<span style={sx(`font-size:11px;font-weight:700;color:var(--st-rejected);background:var(--st-rejected-bg);padding:3px 10px;border-radius:7px`)}>{m}</span>
</React.Fragment>
))}
</div></div>
        </div>
      </div>

      {/* flags */}
      {Boolean(rep.hasFlags) && (
<React.Fragment>

      <div style={sx(`background:var(--st-rejected-bg);border:1px solid var(--st-rejected);border-radius:14px;padding:16px 18px`)}>
        <div style={sx(`font-size:11px;font-weight:800;color:var(--st-rejected);letter-spacing:.06em;text-transform:uppercase;margin-bottom:10px`)}>⚑ Red Flags</div>
        {(rep.flags||[]).map((f, $index) => (
<React.Fragment key={$index}>
<div style={sx(`display:flex;gap:8px;font-size:12.5px;color:var(--st-rejected);margin-bottom:6px;font-weight:600`)}><span>•</span>{f}</div>
</React.Fragment>
))}

      </div>
      
</React.Fragment>
)}


      {/* fit assessment */}
      <div style={sx(`background:var(--surface);border:1px solid var(--border);border-radius:14px;box-shadow:var(--shadow);padding:20px`)}>
        <div style={sx(`font-size:13.5px;font-weight:700;color:var(--text);margin-bottom:6px`)}>Fit Assessment</div>
        {(rep.fit||[]).map((f, $index) => (
<React.Fragment key={$index}>

          <div style={sx(`display:grid;grid-template-columns:150px 1fr;gap:12px;padding:11px 0;border-bottom:1px solid var(--border)`)}><span style={sx(`font-size:12.5px;color:var(--muted);font-weight:700`)}>{f.label}</span><span style={sx(`font-size:12.5px;color:var(--text-2)`)}>{f.value}</span></div>
        
</React.Fragment>
))}

      </div>

      {/* transcript highlights */}
      <div style={sx(`background:var(--surface);border:1px solid var(--border);border-radius:14px;box-shadow:var(--shadow);padding:20px`)}>
        <div style={sx(`font-size:13.5px;font-weight:700;color:var(--text);margin-bottom:16px`)}>Interview Highlights</div>
        {(rep.highlights||[]).map((h, $index) => (
<React.Fragment key={$index}>

          <div style={sx(`display:flex;gap:13px;margin-bottom:14px`)}>
            <span className="sr-mono" style={sx(`font-size:11px;font-weight:700;color:var(--primary);background:var(--primary-soft);padding:3px 8px;border-radius:6px;height:fit-content;white-space:nowrap`)}>{h.t}</span>
            <div><div style={sx(`font-size:13px;color:var(--text-2);line-height:1.55`)}>{h.text}</div><span style={sx(`font-size:10.5px;font-weight:700;color:var(--muted);text-transform:uppercase;letter-spacing:.04em`)}>{h.tag}</span></div>
          </div>
        
</React.Fragment>
))}

      </div>

      {/* question by question */}
      <div style={sx(`background:var(--surface);border:1px solid var(--border);border-radius:14px;box-shadow:var(--shadow);padding:20px`)}>
        <div style={sx(`font-size:13.5px;font-weight:700;color:var(--text);margin-bottom:16px`)}>Question-by-Question Evaluation</div>
        {(rep.questions||[]).map((q, $index) => (
<React.Fragment key={$index}>

          <div style={sx(`border:1px solid var(--border);border-radius:11px;padding:15px;margin-bottom:11px`)}>
            <div style={sx(`display:flex;align-items:center;justify-content:space-between;margin-bottom:8px`)}>
              <div style={sx(`display:flex;align-items:center;gap:9px`)}><span style={sx(`width:22px;height:22px;border-radius:50%;background:var(--primary-soft);color:var(--primary);font-size:11px;font-weight:800;display:flex;align-items:center;justify-content:center`)}>{q.n}</span><span style={sx(`font-size:11px;font-weight:800;color:var(--primary);text-transform:uppercase;letter-spacing:.04em`)}>{q.topic}</span></div>
              <div style={sx(`display:flex;align-items:center;gap:9px`)}><span style={sx(`font-size:10.5px;font-weight:700;color:var(--muted)`)}>{q.quality}</span><span className="sr-mono" style={sx(`font-size:14px;font-weight:800;color:${q.color}`)}>{q.score}</span></div>
            </div>
            <div style={sx(`font-size:12.5px;color:var(--muted);margin-bottom:8px;line-height:1.5`)}>{q.q}</div>
            <div style={sx(`font-size:12.5px;color:var(--text-2);line-height:1.6`)}>{q.answer}</div>
            <div style={sx(`height:5px;border-radius:3px;background:var(--surface-3);margin-top:11px;overflow:hidden`)}><div style={sx(`height:100%;border-radius:3px;width:${q.pct};background:${q.color}`)}></div></div>
          </div>
        
</React.Fragment>
))}

        {Boolean(rep.qMissing) && (
<React.Fragment>

        <div style={sx(`border:1px dashed var(--border);border-radius:11px;padding:16px;text-align:center;color:var(--muted);font-size:12.5px`)}>{rep.qMissingCount} questions not answered — call ended early</div>
        
</React.Fragment>
)}

      </div>

      {/* decision bar */}
      <div style={sx(`background:var(--surface);border:1px solid var(--border);border-radius:14px;box-shadow:var(--shadow);padding:18px`)}>
        <div style={sx(`font-size:11px;font-weight:800;color:var(--muted);letter-spacing:.06em;text-transform:uppercase;margin-bottom:13px`)}>Your Decision</div>
        <div style={sx(`display:flex;gap:10px`)}>
          <button onClick={rep.doReject} style={sx(`flex:1;height:44px;border-radius:11px;border:1px solid var(--st-rejected);background:var(--st-rejected-bg);color:var(--st-rejected);font-size:13.5px;font-weight:700;cursor:pointer`)}>✕ Reject</button>
          <button onClick={rep.doHold} style={sx(`flex:1;height:44px;border-radius:11px;border:1px solid var(--st-hold);background:var(--st-hold-bg);color:var(--st-hold);font-size:13.5px;font-weight:700;cursor:pointer`)}>↻ Hold / Reschedule</button>
          <button onClick={rep.doAdvance} style={sx(`flex:1.4;height:44px;border-radius:11px;border:none;background:var(--primary);color:var(--on-primary);font-size:13.5px;font-weight:700;cursor:pointer;box-shadow:var(--shadow)`)} data-hz="38">→ Advance to Technical Round</button>
        </div>
      </div>
    </div>
  </div>
</div>
    );
  }

  return (
<div className="sr-page">
  <div style={sx(`display:flex;align-items:flex-start;justify-content:space-between;margin-bottom:20px`)}>
    <div><h1 style={sx(`font-size:23px;font-weight:800;letter-spacing:-.03em;color:var(--text)`)}>Interview Reports</h1><p style={sx(`font-size:13.5px;color:var(--muted);margin-top:3px`)}>184 LLM-scored screening reports · click any row to open the full report</p></div>
    <button style={sx(`height:38px;padding:0 16px;border-radius:10px;border:1px solid var(--border);background:var(--surface);color:var(--text-2);font-size:13px;font-weight:600;cursor:pointer;display:flex;align-items:center;gap:7px`)} data-hz="34"><svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M7 1v8M4 6l3 3 3-3M2 12h10" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>Export</button>
  </div>
  <div style={sx(`background:var(--surface);border:1px solid var(--border);border-radius:14px;box-shadow:var(--shadow);overflow:hidden`)}>
    <div style={sx(`display:grid;grid-template-columns:2.2fr 1.6fr 1fr .8fr 1fr .8fr;gap:12px;padding:12px 20px;background:var(--surface-2);border-bottom:1px solid var(--border);font-size:10.5px;font-weight:800;color:var(--muted);letter-spacing:.05em;text-transform:uppercase`)}>
      <span>Candidate</span><span>Position</span><span>Screened</span><span>Score</span><span>Verdict</span><span>Confidence</span>
    </div>
    {(reportsList||[]).map((r, $index) => (
<React.Fragment key={$index}>

      <div onClick={r.open} style={sx(`display:grid;grid-template-columns:2.2fr 1.6fr 1fr .8fr 1fr .8fr;gap:12px;padding:14px 20px;border-bottom:1px solid var(--border);align-items:center;cursor:pointer`)} data-hz="35">
        <div style={sx(`display:flex;align-items:center;gap:11px`)}><div style={sx(`width:34px;height:34px;border-radius:50%;background:var(--primary-soft);color:var(--primary);display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:700`)}>{r.initials}</div><span style={sx(`font-size:13px;font-weight:700;color:var(--text)`)}>{r.name}</span></div>
        <span style={sx(`font-size:12.5px;color:var(--muted)`)}>{r.role}</span>
        <span style={sx(`font-size:12.5px;color:var(--muted)`)}>{r.date}</span>
        <span className="sr-mono" style={sx(`font-size:14px;font-weight:800;color:${r.scoreColor}`)}>{r.score}</span>
        <span style={sx(`${r.verdictSt}`)}>{r.verdict}</span>
        <span className="sr-mono" style={sx(`font-size:12.5px;font-weight:700;color:var(--text-2)`)}>{r.conf}</span>
      </div>
    
</React.Fragment>
))}

  </div>
</div>
  );
}
