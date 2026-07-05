import React, { useState } from 'react';
import { sx } from '../lib/style.js';

const TABS = [{ id: 'org', label: 'Organization' }, { id: 'ai', label: 'AI Interview Config' }, { id: 'voice', label: 'Voice Settings' }, { id: 'templates', label: 'Interview Templates' }, { id: 'recruiters', label: 'Recruiter Management' }, { id: 'notifs', label: 'Notification Preferences' }, { id: 'integrations', label: 'Integrations' }, { id: 'branding', label: 'Branding' }, { id: 'security', label: 'Security' }, { id: 'audit', label: 'Audit Logs' }];

// props: { togglePalette, toast } — TODO: wire saveSettings to a real
// PATCH /api/settings endpoint per tab.
export default function Settings({ togglePalette, toast }) {
  const [sTab, setSTab] = useState('org');
  const saveSettings = () => toast('✓', 'Settings saved', 'Your changes have been applied.');

  const settingsTabs = TABS.map((t) => ({
    ...t,
    active: t.id === sTab,
    st: `display:block;width:100%;text-align:left;padding:10px 13px;border-radius:9px;font-size:13px;font-weight:${t.id === sTab ? '700' : '500'};cursor:pointer;border:none;background:${t.id === sTab ? 'var(--primary-soft)' : 'transparent'};color:${t.id === sTab ? 'var(--primary)' : 'var(--muted)'}`,
    pick: () => setSTab(t.id),
  }));
  const sTabOrg = sTab === 'org', sTabAi = sTab === 'ai', sTabVoice = sTab === 'voice', sTabTemplates = sTab === 'templates';
  const sTabRecruiters = sTab === 'recruiters', sTabNotifs = sTab === 'notifs', sTabIntegrations = sTab === 'integrations';
  const sTabBranding = sTab === 'branding', sTabSecurity = sTab === 'security', sTabAudit = sTab === 'audit';

  return (
<div className="sr-page">
  <h1 style={sx(`font-size:23px;font-weight:800;letter-spacing:-.03em;color:var(--text);margin-bottom:3px`)}>Settings</h1>
  <p style={sx(`font-size:13.5px;color:var(--muted);margin-bottom:20px`)}>Organization & AI configuration for Simform</p>
  <div style={sx(`display:grid;grid-template-columns:220px 1fr;gap:18px;align-items:start`)}>
    <div style={sx(`background:var(--surface);border:1px solid var(--border);border-radius:14px;box-shadow:var(--shadow);padding:10px;display:flex;flex-direction:column;gap:2px`)}>
      {(settingsTabs||[]).map((t, $index) => (
<React.Fragment key={$index}>
<button onClick={t.pick} style={sx(`${t.st}`)}>{t.label}</button>
</React.Fragment>
))}

    </div>
    <div style={sx(`background:var(--surface);border:1px solid var(--border);border-radius:14px;box-shadow:var(--shadow);padding:24px;min-height:420px`)}>
      {/* ORG */}
      {Boolean(sTabOrg) && (
<React.Fragment>

      <div style={sx(`display:flex;flex-direction:column;gap:16px;max-width:440px`)}>
        <div style={sx(`font-size:15px;font-weight:800;color:var(--text)`)}>Organization</div>
        <div><label style={sx(`display:block;font-size:12px;font-weight:700;color:var(--text-2);margin-bottom:6px`)}>Organization Name</label><input defaultValue="Simform Solutions" style={sx(`width:100%;height:42px;border:1px solid var(--border);border-radius:10px;padding:0 13px;font-size:13.5px;font-family:inherit;background:var(--surface-2);color:var(--text);outline:none`)} /></div>
        <div><label style={sx(`display:block;font-size:12px;font-weight:700;color:var(--text-2);margin-bottom:6px`)}>Careers domain</label><input defaultValue="apply.simform.com" style={sx(`width:100%;height:42px;border:1px solid var(--border);border-radius:10px;padding:0 13px;font-size:13.5px;font-family:inherit;background:var(--surface-2);color:var(--text);outline:none`)} /></div>
        <div><label style={sx(`display:block;font-size:12px;font-weight:700;color:var(--text-2);margin-bottom:6px`)}>Timezone</label><input defaultValue="Asia/Kolkata (IST, UTC+5:30)" style={sx(`width:100%;height:42px;border:1px solid var(--border);border-radius:10px;padding:0 13px;font-size:13.5px;font-family:inherit;background:var(--surface-2);color:var(--text);outline:none`)} /></div>
        <button onClick={saveSettings} style={sx(`align-self:flex-start;height:40px;padding:0 20px;border-radius:10px;border:none;background:var(--primary);color:var(--on-primary);font-size:13px;font-weight:700;cursor:pointer;margin-top:6px`)}>Save changes</button>
      </div>
      
</React.Fragment>
)}

      {/* AI CONFIG */}
      {Boolean(sTabAi) && (
<React.Fragment>

      <div style={sx(`display:flex;flex-direction:column;gap:16px;max-width:480px`)}>
        <div style={sx(`font-size:15px;font-weight:800;color:var(--text)`)}>AI Interview Configuration</div>
        <div style={sx(`display:grid;grid-template-columns:1fr 1fr;gap:14px`)}>
          <div><label style={sx(`display:block;font-size:12px;font-weight:700;color:var(--text-2);margin-bottom:6px`)}>Default Duration</label><input defaultValue="12 minutes" style={sx(`width:100%;height:42px;border:1px solid var(--border);border-radius:10px;padding:0 13px;font-size:13.5px;font-family:inherit;background:var(--surface-2);color:var(--text);outline:none`)} /></div>
          <div><label style={sx(`display:block;font-size:12px;font-weight:700;color:var(--text-2);margin-bottom:6px`)}>Default Difficulty</label><input defaultValue="Mid-Senior" style={sx(`width:100%;height:42px;border:1px solid var(--border);border-radius:10px;padding:0 13px;font-size:13.5px;font-family:inherit;background:var(--surface-2);color:var(--text);outline:none`)} /></div>
        </div>
        <div style={sx(`display:flex;align-items:center;justify-content:space-between;padding:13px 15px;border-radius:11px;background:var(--surface-2);border:1px solid var(--border)`)}><div><div style={sx(`font-size:12.5px;font-weight:700;color:var(--text)`)}>Adaptive follow-up logic</div><div style={sx(`font-size:11px;color:var(--muted);margin-top:2px`)}>AI probes deeper on vague answers</div></div><div style={sx(`width:38px;height:22px;border-radius:20px;background:var(--primary);position:relative;flex-shrink:0`)}><div style={sx(`position:absolute;top:2px;right:2px;width:18px;height:18px;border-radius:50%;background:#fff`)}></div></div></div>
        <div style={sx(`display:flex;align-items:center;justify-content:space-between;padding:13px 15px;border-radius:11px;background:var(--surface-2);border:1px solid var(--border)`)}><div><div style={sx(`font-size:12.5px;font-weight:700;color:var(--text)`)}>Allow 1 retry on disconnect</div><div style={sx(`font-size:11px;color:var(--muted);margin-top:2px`)}>Candidate can resume within 30 min</div></div><div style={sx(`width:38px;height:22px;border-radius:20px;background:var(--primary);position:relative;flex-shrink:0`)}><div style={sx(`position:absolute;top:2px;right:2px;width:18px;height:18px;border-radius:50%;background:#fff`)}></div></div></div>
      </div>
      
</React.Fragment>
)}

      {/* VOICE */}
      {Boolean(sTabVoice) && (
<React.Fragment>

      <div>
        <div style={sx(`font-size:15px;font-weight:800;color:var(--text);margin-bottom:16px`)}>Voice Settings</div>
        <div style={sx(`display:grid;grid-template-columns:1fr 1fr 1fr;gap:14px`)}>
          <div style={sx(`border:2px solid var(--primary);border-radius:12px;padding:16px;background:var(--primary-soft)`)}><div style={sx(`font-size:13.5px;font-weight:800;color:var(--text)`)}>Nova</div><div style={sx(`font-size:11.5px;color:var(--muted);margin:4px 0 10px`)}>Female · Indian English</div><button style={sx(`font-size:11.5px;font-weight:700;color:var(--primary);background:var(--surface);border:1px solid var(--border);padding:5px 12px;border-radius:8px;cursor:pointer`)}>▶ Preview</button></div>
          <div style={sx(`border:1px solid var(--border);border-radius:12px;padding:16px`)}><div style={sx(`font-size:13.5px;font-weight:800;color:var(--text)`)}>Atlas</div><div style={sx(`font-size:11.5px;color:var(--muted);margin:4px 0 10px`)}>Male · US English</div><button style={sx(`font-size:11.5px;font-weight:700;color:var(--primary);background:var(--surface-2);border:1px solid var(--border);padding:5px 12px;border-radius:8px;cursor:pointer`)}>▶ Preview</button></div>
          <div style={sx(`border:1px solid var(--border);border-radius:12px;padding:16px`)}><div style={sx(`font-size:13.5px;font-weight:800;color:var(--text)`)}>Iris</div><div style={sx(`font-size:11.5px;color:var(--muted);margin:4px 0 10px`)}>Female · UK English</div><button style={sx(`font-size:11.5px;font-weight:700;color:var(--primary);background:var(--surface-2);border:1px solid var(--border);padding:5px 12px;border-radius:8px;cursor:pointer`)}>▶ Preview</button></div>
        </div>
      </div>
      
</React.Fragment>
)}

      {/* TEMPLATES */}
      {Boolean(sTabTemplates) && (
<React.Fragment>

      <div>
        <div style={sx(`display:flex;align-items:center;justify-content:space-between;margin-bottom:16px`)}><div style={sx(`font-size:15px;font-weight:800;color:var(--text)`)}>Default Interview Templates</div><button style={sx(`font-size:12.5px;font-weight:700;color:var(--primary);background:none;border:none;cursor:pointer`)}>+ New template</button></div>
        <div style={sx(`display:flex;flex-direction:column;gap:10px`)}>
          <div style={sx(`display:flex;align-items:center;justify-content:space-between;padding:14px 16px;border:1px solid var(--border);border-radius:11px`)}><div><div style={sx(`font-size:13px;font-weight:700;color:var(--text)`)}>Technical Screen — Engineering</div><div style={sx(`font-size:11.5px;color:var(--muted);margin-top:2px`)}>12 min · Technical + Problem Solving</div></div><button style={sx(`font-size:12px;font-weight:700;color:var(--primary);background:none;border:none;cursor:pointer`)}>Edit</button></div>
          <div style={sx(`display:flex;align-items:center;justify-content:space-between;padding:14px 16px;border:1px solid var(--border);border-radius:11px`)}><div><div style={sx(`font-size:13px;font-weight:700;color:var(--text)`)}>Behavioral Screen — General</div><div style={sx(`font-size:11.5px;color:var(--muted);margin-top:2px`)}>8 min · Behavioral + Culture Fit</div></div><button style={sx(`font-size:12px;font-weight:700;color:var(--primary);background:none;border:none;cursor:pointer`)}>Edit</button></div>
          <div style={sx(`display:flex;align-items:center;justify-content:space-between;padding:14px 16px;border:1px solid var(--border);border-radius:11px`)}><div><div style={sx(`font-size:13px;font-weight:700;color:var(--text)`)}>Leadership Screen — Management</div><div style={sx(`font-size:11.5px;color:var(--muted);margin-top:2px`)}>15 min · Leadership + Strategy</div></div><button style={sx(`font-size:12px;font-weight:700;color:var(--primary);background:none;border:none;cursor:pointer`)}>Edit</button></div>
        </div>
      </div>
      
</React.Fragment>
)}

      {/* RECRUITERS */}
      {Boolean(sTabRecruiters) && (
<React.Fragment>

      <div>
        <div style={sx(`display:flex;align-items:center;justify-content:space-between;margin-bottom:16px`)}><div style={sx(`font-size:15px;font-weight:800;color:var(--text)`)}>Recruiter Management</div><button style={sx(`font-size:12.5px;font-weight:700;color:var(--on-primary);background:var(--primary);border:none;padding:8px 15px;border-radius:9px;cursor:pointer`)}>+ Invite recruiter</button></div>
        <div style={sx(`display:flex;flex-direction:column;gap:10px`)}>
          <div style={sx(`display:flex;align-items:center;gap:13px;padding:13px 16px;border:1px solid var(--border);border-radius:11px`)}><div style={sx(`width:36px;height:36px;border-radius:50%;background:var(--primary-soft);color:var(--primary);display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:700`)}>AK</div><div style={sx(`flex:1`)}><div style={sx(`font-size:13px;font-weight:700;color:var(--text)`)}>Aditi Kapoor</div><div style={sx(`font-size:11.5px;color:var(--muted)`)}>HR Lead · 3 open positions</div></div><span style={sx(`font-size:10.5px;font-weight:800;color:var(--st-shortlist);background:var(--st-shortlist-bg);padding:3px 10px;border-radius:20px`)}>Admin</span></div>
          <div style={sx(`display:flex;align-items:center;gap:13px;padding:13px 16px;border:1px solid var(--border);border-radius:11px`)}><div style={sx(`width:36px;height:36px;border-radius:50%;background:var(--primary-soft);color:var(--primary);display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:700`)}>PM</div><div style={sx(`flex:1`)}><div style={sx(`font-size:13px;font-weight:700;color:var(--text)`)}>Priya Menon</div><div style={sx(`font-size:11.5px;color:var(--muted)`)}>Recruiter · 2 open positions</div></div><span style={sx(`font-size:10.5px;font-weight:800;color:var(--muted);background:var(--surface-3);padding:3px 10px;border-radius:20px`)}>Member</span></div>
          <div style={sx(`display:flex;align-items:center;gap:13px;padding:13px 16px;border:1px solid var(--border);border-radius:11px`)}><div style={sx(`width:36px;height:36px;border-radius:50%;background:var(--primary-soft);color:var(--primary);display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:700`)}>GF</div><div style={sx(`flex:1`)}><div style={sx(`font-size:13px;font-weight:700;color:var(--text)`)}>Gwen Fernandes</div><div style={sx(`font-size:11.5px;color:var(--muted)`)}>Recruiter · 2 open positions</div></div><span style={sx(`font-size:10.5px;font-weight:800;color:var(--muted);background:var(--surface-3);padding:3px 10px;border-radius:20px`)}>Member</span></div>
        </div>
      </div>
      
</React.Fragment>
)}

      {/* NOTIF PREFS */}
      {Boolean(sTabNotifs) && (
<React.Fragment>

      <div style={sx(`max-width:480px`)}>
        <div style={sx(`font-size:15px;font-weight:800;color:var(--text);margin-bottom:16px`)}>Notification Preferences</div>
        <div style={sx(`display:flex;flex-direction:column;gap:2px`)}>
          <div style={sx(`display:flex;align-items:center;justify-content:space-between;padding:12px 0;border-bottom:1px solid var(--border)`)}><span style={sx(`font-size:13px;color:var(--text-2);font-weight:600`)}>Email when AI report is ready</span><div style={sx(`width:36px;height:20px;border-radius:20px;background:var(--primary);position:relative`)}><div style={sx(`position:absolute;top:2px;right:2px;width:16px;height:16px;border-radius:50%;background:#fff`)}></div></div></div>
          <div style={sx(`display:flex;align-items:center;justify-content:space-between;padding:12px 0;border-bottom:1px solid var(--border)`)}><span style={sx(`font-size:13px;color:var(--text-2);font-weight:600`)}>Email on recruiter mentions</span><div style={sx(`width:36px;height:20px;border-radius:20px;background:var(--primary);position:relative`)}><div style={sx(`position:absolute;top:2px;right:2px;width:16px;height:16px;border-radius:50%;background:#fff`)}></div></div></div>
          <div style={sx(`display:flex;align-items:center;justify-content:space-between;padding:12px 0;border-bottom:1px solid var(--border)`)}><span style={sx(`font-size:13px;color:var(--text-2);font-weight:600`)}>Interview reminders (30 min before)</span><div style={sx(`width:36px;height:20px;border-radius:20px;background:var(--primary);position:relative`)}><div style={sx(`position:absolute;top:2px;right:2px;width:16px;height:16px;border-radius:50%;background:#fff`)}></div></div></div>
          <div style={sx(`display:flex;align-items:center;justify-content:space-between;padding:12px 0`)}><span style={sx(`font-size:13px;color:var(--text-2);font-weight:600`)}>Weekly hiring digest</span><div style={sx(`width:36px;height:20px;border-radius:20px;background:var(--surface-3);position:relative`)}><div style={sx(`position:absolute;top:2px;left:2px;width:16px;height:16px;border-radius:50%;background:var(--surface)`)}></div></div></div>
        </div>
      </div>
      
</React.Fragment>
)}

      {/* INTEGRATIONS */}
      {Boolean(sTabIntegrations) && (
<React.Fragment>

      <div>
        <div style={sx(`font-size:15px;font-weight:800;color:var(--text);margin-bottom:16px`)}>Integrations</div>
        <div style={sx(`display:grid;grid-template-columns:1fr 1fr;gap:12px`)}>
          <div style={sx(`display:flex;align-items:center;justify-content:space-between;padding:15px;border:1px solid var(--border);border-radius:11px`)}><div><div style={sx(`font-size:13px;font-weight:700;color:var(--text)`)}>Slack</div><div style={sx(`font-size:11.5px;color:var(--muted);margin-top:2px`)}>Report-ready alerts to #hiring</div></div><span style={sx(`font-size:10.5px;font-weight:800;color:var(--st-shortlist);background:var(--st-shortlist-bg);padding:3px 10px;border-radius:20px`)}>Connected</span></div>
          <div style={sx(`display:flex;align-items:center;justify-content:space-between;padding:15px;border:1px solid var(--border);border-radius:11px`)}><div><div style={sx(`font-size:13px;font-weight:700;color:var(--text)`)}>Google Calendar</div><div style={sx(`font-size:11.5px;color:var(--muted);margin-top:2px`)}>Sync scheduled interviews</div></div><span style={sx(`font-size:10.5px;font-weight:800;color:var(--st-shortlist);background:var(--st-shortlist-bg);padding:3px 10px;border-radius:20px`)}>Connected</span></div>
          <div style={sx(`display:flex;align-items:center;justify-content:space-between;padding:15px;border:1px solid var(--border);border-radius:11px`)}><div><div style={sx(`font-size:13px;font-weight:700;color:var(--text)`)}>Microsoft Teams</div><div style={sx(`font-size:11.5px;color:var(--muted);margin-top:2px`)}>Technical round meeting links</div></div><button style={sx(`font-size:11.5px;font-weight:700;color:var(--primary);background:var(--surface-2);border:1px solid var(--border);padding:5px 12px;border-radius:8px;cursor:pointer`)}>Connect</button></div>
          <div style={sx(`display:flex;align-items:center;justify-content:space-between;padding:15px;border:1px solid var(--border);border-radius:11px`)}><div><div style={sx(`font-size:13px;font-weight:700;color:var(--text)`)}>HRMS Export</div><div style={sx(`font-size:11.5px;color:var(--muted);margin-top:2px`)}>Push hired candidates to HRMS</div></div><button style={sx(`font-size:11.5px;font-weight:700;color:var(--primary);background:var(--surface-2);border:1px solid var(--border);padding:5px 12px;border-radius:8px;cursor:pointer`)}>Connect</button></div>
        </div>
      </div>
      
</React.Fragment>
)}

      {/* BRANDING */}
      {Boolean(sTabBranding) && (
<React.Fragment>

      <div style={sx(`max-width:440px`)}>
        <div style={sx(`font-size:15px;font-weight:800;color:var(--text);margin-bottom:16px`)}>Branding</div>
        <div style={sx(`font-size:12px;font-weight:700;color:var(--text-2);margin-bottom:9px`)}>Accent palette</div>
        <div style={sx(`display:flex;gap:10px;margin-bottom:18px`)}>
          <button onClick={togglePalette} style={sx(`flex:1;padding:14px;border-radius:11px;border:2px solid var(--primary);background:var(--primary-soft);text-align:left;cursor:pointer`)}><div style={sx(`width:20px;height:20px;border-radius:6px;background:linear-gradient(135deg,#5B1FA0,#F25F6C);margin-bottom:8px`)}></div><div style={sx(`font-size:12px;font-weight:700;color:var(--text)`)}>Brand</div></button>
          <button onClick={togglePalette} style={sx(`flex:1;padding:14px;border-radius:11px;border:1px solid var(--border);background:var(--surface-2);text-align:left;cursor:pointer`)}><div style={sx(`width:20px;height:20px;border-radius:6px;background:linear-gradient(135deg,#2563EB,#0D9488);margin-bottom:8px`)}></div><div style={sx(`font-size:12px;font-weight:700;color:var(--text)`)}>Enterprise</div></button>
        </div>
        <div style={sx(`font-size:12px;font-weight:700;color:var(--text-2);margin-bottom:9px`)}>Logo</div>
        <div style={sx(`width:100%;height:80px;border:2px dashed var(--border);border-radius:11px;display:flex;align-items:center;justify-content:center;font-size:12px;color:var(--muted)`)}>Drop logo file (SVG/PNG)</div>
      </div>
      
</React.Fragment>
)}

      {/* SECURITY */}
      {Boolean(sTabSecurity) && (
<React.Fragment>

      <div style={sx(`max-width:480px`)}>
        <div style={sx(`font-size:15px;font-weight:800;color:var(--text);margin-bottom:16px`)}>Security</div>
        <div style={sx(`display:flex;align-items:center;justify-content:space-between;padding:13px 15px;border-radius:11px;background:var(--surface-2);border:1px solid var(--border);margin-bottom:10px`)}><div><div style={sx(`font-size:12.5px;font-weight:700;color:var(--text)`)}>Enforce SSO (Google Workspace)</div><div style={sx(`font-size:11px;color:var(--muted);margin-top:2px`)}>Required for all @simform.com accounts</div></div><div style={sx(`width:38px;height:22px;border-radius:20px;background:var(--primary);position:relative;flex-shrink:0`)}><div style={sx(`position:absolute;top:2px;right:2px;width:18px;height:18px;border-radius:50%;background:#fff`)}></div></div></div>
        <div style={sx(`display:flex;align-items:center;justify-content:space-between;padding:13px 15px;border-radius:11px;background:var(--surface-2);border:1px solid var(--border);margin-bottom:10px`)}><div><div style={sx(`font-size:12.5px;font-weight:700;color:var(--text)`)}>Require 2FA for admins</div></div><div style={sx(`width:38px;height:22px;border-radius:20px;background:var(--primary);position:relative;flex-shrink:0`)}><div style={sx(`position:absolute;top:2px;right:2px;width:18px;height:18px;border-radius:50%;background:#fff`)}></div></div></div>
        <div><label style={sx(`display:block;font-size:12px;font-weight:700;color:var(--text-2);margin-bottom:6px`)}>Session timeout</label><input defaultValue="8 hours" style={sx(`width:100%;height:42px;border:1px solid var(--border);border-radius:10px;padding:0 13px;font-size:13.5px;font-family:inherit;background:var(--surface-2);color:var(--text);outline:none`)} /></div>
      </div>
      
</React.Fragment>
)}

      {/* AUDIT LOG */}
      {Boolean(sTabAudit) && (
<React.Fragment>

      <div>
        <div style={sx(`font-size:15px;font-weight:800;color:var(--text);margin-bottom:16px`)}>Audit Logs</div>
        <div style={sx(`display:flex;flex-direction:column`)}>
          <div style={sx(`display:flex;justify-content:space-between;padding:11px 0;border-bottom:1px solid var(--border)`)}><span style={sx(`font-size:12.5px;color:var(--text-2)`)}><strong style={sx(`color:var(--text)`)}>Aditi Kapoor</strong> published Data Scientist</span><span className="sr-mono" style={sx(`font-size:11px;color:var(--subtle)`)}>Jun 9, 10:14 AM</span></div>
          <div style={sx(`display:flex;justify-content:space-between;padding:11px 0;border-bottom:1px solid var(--border)`)}><span style={sx(`font-size:12.5px;color:var(--text-2)`)}><strong style={sx(`color:var(--text)`)}>Priya Menon</strong> overrode AI verdict on Arjun Nair</span><span className="sr-mono" style={sx(`font-size:11px;color:var(--subtle)`)}>Jun 11, 3:42 PM</span></div>
          <div style={sx(`display:flex;justify-content:space-between;padding:11px 0;border-bottom:1px solid var(--border)`)}><span style={sx(`font-size:12.5px;color:var(--text-2)`)}><strong style={sx(`color:var(--text)`)}>Gwen Fernandes</strong> updated Behavioral Screen template</span><span className="sr-mono" style={sx(`font-size:11px;color:var(--subtle)`)}>Jun 12, 9:05 AM</span></div>
          <div style={sx(`display:flex;justify-content:space-between;padding:11px 0`)}><span style={sx(`font-size:12.5px;color:var(--text-2)`)}><strong style={sx(`color:var(--text)`)}>Aditi Kapoor</strong> connected Slack integration</span><span className="sr-mono" style={sx(`font-size:11px;color:var(--subtle)`)}>Jun 13, 5:20 PM</span></div>
        </div>
      </div>
      
</React.Fragment>
)}

    </div>
  </div>
</div>
  );
}
