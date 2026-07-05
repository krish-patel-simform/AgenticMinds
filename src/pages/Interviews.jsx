import React, { useEffect, useState } from 'react';
import { sx } from '../lib/style.js';
import { getScheduledInterviews, getCompletedInterviews, getLiveTranscript } from '../data/mockData.js';
import { scoreColor } from '../lib/helpers.js';

const OUTCOME_STYLE = {
  Completed: 'font-size:10.5px;font-weight:800;padding:3px 10px;border-radius:20px;color:var(--st-shortlist);background:var(--st-shortlist-bg)',
  Partial: 'font-size:10.5px;font-weight:800;padding:3px 10px;border-radius:20px;color:var(--st-hold);background:var(--st-hold-bg)',
  'No Answer': 'font-size:10.5px;font-weight:800;padding:3px 10px;border-radius:20px;color:var(--st-rejected);background:var(--st-rejected-bg)',
};

const WAVE_BARS = Array.from({ length: 28 }, (_, i) => ({ key: i, h: 18 + ((i * 37) % 42) + 'px', delay: (i % 7) * 0.09 + 's' }));

// props: { onOpenReport } — TODO: replace the live-call block with a real
// websocket/subscription feed (call status, transcript, question progress).
export default function Interviews({ onOpenReport }) {
  const [tab, setTab] = useState('live');
  const [callSeconds, setCallSeconds] = useState(254);

  useEffect(() => {
    if (tab !== 'live') return;
    const t = setInterval(() => setCallSeconds((s) => s + 1), 1000);
    return () => clearInterval(t);
  }, [tab]);

  const tabStyle = (t) => `padding:9px 17px;border-radius:9px;font-size:13px;font-weight:700;cursor:pointer;border:none;background:${tab === t ? 'var(--primary)' : 'transparent'};color:${tab === t ? 'var(--on-primary)' : 'var(--muted)'}`;
  const iTabLive = tabStyle('live');
  const iTabSched = tabStyle('scheduled');
  const iTabDone = tabStyle('completed');
  const isTabLive = tab === 'live';
  const isTabSched = tab === 'scheduled';
  const isTabDone = tab === 'completed';
  const setTabLive = () => setTab('live');
  const setTabSched = () => setTab('scheduled');
  const setTabDone = () => setTab('completed');

  const mm = Math.floor(callSeconds / 60);
  const ss = callSeconds % 60;
  const callDur = `${String(mm).padStart(2, '0')}:${String(ss).padStart(2, '0')}`;
  const waveBars = WAVE_BARS;
  const scheduledInterviews = getScheduledInterviews();
  const completedInterviews = getCompletedInterviews().map((c) => ({
    ...c,
    outcomeSt: OUTCOME_STYLE[c.outcome] || OUTCOME_STYLE.Completed,
    scoreTxt: c.score != null ? c.score.toFixed(1) : '—',
    scoreColor: c.score != null ? `var(${scoreColor(c.score)})` : 'var(--subtle)',
    open: () => onOpenReport(c.rid),
  }));
  const liveTranscript = getLiveTranscript();

  return (
<div className="sr-page">
  <div style={sx(`display:flex;align-items:flex-start;justify-content:space-between;margin-bottom:18px`)}>
    <div><h1 style={sx(`font-size:23px;font-weight:800;letter-spacing:-.03em;color:var(--text)`)}>AI Interviews</h1><p style={sx(`font-size:13.5px;color:var(--muted);margin-top:3px`)}>1 live · 6 scheduled today · 184 completed</p></div>
    <div style={sx(`display:flex;gap:4px;background:var(--surface-2);border:1px solid var(--border);border-radius:11px;padding:4px`)}>
      <button onClick={setTabLive} style={sx(`${iTabLive}`)}>Live</button>
      <button onClick={setTabSched} style={sx(`${iTabSched}`)}>Scheduled</button>
      <button onClick={setTabDone} style={sx(`${iTabDone}`)}>Completed</button>
    </div>
  </div>

  {/* LIVE */}
  {Boolean(isTabLive) && (
<React.Fragment>

  <div style={sx(`display:grid;grid-template-columns:1fr 340px;gap:18px;align-items:start`)}>
    <div style={sx(`background:var(--surface);border:1px solid var(--border);border-radius:16px;box-shadow:var(--shadow);overflow:hidden`)}>
      <div style={sx(`padding:20px;background:linear-gradient(135deg,var(--primary-soft),var(--surface));border-bottom:1px solid var(--border);display:flex;align-items:center;gap:16px`)}>
        <div style={sx(`width:56px;height:56px;border-radius:16px;background:linear-gradient(135deg,var(--primary),var(--primary-2));color:#fff;display:flex;align-items:center;justify-content:center;font-size:20px;font-weight:800;flex-shrink:0`)}>SI</div>
        <div style={sx(`flex:1`)}>
          <div style={sx(`display:flex;align-items:center;gap:9px`)}><span style={sx(`font-size:16px;font-weight:800;color:var(--text)`)}>Sneha Iyer</span><span style={sx(`display:flex;align-items:center;gap:5px;font-size:10.5px;font-weight:800;color:#fff;background:var(--st-rejected);padding:3px 9px;border-radius:20px`)}><span style={sx(`width:6px;height:6px;border-radius:50%;background:#fff;animation:sr-pulse 1.4s infinite`)}></span>LIVE</span></div>
          <div style={sx(`font-size:12.5px;color:var(--muted);margin-top:2px`)}>Data Scientist · AI Agent: Nova</div>
        </div>
        <div style={sx(`text-align:right`)}>
          <div className="sr-mono" style={sx(`font-size:22px;font-weight:800;color:var(--text)`)}>{callDur}</div>
          <div style={sx(`font-size:10.5px;color:var(--muted);font-weight:600`)}>call duration</div>
        </div>
      </div>
      <div style={sx(`padding:20px;display:flex;gap:22px;border-bottom:1px solid var(--border)`)}>
        <div style={sx(`display:flex;align-items:center;gap:7px`)}><span style={sx(`width:8px;height:8px;border-radius:50%;background:var(--st-shortlist)`)}></span><span style={sx(`font-size:12px;font-weight:700;color:var(--text-2)`)}>Candidate Connected</span></div>
        <div style={sx(`display:flex;align-items:center;gap:7px`)}><span style={sx(`width:8px;height:8px;border-radius:50%;background:var(--primary);animation:sr-pulse 1.2s infinite`)}></span><span style={sx(`font-size:12px;font-weight:700;color:var(--text-2)`)}>AI Agent Speaking</span></div>
        <div style={sx(`display:flex;align-items:center;gap:7px`)}><span style={sx(`width:8px;height:8px;border-radius:50%;background:var(--st-interview)`)}></span><span style={sx(`font-size:12px;font-weight:700;color:var(--text-2)`)}>Clean Audio</span></div>
      </div>
      {/* waveform */}
      <div style={sx(`padding:22px 20px;border-bottom:1px solid var(--border)`)}>
        <div style={sx(`display:flex;align-items:center;gap:3px;height:60px;justify-content:center`)}>
          {(waveBars||[]).map((b, $index) => (
<React.Fragment key={$index}>

            <div style={sx(`width:5px;border-radius:3px;height:${b.h};background:linear-gradient(180deg,var(--primary),var(--accent));animation:sr-wave 1s ease-in-out infinite;animation-delay:${b.delay}`)}></div>
          
</React.Fragment>
))}

        </div>
      </div>
      {/* question progress */}
      <div style={sx(`padding:18px 20px;border-bottom:1px solid var(--border)`)}>
        <div style={sx(`display:flex;align-items:center;justify-content:space-between;margin-bottom:9px`)}><span style={sx(`font-size:11px;font-weight:800;color:var(--muted);letter-spacing:.05em;text-transform:uppercase`)}>Question Progress</span><span className="sr-mono" style={sx(`font-size:12px;font-weight:700;color:var(--primary)`)}>Q3 of 5 · 58%</span></div>
        <div style={sx(`display:flex;gap:5px`)}>
          <div style={sx(`flex:1;height:7px;border-radius:4px;background:var(--st-shortlist)`)}></div>
          <div style={sx(`flex:1;height:7px;border-radius:4px;background:var(--st-shortlist)`)}></div>
          <div style={sx(`flex:1;height:7px;border-radius:4px;background:var(--primary);position:relative;overflow:hidden`)}><div style={sx(`position:absolute;inset:0;background:linear-gradient(90deg,transparent,rgba(255,255,255,.5),transparent);animation:sr-shimmer 1.4s infinite`)}></div></div>
          <div style={sx(`flex:1;height:7px;border-radius:4px;background:var(--surface-3)`)}></div>
          <div style={sx(`flex:1;height:7px;border-radius:4px;background:var(--surface-3)`)}></div>
        </div>
      </div>
      {/* live transcript */}
      <div style={sx(`padding:18px 20px`)}>
        <div style={sx(`font-size:11px;font-weight:800;color:var(--muted);letter-spacing:.05em;text-transform:uppercase;margin-bottom:13px`)}>Live Transcript</div>
        <div style={sx(`display:flex;flex-direction:column;gap:12px;max-height:230px;overflow-y:auto`)}>
          {(liveTranscript||[]).map((m, $index) => (
<React.Fragment key={$index}>

            <div style={sx(`display:flex;gap:10px`)}>
              <span className="sr-mono" style={sx(`font-size:10.5px;color:var(--subtle);width:38px;flex-shrink:0;padding-top:2px`)}>{m.t}</span>
              <div style={sx(`flex:1;padding:10px 13px;border-radius:11px;background:var(--surface-2);border:1px solid var(--border)`)}>
                <div style={sx(`font-size:10.5px;font-weight:800;color:var(--primary);margin-bottom:3px`)}>Nova (AI)</div>
                <div style={sx(`font-size:12.5px;color:var(--text-2);line-height:1.5`)}>{m.text}</div>
              </div>
            </div>
          
</React.Fragment>
))}

        </div>
      </div>
    </div>
    {/* config sidebar */}
    <div style={sx(`display:flex;flex-direction:column;gap:16px`)}>
      <div style={sx(`background:var(--surface);border:1px solid var(--border);border-radius:14px;box-shadow:var(--shadow);padding:18px`)}>
        <div style={sx(`font-size:11px;font-weight:800;color:var(--muted);letter-spacing:.06em;text-transform:uppercase;margin-bottom:13px`)}>Interview Configuration</div>
        <div style={sx(`display:flex;justify-content:space-between;padding:8px 0;border-bottom:1px solid var(--border)`)}><span style={sx(`font-size:12px;color:var(--muted);font-weight:600`)}>Duration</span><span style={sx(`font-size:12px;color:var(--text);font-weight:700`)}>12 minutes</span></div>
        <div style={sx(`display:flex;justify-content:space-between;padding:8px 0;border-bottom:1px solid var(--border)`)}><span style={sx(`font-size:12px;color:var(--muted);font-weight:600`)}>Difficulty</span><span style={sx(`font-size:12px;color:var(--text);font-weight:700`)}>Mid-Senior</span></div>
        <div style={sx(`display:flex;justify-content:space-between;padding:8px 0;border-bottom:1px solid var(--border)`)}><span style={sx(`font-size:12px;color:var(--muted);font-weight:600`)}>Voice</span><span style={sx(`font-size:12px;color:var(--text);font-weight:700`)}>Nova</span></div>
        <div style={sx(`display:flex;justify-content:space-between;padding:8px 0;border-bottom:1px solid var(--border)`)}><span style={sx(`font-size:12px;color:var(--muted);font-weight:600`)}>Follow-up logic</span><span style={sx(`font-size:12px;color:var(--st-shortlist);font-weight:700`)}>Adaptive</span></div>
        <div style={sx(`display:flex;justify-content:space-between;padding:8px 0`)}><span style={sx(`font-size:12px;color:var(--muted);font-weight:600`)}>Retry on drop</span><span style={sx(`font-size:12px;color:var(--text);font-weight:700`)}>1 attempt</span></div>
      </div>
      <div style={sx(`background:var(--surface);border:1px solid var(--border);border-radius:14px;box-shadow:var(--shadow);padding:18px`)}>
        <div style={sx(`font-size:11px;font-weight:800;color:var(--muted);letter-spacing:.06em;text-transform:uppercase;margin-bottom:13px`)}>Question Categories</div>
        <div style={sx(`display:flex;flex-direction:column;gap:9px`)}>
          <div style={sx(`display:flex;align-items:center;justify-content:space-between`)}><span style={sx(`font-size:12.5px;color:var(--text-2);font-weight:600`)}>Technical</span><span style={sx(`font-size:11px;font-weight:800;color:var(--primary)`)}>2 of 3</span></div>
          <div style={sx(`display:flex;align-items:center;justify-content:space-between`)}><span style={sx(`font-size:12.5px;color:var(--text-2);font-weight:600`)}>Problem Solving</span><span style={sx(`font-size:11px;font-weight:800;color:var(--st-shortlist)`)}>1 of 1 ✓</span></div>
          <div style={sx(`display:flex;align-items:center;justify-content:space-between`)}><span style={sx(`font-size:12.5px;color:var(--text-2);font-weight:600`)}>Behavioral</span><span style={sx(`font-size:11px;font-weight:800;color:var(--subtle)`)}>0 of 1</span></div>
        </div>
      </div>
      <div style={sx(`background:var(--st-rejected-bg);border:1px solid var(--st-rejected);border-radius:14px;padding:16px`)}>
        <button style={sx(`width:100%;height:38px;border-radius:9px;border:none;background:var(--st-rejected);color:#fff;font-size:12.5px;font-weight:700;cursor:pointer`)}>End Call & Flag for Review</button>
      </div>
    </div>
  </div>
  
</React.Fragment>
)}


  {/* SCHEDULED */}
  {Boolean(isTabSched) && (
<React.Fragment>

  <div style={sx(`background:var(--surface);border:1px solid var(--border);border-radius:14px;box-shadow:var(--shadow);overflow:hidden`)}>
    <div style={sx(`display:grid;grid-template-columns:2fr 1.6fr 1fr 1fr;gap:12px;padding:12px 20px;background:var(--surface-2);border-bottom:1px solid var(--border);font-size:10.5px;font-weight:800;color:var(--muted);letter-spacing:.05em;text-transform:uppercase`)}>
      <span>Candidate</span><span>Position</span><span>Date</span><span>Time</span>
    </div>
    {(scheduledInterviews||[]).map((s, $index) => (
<React.Fragment key={$index}>

      <div style={sx(`display:grid;grid-template-columns:2fr 1.6fr 1fr 1fr;gap:12px;padding:14px 20px;border-bottom:1px solid var(--border);align-items:center`)} data-hz="24">
        <div style={sx(`display:flex;align-items:center;gap:11px`)}><div style={sx(`width:34px;height:34px;border-radius:50%;background:var(--primary-soft);color:var(--primary);display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:700`)}>{s.initials}</div><span style={sx(`font-size:13px;font-weight:700;color:var(--text)`)}>{s.name}</span></div>
        <span style={sx(`font-size:12.5px;color:var(--muted)`)}>{s.role}</span>
        <span style={sx(`font-size:12.5px;color:var(--text-2);font-weight:600`)}>{s.date}</span>
        <span className="sr-mono" style={sx(`font-size:12.5px;color:var(--text-2);font-weight:700`)}>{s.time} · {s.dur}</span>
      </div>
    
</React.Fragment>
))}

  </div>
  
</React.Fragment>
)}


  {/* COMPLETED */}
  {Boolean(isTabDone) && (
<React.Fragment>

  <div style={sx(`background:var(--surface);border:1px solid var(--border);border-radius:14px;box-shadow:var(--shadow);overflow:hidden`)}>
    <div style={sx(`display:grid;grid-template-columns:2fr 1.6fr 1.4fr 1fr .8fr;gap:12px;padding:12px 20px;background:var(--surface-2);border-bottom:1px solid var(--border);font-size:10.5px;font-weight:800;color:var(--muted);letter-spacing:.05em;text-transform:uppercase`)}>
      <span>Candidate</span><span>Position</span><span>When</span><span>Outcome</span><span>Score</span>
    </div>
    {(completedInterviews||[]).map((c, $index) => (
<React.Fragment key={$index}>

      <div onClick={c.open} style={sx(`display:grid;grid-template-columns:2fr 1.6fr 1.4fr 1fr .8fr;gap:12px;padding:14px 20px;border-bottom:1px solid var(--border);align-items:center;cursor:pointer`)} data-hz="25">
        <div style={sx(`display:flex;align-items:center;gap:11px`)}><div style={sx(`width:34px;height:34px;border-radius:50%;background:var(--primary-soft);color:var(--primary);display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:700`)}>{c.initials}</div><span style={sx(`font-size:13px;font-weight:700;color:var(--text)`)}>{c.name}</span></div>
        <span style={sx(`font-size:12.5px;color:var(--muted)`)}>{c.role}</span>
        <span style={sx(`font-size:12px;color:var(--text-2)`)}>{c.when} · {c.dur}</span>
        <span><span style={sx(`${c.outcomeSt}`)}>{c.outcome}</span></span>
        <span className="sr-mono" style={sx(`font-size:14px;font-weight:800;color:${c.scoreColor}`)}>{c.scoreTxt}</span>
      </div>
    
</React.Fragment>
))}

  </div>
  
</React.Fragment>
)}

</div>
  );
}
