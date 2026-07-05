import React, { useState } from 'react';
import { sx } from '../lib/style.js';
import { getJobs } from '../data/mockData.js';

// props: { onOpenWizard, onGoCandidates } — TODO: replace getJobs() with
// GET /api/jobs and GET /api/jobs/:id.
export default function Jobs({ onOpenWizard, onGoCandidates }) {
  const [view, setView] = useState('list'); // 'list' | 'detail'
  const [selectedJob, setSelectedJob] = useState(1);

  const JOBS = getJobs();
  const jobStatusSt = (s) => (s === 'Active'
    ? 'font-size:10.5px;font-weight:800;padding:3px 10px;border-radius:20px;color:var(--st-shortlist);background:var(--st-shortlist-bg)'
    : 'font-size:10.5px;font-weight:800;padding:3px 10px;border-radius:20px;color:var(--muted);background:var(--surface-3)');

  const openJob = (id) => { setSelectedJob(id); setView('detail'); };
  const backJobs = () => setView('list');
  const openWizard = onOpenWizard;

  const jobsList = JOBS.map((j) => ({ ...j, statusSt: jobStatusSt(j.status), progress: j.applicants ? Math.round((j.screened / j.applicants) * 100) : 0, open: () => openJob(j.id) }));
  const jd = JOBS.find((j) => j.id === selectedJob) || JOBS[0];
  const jobDetail = { ...jd, statusSt: jobStatusSt(jd.status), progress: jd.applicants ? Math.round((jd.screened / jd.applicants) * 100) : 0, questions: jd.questions.map((q, i) => ({ ...q, n: i + 1 })) };

  if (view === 'detail') {
    return (
<div className="sr-page">
  <button onClick={backJobs} style={sx(`display:inline-flex;align-items:center;gap:6px;color:var(--primary);font-size:13px;font-weight:700;background:none;border:none;cursor:pointer;margin-bottom:16px`)}><svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M9 2L4 7l5 5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>Back to Openings</button>
  <div style={sx(`display:flex;align-items:flex-start;justify-content:space-between;margin-bottom:20px;gap:16px`)}>
    <div><div style={sx(`display:flex;align-items:center;gap:11px`)}><h1 style={sx(`font-size:23px;font-weight:800;letter-spacing:-.03em;color:var(--text)`)}>{jobDetail.title}</h1><span style={sx(`${jobDetail.statusSt}`)}>{jobDetail.status}</span></div><p style={sx(`font-size:13px;color:var(--muted);margin-top:3px`)}>{jobDetail.dept} · {jobDetail.loc} · posted {jobDetail.posted}</p></div>
    <div style={sx(`display:flex;gap:9px`)}>
      <button style={sx(`height:38px;padding:0 15px;border-radius:10px;border:1px solid var(--border);background:var(--surface);color:var(--text-2);font-size:13px;font-weight:600;cursor:pointer`)} data-hz="22">Edit</button>
      <button onClick={openWizard} style={sx(`height:38px;padding:0 15px;border-radius:10px;border:none;background:var(--primary);color:var(--on-primary);font-size:13px;font-weight:700;cursor:pointer`)}>+ New Position</button>
    </div>
  </div>

  <div style={sx(`display:grid;grid-template-columns:repeat(4,1fr);gap:15px;margin-bottom:16px`)}>
    <div style={sx(`background:var(--surface);border:1px solid var(--border);border-radius:13px;box-shadow:var(--shadow);padding:16px`)}><div className="sr-mono" style={sx(`font-size:24px;font-weight:800;color:var(--primary)`)}>{jobDetail.applicants}</div><div style={sx(`font-size:11.5px;color:var(--muted);font-weight:600;margin-top:3px`)}>Applicants</div></div>
    <div style={sx(`background:var(--surface);border:1px solid var(--border);border-radius:13px;box-shadow:var(--shadow);padding:16px`)}><div className="sr-mono" style={sx(`font-size:24px;font-weight:800;color:var(--st-interview)`)}>{jobDetail.screened}</div><div style={sx(`font-size:11.5px;color:var(--muted);font-weight:600;margin-top:3px`)}>Screened</div></div>
    <div style={sx(`background:var(--surface);border:1px solid var(--border);border-radius:13px;box-shadow:var(--shadow);padding:16px`)}><div className="sr-mono" style={sx(`font-size:24px;font-weight:800;color:var(--st-shortlist)`)}>{jobDetail.shortlisted}</div><div style={sx(`font-size:11.5px;color:var(--muted);font-weight:600;margin-top:3px`)}>Shortlisted</div></div>
    <div style={sx(`background:var(--surface);border:1px solid var(--border);border-radius:13px;box-shadow:var(--shadow);padding:16px`)}><div className="sr-mono" style={sx(`font-size:24px;font-weight:800;color:var(--text)`)}>{jobDetail.progress}%</div><div style={sx(`font-size:11.5px;color:var(--muted);font-weight:600;margin-top:3px`)}>Screened rate</div></div>
  </div>

  <div style={sx(`display:grid;grid-template-columns:1fr 320px;gap:18px;align-items:start`)}>
    <div style={sx(`display:flex;flex-direction:column;gap:16px`)}>
      <div style={sx(`background:var(--surface);border:1px solid var(--border);border-radius:14px;box-shadow:var(--shadow);padding:20px`)}>
        <div style={sx(`font-size:13.5px;font-weight:700;color:var(--text);margin-bottom:11px`)}>Job Description</div>
        <p style={sx(`font-size:13.5px;color:var(--text-2);line-height:1.7`)}>{jobDetail.desc}</p>
        <div style={sx(`margin-top:16px;font-size:11px;font-weight:800;color:var(--muted);letter-spacing:.05em;text-transform:uppercase;margin-bottom:10px`)}>Required Competencies</div>
        <div style={sx(`display:flex;gap:7px;flex-wrap:wrap`)}>{(jobDetail.comps||[]).map((c, $index) => (
<React.Fragment key={$index}>
<span style={sx(`font-size:12px;font-weight:700;color:var(--primary);background:var(--primary-soft);padding:5px 12px;border-radius:8px`)}>{c}</span>
</React.Fragment>
))}
</div>
      </div>
      <div style={sx(`background:var(--surface);border:1px solid var(--border);border-radius:14px;box-shadow:var(--shadow);padding:20px`)}>
        <div style={sx(`font-size:13.5px;font-weight:700;color:var(--text);margin-bottom:16px`)}>AI Interview Question Set</div>
        {(jobDetail.questions||[]).map((q, $index) => (
<React.Fragment key={$index}>

          <div style={sx(`display:flex;gap:12px;padding:12px 0;border-bottom:1px solid var(--border)`)}>
            <span style={sx(`width:24px;height:24px;border-radius:50%;background:var(--primary-soft);color:var(--primary);font-size:11px;font-weight:800;display:flex;align-items:center;justify-content:center;flex-shrink:0`)}>{q.n}</span>
            <div><div style={sx(`font-size:10.5px;font-weight:800;color:var(--primary);text-transform:uppercase;letter-spacing:.04em;margin-bottom:3px`)}>{q.topic}</div><div style={sx(`font-size:13px;color:var(--text-2);line-height:1.55`)}>{q.q}</div></div>
          </div>
        
</React.Fragment>
))}

      </div>
    </div>
    <div style={sx(`display:flex;flex-direction:column;gap:16px`)}>
      <div style={sx(`background:var(--surface);border:1px solid var(--border);border-radius:14px;box-shadow:var(--shadow);padding:18px`)}>
        <div style={sx(`font-size:11px;font-weight:800;color:var(--muted);letter-spacing:.06em;text-transform:uppercase;margin-bottom:13px`)}>Details</div>
        <div style={sx(`display:flex;justify-content:space-between;padding:8px 0;border-bottom:1px solid var(--border)`)}><span style={sx(`font-size:12px;color:var(--muted);font-weight:600`)}>Experience</span><span style={sx(`font-size:12px;color:var(--text);font-weight:700`)}>{jobDetail.exp}</span></div>
        <div style={sx(`display:flex;justify-content:space-between;padding:8px 0;border-bottom:1px solid var(--border)`)}><span style={sx(`font-size:12px;color:var(--muted);font-weight:600`)}>Notice</span><span style={sx(`font-size:12px;color:var(--text);font-weight:700`)}>{jobDetail.notice}</span></div>
        <div style={sx(`display:flex;justify-content:space-between;padding:8px 0;border-bottom:1px solid var(--border)`)}><span style={sx(`font-size:12px;color:var(--muted);font-weight:600`)}>Type</span><span style={sx(`font-size:12px;color:var(--text);font-weight:700`)}>{jobDetail.type}</span></div>
        <div style={sx(`display:flex;justify-content:space-between;padding:8px 0`)}><span style={sx(`font-size:12px;color:var(--muted);font-weight:600`)}>Interviewer</span><span style={sx(`font-size:12px;color:var(--text);font-weight:700`)}>{jobDetail.interviewer}</span></div>
      </div>
      <div style={sx(`background:var(--surface);border:1px solid var(--border);border-radius:14px;box-shadow:var(--shadow);padding:18px`)}>
        <div style={sx(`font-size:11px;font-weight:800;color:var(--muted);letter-spacing:.06em;text-transform:uppercase;margin-bottom:11px`)}>Screening Progress</div>
        <div style={sx(`height:9px;border-radius:5px;background:var(--surface-3);overflow:hidden;margin-bottom:8px`)}><div style={sx(`height:100%;border-radius:5px;width:${jobDetail.progress}%;background:linear-gradient(90deg,var(--primary),var(--accent))`)}></div></div>
        <div style={sx(`font-size:11.5px;color:var(--muted)`)}>{jobDetail.screened} of {jobDetail.applicants} applicants screened by AI</div>
        <button onClick={onGoCandidates} style={sx(`width:100%;margin-top:14px;height:38px;border-radius:10px;border:1px solid var(--border);background:var(--surface-2);color:var(--text-2);font-size:12.5px;font-weight:700;cursor:pointer`)} data-hz="23">View applicants →</button>
      </div>
      <div style={sx(`background:linear-gradient(135deg,var(--primary-soft),var(--surface-2));border:1px solid var(--border);border-radius:14px;padding:18px`)}>
        <div style={sx(`font-size:12.5px;font-weight:800;color:var(--primary);margin-bottom:5px`)}>Public apply URL</div>
        <div className="sr-mono" style={sx(`font-size:11px;color:var(--muted);word-break:break-all`)}>apply.simform.com/{jobDetail.skill}-{jobDetail.id}</div>
      </div>
    </div>
  </div>
</div>
    );
  }

  return (
<div className="sr-page">
  <div style={sx(`display:flex;align-items:flex-start;justify-content:space-between;margin-bottom:20px`)}>
    <div><h1 style={sx(`font-size:23px;font-weight:800;letter-spacing:-.03em;color:var(--text)`)}>Job Openings</h1><p style={sx(`font-size:13.5px;color:var(--muted);margin-top:3px`)}>7 positions · 292 total applications</p></div>
    <button onClick={openWizard} style={sx(`height:40px;padding:0 18px;border-radius:10px;border:none;background:var(--primary);color:var(--on-primary);font-size:13px;font-weight:700;cursor:pointer;display:flex;align-items:center;gap:7px;box-shadow:var(--shadow)`)} data-hz="20"><svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M7 2v10M2 7h10" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>Create Job</button>
  </div>
  <div style={sx(`display:grid;grid-template-columns:repeat(3,1fr);gap:16px`)}>
    {(jobsList||[]).map((j, $index) => (
<React.Fragment key={$index}>

      <div onClick={j.open} style={sx(`background:var(--surface);border:1px solid var(--border);border-radius:14px;box-shadow:var(--shadow);padding:20px;cursor:pointer;transition:all .15s`)} data-hz="21">
        <div style={sx(`display:flex;align-items:flex-start;justify-content:space-between;margin-bottom:12px`)}>
          <div><div style={sx(`font-size:15px;font-weight:800;color:var(--text)`)}>{j.title}</div><div style={sx(`font-size:12px;color:var(--muted);margin-top:2px`)}>{j.dept} · {j.loc}</div></div>
          <span style={sx(`${j.statusSt}`)}>{j.status}</span>
        </div>
        <p style={sx(`font-size:12.5px;color:var(--muted);line-height:1.6;margin-bottom:14px;min-height:60px`)}>{j.desc}</p>
        <div style={sx(`display:flex;gap:6px;flex-wrap:wrap;margin-bottom:16px`)}>
          <span style={sx(`font-size:11px;font-weight:700;color:var(--primary);background:var(--primary-soft);padding:3px 9px;border-radius:7px`)}>{j.exp}</span>
          <span style={sx(`font-size:11px;font-weight:700;color:var(--muted);background:var(--surface-3);padding:3px 9px;border-radius:7px`)}>{j.type}</span>
          <span style={sx(`font-size:11px;font-weight:700;color:var(--muted);background:var(--surface-3);padding:3px 9px;border-radius:7px`)}>{j.skill}</span>
        </div>
        <div style={sx(`display:flex;align-items:center;justify-content:space-between;padding-top:14px;border-top:1px solid var(--border)`)}>
          <div><div className="sr-mono" style={sx(`font-size:20px;font-weight:800;color:var(--primary);line-height:1`)}>{j.applicants}</div><div style={sx(`font-size:10px;color:var(--subtle);font-weight:600`)}>applicants</div></div>
          <div><div className="sr-mono" style={sx(`font-size:20px;font-weight:800;color:var(--text);line-height:1`)}>{j.screened}</div><div style={sx(`font-size:10px;color:var(--subtle);font-weight:600`)}>screened</div></div>
          <div><div className="sr-mono" style={sx(`font-size:20px;font-weight:800;color:var(--st-shortlist);line-height:1`)}>{j.shortlisted}</div><div style={sx(`font-size:10px;color:var(--subtle);font-weight:600`)}>shortlisted</div></div>
        </div>
      </div>
    
</React.Fragment>
))}

  </div>
</div>
  );
}
