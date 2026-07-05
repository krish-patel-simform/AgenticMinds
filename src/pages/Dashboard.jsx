import React, { useMemo } from 'react';
import Chart from 'react-apexcharts';
import { sx } from '../lib/style.js';
import { buildDashboardCharts } from '../lib/chartConfigs.js';
import { verdictStyle } from '../lib/helpers.js';

const kpis = [
  { label: 'Active Jobs', value: '7', icon: '💼', iconBg: 'var(--primary-soft)', iconFg: 'var(--primary)', delta: '+1', deltaNote: 'this week', deltaColor: 'var(--st-shortlist)' },
  { label: 'Total Candidates', value: '326', icon: '👥', iconBg: 'var(--st-screening-bg)', iconFg: 'var(--st-screening)', delta: '+42', deltaNote: 'this week', deltaColor: 'var(--st-shortlist)' },
  { label: 'Interviews Completed', value: '184', icon: '✅', iconBg: 'var(--st-shortlist-bg)', iconFg: 'var(--st-shortlist)', delta: '+14', deltaNote: 'today', deltaColor: 'var(--st-shortlist)' },
  { label: 'Awaiting Review', value: '5', icon: '⏳', iconBg: 'var(--st-hold-bg)', iconFg: 'var(--st-hold)', delta: 'Action', deltaNote: 'needed', deltaColor: 'var(--st-hold)' },
  { label: 'Shortlisted', value: '33', icon: '⭐', iconBg: 'var(--st-review-bg)', iconFg: 'var(--st-review)', delta: '+6', deltaNote: 'this week', deltaColor: 'var(--st-shortlist)' },
  { label: 'Rejected', value: '48', icon: '✕', iconBg: 'var(--st-rejected-bg)', iconFg: 'var(--st-rejected)', delta: '15%', deltaNote: 'pass rate', deltaColor: 'var(--muted)' },
  { label: 'Avg AI Score', value: '7.4', icon: '📈', iconBg: 'var(--st-interview-bg)', iconFg: 'var(--st-interview)', delta: '+0.3', deltaNote: 'vs last mo', deltaColor: 'var(--st-shortlist)' },
  { label: 'Avg Duration', value: '11m', icon: '⏱️', iconBg: 'var(--st-applied-bg)', iconFg: 'var(--st-applied)', delta: '−1m', deltaNote: 'vs last mo', deltaColor: 'var(--st-shortlist)' },
];

const PENDING_RAW = [
  { name: 'Riya Sharma', role: 'Senior React Engineer', when: '2h ago', score: '8.6', verdict: 'STRONG HIRE', initials: 'RS', rid: 'riya' },
  { name: 'Arjun Nair', role: 'Senior React Engineer', when: '4h ago', score: '7.2', verdict: 'HIRE', initials: 'AN', rid: 'riya' },
  { name: 'Tanishqua Bansal', role: 'Junior Python Developer', when: 'yesterday', score: '6.5', verdict: 'HOLD', initials: 'TB', rid: 'tanishqua' },
  { name: 'Karan Mehta', role: 'DevOps Engineer', when: 'yesterday', score: '3.8', verdict: 'REJECT', initials: 'KM', rid: 'tanishqua' },
];

const upcoming = [
  { time: '11:30', ampm: 'AM', name: 'Sneha Iyer', role: 'Data Scientist', bar: 'var(--c1)' },
  { time: '12:15', ampm: 'PM', name: 'Rohan Gupta', role: 'QA Automation', bar: 'var(--c3)' },
  { time: '02:00', ampm: 'PM', name: 'Meera Shah', role: 'Product Designer', bar: 'var(--c4)' },
  { time: '03:45', ampm: 'PM', name: 'Vikram Rao', role: 'Senior React Engineer', bar: 'var(--c5)' },
];

const activity = [
  { text: 'AI report generated for Riya Sharma — Strong Hire (8.6)', time: '2 hours ago', dot: 'var(--st-shortlist)' },
  { text: 'Arjun Nair completed AI screening call (12m 04s)', time: '4 hours ago', dot: 'var(--st-interview)' },
  { text: 'Karan Mehta call dropped at 4:12 — flagged for review', time: '6 hours ago', dot: 'var(--st-rejected)' },
  { text: 'New position Data Scientist published by Priya', time: 'yesterday', dot: 'var(--primary)' },
  { text: '12 new applications on Senior React Engineer', time: 'yesterday', dot: 'var(--st-applied)' },
];

