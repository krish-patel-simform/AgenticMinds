import React, { useMemo } from 'react';
import Chart from 'react-apexcharts';
import { sx } from '../lib/style.js';
import { buildAnalyticsCharts } from '../lib/chartConfigs.js';

const anKpis = [
  { label: 'Time to Shortlist', value: '3.2 days', icon: '⚡', iconBg: 'var(--primary-soft)', iconFg: 'var(--primary)' },
  { label: 'Time to Hire', value: '15 days', icon: '📆', iconBg: 'var(--st-interview-bg)', iconFg: 'var(--st-interview)' },
  { label: 'AI Recommendation Accuracy', value: '84%', icon: '🎯', iconBg: 'var(--st-shortlist-bg)', iconFg: 'var(--st-shortlist)' },
  { label: 'Recruiter Override Rate', value: '16%', icon: '↺', iconBg: 'var(--st-hold-bg)', iconFg: 'var(--st-hold)' },
  { label: 'Interview Completion Rate', value: '89%', icon: '✅', iconBg: 'var(--st-review-bg)', iconFg: 'var(--st-review)' },
  { label: 'Avg Recruiter Review Time', value: '4.1 min', icon: '⏱️', iconBg: 'var(--st-applied-bg)', iconFg: 'var(--st-applied)' },
];

// props: { themeKey, toast } — themeKey re-triggers chart color recompute on theme/palette change
export default function Analytics({ themeKey, toast }) {
  const charts = useMemo(() => buildAnalyticsCharts(), [themeKey]);
  const exportPdf = () => toast('📄', 'Exporting PDF', 'Analytics report is being generated.');
  const exportExcel = () => toast('📊', 'Exporting Excel', 'Analytics data export started.');

  return (
    <div className="sr-page">
      <div style={sx(`display:flex;align-items:flex-start;justify-content:space-between;margin-bottom:18px`)}>
        <div><h1 style={sx(`font-size:23px;font-weight:800;letter-spacing:-.03em;color:var(--text)`)}>Analytics</h1><p style={sx(`font-size:13.5px;color:var(--muted);margin-top:3px`)}>Executive hiring insights across all positions</p></div>
        <div style={sx(`display:flex;gap:9px`)}>
          <button onClick={exportExcel} style={sx(`height:38px;padding:0 15px;border-radius:10px;border:1px solid var(--border);background:var(--surface);color:var(--text-2);font-size:13px;font-weight:600;cursor:pointer`)} data-hz="29">Export Excel</button>
          <button onClick={exportPdf} style={sx(`height:38px;padding:0 15px;border-radius:10px;border:none;background:var(--primary);color:var(--on-primary);font-size:13px;font-weight:700;cursor:pointer`)}>Export PDF</button>
        </div>
      </div>
      <div style={sx(`display:grid;grid-template-columns:repeat(6,1fr);gap:14px;margin-bottom:16px`)}>
        {anKpis.map((k, i) => (
          <div key={i} style={sx(`background:var(--surface);border:1px solid var(--border);border-radius:13px;box-shadow:var(--shadow);padding:15px`)}>
            <span style={sx(`width:28px;height:28px;border-radius:8px;background:${k.iconBg};color:${k.iconFg};display:flex;align-items:center;justify-content:center;font-size:13px;margin-bottom:10px`)}>{k.icon}</span>
            <div className="sr-mono" style={sx(`font-size:19px;font-weight:800;color:var(--text)`)}>{k.value}</div>
            <div style={sx(`font-size:10.5px;color:var(--muted);font-weight:600;margin-top:3px;line-height:1.3`)}>{k.label}</div>
          </div>
        ))}
      </div>
      <div style={sx(`display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-bottom:16px`)}>
        <div style={sx(`background:var(--surface);border:1px solid var(--border);border-radius:14px;box-shadow:var(--shadow)`)}>
          <div style={sx(`padding:15px 18px;border-bottom:1px solid var(--border);font-size:13.5px;font-weight:700;color:var(--text)`)}>Time-to-Shortlist / Time-to-Hire Trend</div>
          <div style={sx(`padding:8px`)}><Chart key={themeKey + 'tth'} type={charts.tth.type} height={charts.tth.height} series={charts.tth.series} options={charts.tth.options} /></div>
        </div>
        <div style={sx(`background:var(--surface);border:1px solid var(--border);border-radius:14px;box-shadow:var(--shadow)`)}>
          <div style={sx(`padding:15px 18px;border-bottom:1px solid var(--border);font-size:13.5px;font-weight:700;color:var(--text)`)}>Recruiter Workload</div>
          <div style={sx(`padding:8px`)}><Chart key={themeKey + 'wl'} type={charts.workload.type} height={charts.workload.height} series={charts.workload.series} options={charts.workload.options} /></div>
        </div>
      </div>
      <div style={sx(`display:grid;grid-template-columns:1fr 1fr 1fr;gap:16px;margin-bottom:16px`)}>
        <div style={sx(`background:var(--surface);border:1px solid var(--border);border-radius:14px;box-shadow:var(--shadow)`)}>
          <div style={sx(`padding:15px 18px;border-bottom:1px solid var(--border);font-size:13px;font-weight:700;color:var(--text)`)}>AI Recommendation Accuracy</div>
          <div style={sx(`padding:8px`)}><Chart key={themeKey + 'acc'} type={charts.accuracy.type} height={charts.accuracy.height} series={charts.accuracy.series} options={charts.accuracy.options} /></div>
        </div>
        <div style={sx(`background:var(--surface);border:1px solid var(--border);border-radius:14px;box-shadow:var(--shadow)`)}>
          <div style={sx(`padding:15px 18px;border-bottom:1px solid var(--border);font-size:13px;font-weight:700;color:var(--text)`)}>Candidate Drop-off</div>
          <div style={sx(`padding:8px`)}><Chart key={themeKey + 'drop'} type={charts.dropoff.type} height={charts.dropoff.height} series={charts.dropoff.series} options={charts.dropoff.options} /></div>
        </div>
        <div style={sx(`background:var(--surface);border:1px solid var(--border);border-radius:14px;box-shadow:var(--shadow)`)}>
          <div style={sx(`padding:15px 18px;border-bottom:1px solid var(--border);font-size:13px;font-weight:700;color:var(--text)`)}>Most Common Skills</div>
          <div style={sx(`padding:8px`)}><Chart key={themeKey + 'sk'} type={charts.skills.type} height={charts.skills.height} series={charts.skills.series} options={charts.skills.options} /></div>
        </div>
      </div>
      <div style={sx(`background:var(--surface);border:1px solid var(--border);border-radius:14px;box-shadow:var(--shadow)`)}>
        <div style={sx(`padding:15px 18px;border-bottom:1px solid var(--border);font-size:13.5px;font-weight:700;color:var(--text)`)}>Candidate Quality Trend (Avg AI Score)</div>
        <div style={sx(`padding:8px`)}><Chart key={themeKey + 'q'} type={charts.quality.type} height={charts.quality.height} series={charts.quality.series} options={charts.quality.options} /></div>
      </div>
    </div>
  );
}
