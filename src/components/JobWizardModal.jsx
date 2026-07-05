import React, { useState } from 'react';
import { sx } from '../lib/style.js';

const STEP_LABELS = ['Basic Details', 'JD Upload', 'Review Skills', 'Configure', 'Publish'];

// props: { onClose, onPublish } — TODO: wire fields to real form state and
// POST /api/jobs on publish (basic details -> JD upload -> AI skill
// extraction -> interview config -> publish).
export default function JobWizardModal({ onClose, onPublish }) {
  const [wizardStep, setWizardStep] = useState(1);

  const stop = (e) => e.stopPropagation();
  const closeWizard = onClose;
  const prevStep = () => setWizardStep((n) => Math.max(1, n - 1));
  const nextStep = () => setWizardStep((n) => Math.min(5, n + 1));
  const publishJob = () => onPublish();

  const w1 = wizardStep === 1, w2 = wizardStep === 2, w3 = wizardStep === 3, w4 = wizardStep === 4, w5 = wizardStep === 5;
  const notLastStep = wizardStep < 5;

  const wizardSteps = STEP_LABELS.map((label, i) => {
    const n = i + 1, cur = wizardStep;
    const done = n < cur, active = n === cur;
    return {
      label, n,
      circleSt: `width:28px;height:28px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:800;flex-shrink:0;${active ? 'background:var(--primary);color:var(--on-primary)' : done ? 'background:var(--st-shortlist);color:#fff' : 'background:var(--surface-3);color:var(--subtle)'}`,
      labelSt: `font-size:12px;font-weight:${active ? '800' : '600'};color:${active ? 'var(--text)' : 'var(--muted)'};white-space:nowrap`,
      lineSt: `flex:1;height:2px;background:${done ? 'var(--st-shortlist)' : 'var(--border)'};margin:0 4px`,
      showLine: n < 5,
      mark: done ? '✓' : String(n),
    };
  });

  return (
<div style={sx(`position:fixed;inset:0;z-index:250;background:rgba(10,8,20,.5);backdrop-filter:blur(3px);display:flex;align-items:center;justify-content:center;padding:24px`)} onClick={closeWizard}>
  <div onClick={stop} style={sx(`background:var(--surface);border:1px solid var(--border);border-radius:18px;width:680px;max-width:100%;max-height:90vh;overflow-y:auto;box-shadow:var(--shadow-lg);animation:sr-fade .25s ease both`)}>
    <div style={sx(`padding:22px 26px 0;display:flex;align-items:center;justify-content:space-between`)}>
      <div><div style={sx(`font-size:17px;font-weight:800;color:var(--text);white-space:nowrap`)}>Create Job Position</div><div style={sx(`font-size:12px;color:var(--muted);margin-top:2px`)}>Step {wizardStep} of 5</div></div>
      <button onClick={closeWizard} style={sx(`width:32px;height:32px;border-radius:9px;border:none;background:var(--surface-3);color:var(--muted);font-size:20px;cursor:pointer;display:flex;align-items:center;justify-content:center`)}>×</button>
    </div>
    {/* stepper */}
    <div style={sx(`display:flex;align-items:center;padding:20px 26px 4px`)}>
      {(wizardSteps||[]).map((s, $index) => (
<React.Fragment key={$index}>

        <div style={sx(`display:flex;align-items:center;gap:7px`)}><div style={sx(`${s.circleSt}`)}>{s.mark}</div><span style={sx(`${s.labelSt}`)}>{s.label}</span></div>
        {Boolean(s.showLine) && (
<React.Fragment>
<div style={sx(`${s.lineSt}`)}></div>
</React.Fragment>
)}

      
</React.Fragment>
))}

    </div>
    <div style={sx(`padding:18px 26px 6px`)}>
      {/* STEP 1 */}
      {Boolean(w1) && (
<React.Fragment>

      <div style={sx(`display:flex;flex-direction:column;gap:15px`)}>
        <div><label style={sx(`display:block;font-size:12px;font-weight:700;color:var(--text-2);margin-bottom:6px`)}>Job Title</label><input defaultValue="Senior Backend Engineer" style={sx(`width:100%;height:44px;border:1px solid var(--border);border-radius:10px;padding:0 14px;font-size:14px;font-family:inherit;background:var(--surface-2);color:var(--text);outline:none`)} data-hf="3" /></div>
        <div style={sx(`display:grid;grid-template-columns:1fr 1fr;gap:14px`)}>
          <div><label style={sx(`display:block;font-size:12px;font-weight:700;color:var(--text-2);margin-bottom:6px`)}>Department</label><input defaultValue="Engineering" style={sx(`width:100%;height:44px;border:1px solid var(--border);border-radius:10px;padding:0 14px;font-size:14px;font-family:inherit;background:var(--surface-2);color:var(--text);outline:none`)} /></div>
          <div><label style={sx(`display:block;font-size:12px;font-weight:700;color:var(--text-2);margin-bottom:6px`)}>Location</label><input defaultValue="Bengaluru · Hybrid" style={sx(`width:100%;height:44px;border:1px solid var(--border);border-radius:10px;padding:0 14px;font-size:14px;font-family:inherit;background:var(--surface-2);color:var(--text);outline:none`)} /></div>
        </div>
        <div style={sx(`display:grid;grid-template-columns:1fr 1fr;gap:14px`)}>
          <div><label style={sx(`display:block;font-size:12px;font-weight:700;color:var(--text-2);margin-bottom:6px`)}>Experience</label><input defaultValue="4–8 years" style={sx(`width:100%;height:44px;border:1px solid var(--border);border-radius:10px;padding:0 14px;font-size:14px;font-family:inherit;background:var(--surface-2);color:var(--text);outline:none`)} /></div>
          <div><label style={sx(`display:block;font-size:12px;font-weight:700;color:var(--text-2);margin-bottom:6px`)}>Max Notice</label><input defaultValue="60 days" style={sx(`width:100%;height:44px;border:1px solid var(--border);border-radius:10px;padding:0 14px;font-size:14px;font-family:inherit;background:var(--surface-2);color:var(--text);outline:none`)} /></div>
        </div>
      </div>
      
</React.Fragment>
)}

      {/* STEP 2 */}
      {Boolean(w2) && (
<React.Fragment>

      <div>
        <label style={sx(`display:block;font-size:12px;font-weight:700;color:var(--text-2);margin-bottom:8px`)}>Job Description</label>
        <div style={sx(`border:2px dashed var(--border);border-radius:14px;padding:34px;text-align:center;background:var(--surface-2)`)}>
          <div style={sx(`width:48px;height:48px;border-radius:13px;background:var(--primary-soft);color:var(--primary);display:flex;align-items:center;justify-content:center;font-size:22px;margin:0 auto 12px`)}>📄</div>
          <div style={sx(`font-size:14px;font-weight:700;color:var(--text)`)}>Drop your JD here</div>
          <div style={sx(`font-size:12px;color:var(--muted);margin-top:4px`)}>PDF or DOCX · the AI will extract competencies automatically</div>
          <div style={sx(`margin-top:8px;font-size:12px;color:var(--st-shortlist);font-weight:700`)}>✓ senior-backend-jd.pdf uploaded</div>
        </div>
        <div style={sx(`margin-top:14px;display:flex;align-items:center;gap:10px;padding:12px 14px;border-radius:11px;background:var(--primary-soft)`)}>
          <span style={sx(`font-size:16px`)}>✨</span><span style={sx(`font-size:12.5px;color:var(--text-2)`)}>AI extracted <strong>6 competencies</strong> from this JD — continue to review.</span>
        </div>
      </div>
      
</React.Fragment>
)}

      {/* STEP 3 */}
      {Boolean(w3) && (
<React.Fragment>

      <div>
        <div style={sx(`display:flex;align-items:center;gap:8px;margin-bottom:12px`)}><span style={sx(`font-size:15px`)}>✨</span><span style={sx(`font-size:13.5px;font-weight:700;color:var(--text)`)}>AI-extracted competencies</span><span style={sx(`font-size:11px;color:var(--muted)`)}>— remove any that don't fit</span></div>
        <div style={sx(`display:flex;gap:8px;flex-wrap:wrap`)}>
          <span style={sx(`display:flex;align-items:center;gap:6px;font-size:12.5px;font-weight:700;color:var(--primary);background:var(--primary-soft);padding:7px 12px;border-radius:9px`)}>Python <span style={sx(`opacity:.5;cursor:pointer`)}>×</span></span>
          <span style={sx(`display:flex;align-items:center;gap:6px;font-size:12.5px;font-weight:700;color:var(--primary);background:var(--primary-soft);padding:7px 12px;border-radius:9px`)}>FastAPI <span style={sx(`opacity:.5;cursor:pointer`)}>×</span></span>
          <span style={sx(`display:flex;align-items:center;gap:6px;font-size:12.5px;font-weight:700;color:var(--primary);background:var(--primary-soft);padding:7px 12px;border-radius:9px`)}>PostgreSQL <span style={sx(`opacity:.5;cursor:pointer`)}>×</span></span>
          <span style={sx(`display:flex;align-items:center;gap:6px;font-size:12.5px;font-weight:700;color:var(--primary);background:var(--primary-soft);padding:7px 12px;border-radius:9px`)}>System Design <span style={sx(`opacity:.5;cursor:pointer`)}>×</span></span>
          <span style={sx(`display:flex;align-items:center;gap:6px;font-size:12.5px;font-weight:700;color:var(--primary);background:var(--primary-soft);padding:7px 12px;border-radius:9px`)}>Celery <span style={sx(`opacity:.5;cursor:pointer`)}>×</span></span>
          <span style={sx(`display:flex;align-items:center;gap:6px;font-size:12.5px;font-weight:700;color:var(--primary);background:var(--primary-soft);padding:7px 12px;border-radius:9px`)}>Docker <span style={sx(`opacity:.5;cursor:pointer`)}>×</span></span>
          <button style={sx(`font-size:12.5px;font-weight:700;color:var(--muted);background:none;border:1px dashed var(--border);padding:7px 12px;border-radius:9px;cursor:pointer`)}>+ Add</button>
        </div>
        <div style={sx(`margin-top:18px;padding:14px;border-radius:11px;background:var(--surface-2);border:1px solid var(--border)`)}><div style={sx(`font-size:12px;color:var(--muted);line-height:1.6`)}>These competencies drive the AI interviewer's question generation. Each maps to a scored section in the screening report.</div></div>
      </div>
      
</React.Fragment>
)}

      {/* STEP 4 */}
      {Boolean(w4) && (
<React.Fragment>

      <div style={sx(`display:flex;flex-direction:column;gap:15px`)}>
        <div style={sx(`display:grid;grid-template-columns:1fr 1fr;gap:14px`)}>
          <div><label style={sx(`display:block;font-size:12px;font-weight:700;color:var(--text-2);margin-bottom:6px`)}>Interview Duration</label><input defaultValue="12 minutes" style={sx(`width:100%;height:44px;border:1px solid var(--border);border-radius:10px;padding:0 14px;font-size:14px;font-family:inherit;background:var(--surface-2);color:var(--text);outline:none`)} /></div>
          <div><label style={sx(`display:block;font-size:12px;font-weight:700;color:var(--text-2);margin-bottom:6px`)}>Difficulty</label><input defaultValue="Senior" style={sx(`width:100%;height:44px;border:1px solid var(--border);border-radius:10px;padding:0 14px;font-size:14px;font-family:inherit;background:var(--surface-2);color:var(--text);outline:none`)} /></div>
        </div>
        <div style={sx(`display:grid;grid-template-columns:1fr 1fr;gap:14px`)}>
          <div><label style={sx(`display:block;font-size:12px;font-weight:700;color:var(--text-2);margin-bottom:6px`)}>Voice</label><input defaultValue="Nova (Female · Indian English)" style={sx(`width:100%;height:44px;border:1px solid var(--border);border-radius:10px;padding:0 14px;font-size:14px;font-family:inherit;background:var(--surface-2);color:var(--text);outline:none`)} /></div>
          <div><label style={sx(`display:block;font-size:12px;font-weight:700;color:var(--text-2);margin-bottom:6px`)}>Language</label><input defaultValue="English" style={sx(`width:100%;height:44px;border:1px solid var(--border);border-radius:10px;padding:0 14px;font-size:14px;font-family:inherit;background:var(--surface-2);color:var(--text);outline:none`)} /></div>
        </div>
        <div>
          <label style={sx(`display:block;font-size:12px;font-weight:700;color:var(--text-2);margin-bottom:8px`)}>Question categories</label>
          <div style={sx(`display:flex;gap:8px;flex-wrap:wrap`)}>
            <span style={sx(`font-size:12px;font-weight:700;color:var(--on-primary);background:var(--primary);padding:6px 13px;border-radius:20px`)}>Technical ✓</span>
            <span style={sx(`font-size:12px;font-weight:700;color:var(--on-primary);background:var(--primary);padding:6px 13px;border-radius:20px`)}>Behavioral ✓</span>
            <span style={sx(`font-size:12px;font-weight:700;color:var(--on-primary);background:var(--primary);padding:6px 13px;border-radius:20px`)}>Problem Solving ✓</span>
            <span style={sx(`font-size:12px;font-weight:700;color:var(--muted);background:var(--surface-3);padding:6px 13px;border-radius:20px`)}>Leadership</span>
          </div>
        </div>
        <div style={sx(`display:flex;align-items:center;justify-content:space-between;padding:12px 14px;border-radius:11px;background:var(--surface-2);border:1px solid var(--border)`)}><span style={sx(`font-size:12.5px;font-weight:700;color:var(--text)`)}>Allow one retry on drop</span><div style={sx(`width:38px;height:22px;border-radius:20px;background:var(--primary);position:relative`)}><div style={sx(`position:absolute;top:2px;right:2px;width:18px;height:18px;border-radius:50%;background:#fff`)}></div></div></div>
      </div>
      
</React.Fragment>
)}

      {/* STEP 5 */}
      {Boolean(w5) && (
<React.Fragment>

      <div style={sx(`text-align:center;padding:14px 0`)}>
        <div style={sx(`width:60px;height:60px;border-radius:16px;background:var(--st-shortlist-bg);color:var(--st-shortlist);display:flex;align-items:center;justify-content:center;font-size:28px;margin:0 auto 14px`)}>✓</div>
        <div style={sx(`font-size:17px;font-weight:800;color:var(--text)`)}>Ready to publish</div>
        <div style={sx(`font-size:13px;color:var(--muted);margin-top:6px;max-width:380px;margin-left:auto;margin-right:auto;line-height:1.6`)}>Senior Backend Engineer · Engineering · 6 competencies · 12-min AI screening. A public apply URL will be generated on publish.</div>
        <div style={sx(`display:flex;gap:10px;justify-content:center;margin-top:16px`)}>
          <span style={sx(`font-size:11.5px;font-weight:700;color:var(--muted);background:var(--surface-3);padding:5px 12px;border-radius:8px`)}>6 competencies</span>
          <span style={sx(`font-size:11.5px;font-weight:700;color:var(--muted);background:var(--surface-3);padding:5px 12px;border-radius:8px`)}>3 categories</span>
          <span style={sx(`font-size:11.5px;font-weight:700;color:var(--muted);background:var(--surface-3);padding:5px 12px;border-radius:8px`)}>Nova voice</span>
        </div>
      </div>
      
</React.Fragment>
)}

    </div>
    <div style={sx(`display:flex;justify-content:space-between;gap:10px;padding:16px 26px 22px;border-top:1px solid var(--border);margin-top:12px`)}>
      <button onClick={prevStep} style={sx(`height:42px;padding:0 18px;border-radius:10px;border:1px solid var(--border);background:var(--surface);color:var(--text-2);font-size:13px;font-weight:700;cursor:pointer`)} data-hz="39">Back</button>
      {Boolean(w5) && (
<React.Fragment>

      <button onClick={publishJob} style={sx(`height:42px;padding:0 24px;border-radius:10px;border:none;background:var(--st-shortlist);color:#fff;font-size:13px;font-weight:800;cursor:pointer`)}>Publish Position</button>
      
</React.Fragment>
)}

      {Boolean(notLastStep) && (
<React.Fragment>

      <button onClick={nextStep} style={sx(`height:42px;padding:0 24px;border-radius:10px;border:none;background:var(--primary);color:var(--on-primary);font-size:13px;font-weight:800;cursor:pointer`)} data-hz="40">Continue</button>
      
</React.Fragment>
)}

    </div>
  </div>
</div>
  );
}