// props: { onOpenWizard, onGoPipeline, onGoReview, onGoCalendar, onOpenReport, themeKey }
// TODO: replace the const arrays above with real GET /api/dashboard data.
export default function Dashboard({ onOpenWizard, onGoPipeline, onGoReview, onGoCalendar, onOpenReport, themeKey }) {
  const charts = useMemo(() => buildDashboardCharts(), [themeKey]);
  const pending = PENDING_RAW.map((p) => ({ ...p, verdictSt: verdictStyle(p.verdict), open: () => onOpenReport(p.rid) }));

  return (
<div className="sr-page">
  <div style={sx(`display:flex;align-items:flex-start;justify-content:space-between;margin-bottom:22px;flex-wrap:wrap;gap:14px`)}>
    <div>
      <h1 style={sx(`font-size:23px;font-weight:800;letter-spacing:-.03em;color:var(--text)`)}>Good morning, Aditi 👋</h1>
      <p style={sx(`font-size:13.5px;color:var(--muted);margin-top:3px`)}>Here's your hiring snapshot for Saturday, July 4 · 3 calls completed today.</p>
    </div>
    <div style={sx(`display:flex;gap:9px`)}>
      <button onClick={onGoPipeline} style={sx(`height:40px;padding:0 16px;border-radius:10px;border:1px solid var(--border);background:var(--surface);color:var(--text-2);font-size:13px;font-weight:600;cursor:pointer;display:flex;align-items:center;gap:7px`)} data-hz="17">View pipeline</button>
      <button onClick={onOpenWizard} style={sx(`height:40px;padding:0 18px;border-radius:10px;border:none;background:var(--primary);color:var(--on-primary);font-size:13px;font-weight:700;cursor:pointer;display:flex;align-items:center;gap:7px;box-shadow:var(--shadow)`)} data-hz="18"><svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M7 2v10M2 7h10" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>Create Job</button>
    </div>
  </div>

  {/* KPI GRID */}
  <div style={sx(`display:grid;grid-template-columns:repeat(4,1fr);gap:15px;margin-bottom:16px`)}>
    {(kpis||[]).map((k, $index) => (
<React.Fragment key={$index}>

      <div style={sx(`background:var(--surface);border:1px solid var(--border);border-radius:14px;padding:17px 18px;box-shadow:var(--shadow)`)}>
        <div style={sx(`display:flex;align-items:center;justify-content:space-between;margin-bottom:12px`)}>
          <span style={sx(`font-size:11.5px;font-weight:700;color:var(--muted)`)}>{k.label}</span>
          <span style={sx(`width:30px;height:30px;border-radius:8px;background:${k.iconBg};color:${k.iconFg};display:flex;align-items:center;justify-content:center;font-size:14px`)}>{k.icon}</span>
        </div>
        <div style={sx(`font-size:27px;font-weight:800;letter-spacing:-.03em;color:var(--text);line-height:1`)} className="sr-mono">{k.value}</div>
        <div style={sx(`display:flex;align-items:center;gap:5px;margin-top:9px`)}>
          <span style={sx(`font-size:11px;font-weight:700;color:${k.deltaColor}`)}>{k.delta}</span>
          <span style={sx(`font-size:10.5px;color:var(--subtle)`)}>{k.deltaNote}</span>
        </div>
      </div>
    
</React.Fragment>
))}

  </div>

  {/* CHART ROW 1 */}
  <div style={sx(`display:grid;grid-template-columns:1.5fr 1fr;gap:16px;margin-bottom:16px`)}>
    <div style={sx(`background:var(--surface);border:1px solid var(--border);border-radius:14px;box-shadow:var(--shadow)`)}>
      <div style={sx(`padding:16px 20px;border-bottom:1px solid var(--border);display:flex;align-items:center;justify-content:space-between`)}>
        <div><div style={sx(`font-size:14px;font-weight:700;color:var(--text)`)}>Hiring Funnel</div><div style={sx(`font-size:11.5px;color:var(--muted);margin-top:1px`)}>Conversion across screening stages</div></div>
        <span style={sx(`font-size:11px;font-weight:700;color:var(--st-shortlist);background:var(--st-shortlist-bg);padding:3px 9px;border-radius:20px`)}>23% pass rate</span>
      </div>
      <div style={sx(`padding:8px 10px 4px`)}><Chart key={themeKey+"f"} type={charts.funnel.type} height={charts.funnel.height} series={charts.funnel.series} options={charts.funnel.options} /></div>
    </div>
    <div style={sx(`background:var(--surface);border:1px solid var(--border);border-radius:14px;box-shadow:var(--shadow)`)}>
      <div style={sx(`padding:16px 20px;border-bottom:1px solid var(--border)`)}><div style={sx(`font-size:14px;font-weight:700;color:var(--text)`)}>Candidate Pipeline</div><div style={sx(`font-size:11.5px;color:var(--muted);margin-top:1px`)}>By current stage</div></div>
      <div style={sx(`padding:10px`)}><Chart key={themeKey+"p"} type={charts.pipeline.type} height={charts.pipeline.height} series={charts.pipeline.series} options={charts.pipeline.options} /></div>
    </div>
  </div>

  {/* CHART ROW 2 */}
  <div style={sx(`display:grid;grid-template-columns:1fr 1fr 1fr;gap:16px;margin-bottom:16px`)}>
    <div style={sx(`background:var(--surface);border:1px solid var(--border);border-radius:14px;box-shadow:var(--shadow)`)}>
      <div style={sx(`padding:15px 18px;border-bottom:1px solid var(--border)`)}><div style={sx(`font-size:13.5px;font-weight:700;color:var(--text)`)}>Interview Completion Trend</div></div>
      <div style={sx(`padding:8px`)}><Chart key={themeKey+"t"} type={charts.trend.type} height={charts.trend.height} series={charts.trend.series} options={charts.trend.options} /></div>
    </div>
    <div style={sx(`background:var(--surface);border:1px solid var(--border);border-radius:14px;box-shadow:var(--shadow)`)}>
      <div style={sx(`padding:15px 18px;border-bottom:1px solid var(--border)`)}><div style={sx(`font-size:13.5px;font-weight:700;color:var(--text)`)}>Skill Distribution</div></div>
      <div style={sx(`padding:8px`)}><Chart key={themeKey+"sk"} type={charts.skills.type} height={charts.skills.height} series={charts.skills.series} options={charts.skills.options} /></div>
    </div>
    <div style={sx(`background:var(--surface);border:1px solid var(--border);border-radius:14px;box-shadow:var(--shadow)`)}>
      <div style={sx(`padding:15px 18px;border-bottom:1px solid var(--border)`)}><div style={sx(`font-size:13.5px;font-weight:700;color:var(--text)`)}>Candidate Source</div></div>
      <div style={sx(`padding:10px`)}><Chart key={themeKey+"so"} type={charts.source.type} height={charts.source.height} series={charts.source.series} options={charts.source.options} /></div>
    </div>
  </div>

  {/* BOTTOM ROW */}
  <div style={sx(`display:grid;grid-template-columns:1.4fr 1fr;gap:16px`)}>
    <div style={sx(`display:flex;flex-direction:column;gap:16px`)}>
      {/* pending decisions */}
      <div style={sx(`background:var(--surface);border:1px solid var(--border);border-radius:14px;box-shadow:var(--shadow)`)}>
        <div style={sx(`padding:16px 20px;border-bottom:1px solid var(--border);display:flex;align-items:center;justify-content:space-between`)}>
          <div style={sx(`font-size:14px;font-weight:700;color:var(--text)`)}>Pending Recruiter Decisions</div>
          <button onClick={onGoReview} style={sx(`font-size:12px;font-weight:700;color:var(--primary);background:none;border:none;cursor:pointer`)}>Open review queue →</button>
        </div>
        <div>
          {(pending||[]).map((p, $index) => (
<React.Fragment key={$index}>

            <div onClick={p.open} style={sx(`display:flex;align-items:center;gap:13px;padding:13px 20px;border-bottom:1px solid var(--border);cursor:pointer`)} data-hz="19">
              <div style={sx(`width:38px;height:38px;border-radius:50%;background:var(--primary-soft);color:var(--primary);display:flex;align-items:center;justify-content:center;font-size:13px;font-weight:700;flex-shrink:0`)}>{p.initials}</div>
              <div style={sx(`flex:1;min-width:0`)}>
                <div style={sx(`font-size:13px;font-weight:700;color:var(--text)`)}>{p.name}</div>
                <div style={sx(`font-size:11.5px;color:var(--muted)`)}>{p.role} · screened {p.when}</div>
              </div>
              <div style={sx(`text-align:right`)}><div className="sr-mono" style={sx(`font-size:15px;font-weight:800;color:var(--primary)`)}>{p.score}</div><div style={sx(`font-size:10px;color:var(--subtle)`)}>/10</div></div>
              <span style={sx(`${p.verdictSt}`)}>{p.verdict}</span>
            </div>
          
</React.Fragment>
))}

        </div>
      </div>
    </div>

    <div style={sx(`display:flex;flex-direction:column;gap:16px`)}>
      {/* upcoming interviews */}
      <div style={sx(`background:var(--surface);border:1px solid var(--border);border-radius:14px;box-shadow:var(--shadow)`)}>
        <div style={sx(`padding:16px 20px;border-bottom:1px solid var(--border);display:flex;align-items:center;justify-content:space-between`)}>
          <div style={sx(`font-size:14px;font-weight:700;color:var(--text)`)}>Upcoming AI Interviews</div>
          <button onClick={onGoCalendar} style={sx(`font-size:12px;font-weight:700;color:var(--primary);background:none;border:none;cursor:pointer`)}>Calendar</button>
        </div>
        <div style={sx(`padding:6px 0`)}>
          {(upcoming||[]).map((u, $index) => (
<React.Fragment key={$index}>

            <div style={sx(`display:flex;align-items:center;gap:12px;padding:10px 20px`)}>
              <div style={sx(`text-align:center;width:42px;flex-shrink:0`)}><div className="sr-mono" style={sx(`font-size:13px;font-weight:800;color:var(--text)`)}>{u.time}</div><div style={sx(`font-size:9.5px;color:var(--subtle);font-weight:700`)}>{u.ampm}</div></div>
              <div style={sx(`width:3px;height:30px;border-radius:2px;background:${u.bar}`)}></div>
              <div style={sx(`flex:1;min-width:0`)}><div style={sx(`font-size:12.5px;font-weight:700;color:var(--text)`)}>{u.name}</div><div style={sx(`font-size:11px;color:var(--muted)`)}>{u.role}</div></div>
            </div>
          
</React.Fragment>
))}

        </div>
      </div>
      {/* activity timeline */}
      <div style={sx(`background:var(--surface);border:1px solid var(--border);border-radius:14px;box-shadow:var(--shadow)`)}>
        <div style={sx(`padding:16px 20px;border-bottom:1px solid var(--border);font-size:14px;font-weight:700;color:var(--text)`)}>Recent Activity</div>
        <div style={sx(`padding:16px 20px`)}>
          {(activity||[]).map((a, $index) => (
<React.Fragment key={$index}>

            <div style={sx(`display:flex;gap:11px`)}>
              <div style={sx(`display:flex;flex-direction:column;align-items:center`)}>
                <div style={sx(`width:9px;height:9px;border-radius:50%;background:${a.dot};margin-top:4px;flex-shrink:0`)}></div>
                <div style={sx(`width:1.5px;flex:1;background:var(--border);margin:3px 0;min-height:14px`)}></div>
              </div>
              <div style={sx(`padding-bottom:14px`)}><div style={sx(`font-size:12.5px;color:var(--text-2);line-height:1.45`)}>{a.text}</div><div style={sx(`font-size:10.5px;color:var(--subtle);margin-top:2px`)}>{a.time}</div></div>
            </div>
          
</React.Fragment>
))}

        </div>
      </div>
    </div>
  </div>
</div>
  );
}
