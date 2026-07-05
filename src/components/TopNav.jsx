import React from 'react';
import { sx } from '../lib/style.js';

// props: { palette, dark, togglePalette, toggleDark, onNavigate }
export default function TopNav({ paletteLabel, themeIcon, togglePalette, toggleDark, onNavigate }) {
  return (
<nav style={sx(`position:fixed;top:0;left:0;right:0;height:58px;z-index:100;background:var(--surface);border-bottom:1px solid var(--border);display:flex;align-items:center;gap:14px;padding:0 20px`)}>
  <div style={sx(`display:flex;align-items:center;gap:11px;width:236px`)}>
    <div style={sx(`width:34px;height:34px;border-radius:10px;background:linear-gradient(135deg,var(--primary),var(--accent));display:flex;align-items:center;justify-content:center;box-shadow:var(--shadow)`)}>
      <svg width="19" height="19" viewBox="0 0 20 20" fill="none"><path d="M10 2.5c-3 0-5.5 2.4-5.5 5.4 0 1.6.7 3 1.8 4v2.3c0 .5.6.9 1.1.6l1.6-1c.3.1.7.1 1 .1 3 0 5.5-2.4 5.5-5.4S13 2.5 10 2.5Z" stroke="#fff" stroke-width="1.5"/><circle cx="10" cy="7.9" r="1.05" fill="#fff"/><path d="M7.4 10.4c.6 1 1.5 1.6 2.6 1.6s2-.6 2.6-1.6" stroke="#fff" stroke-width="1.4" stroke-linecap="round"/></svg>
    </div>
    <div>
      <div style={sx(`font-size:15px;font-weight:800;letter-spacing:-.02em;color:var(--text)`)}>SimRecruiter</div>
      <div style={sx(`font-size:10px;color:var(--subtle);font-weight:600;letter-spacing:.02em`)}>AI Screening · Simform</div>
    </div>
  </div>

  <div style={sx(`position:relative;flex:1;max-width:440px`)}>
    <svg style={sx(`position:absolute;left:13px;top:50%;transform:translateY(-50%)`)} width="15" height="15" viewBox="0 0 14 14" fill="none"><circle cx="6" cy="6" r="4.5" stroke="var(--subtle)" stroke-width="1.3"/><path d="M10 10l2.5 2.5" stroke="var(--subtle)" stroke-width="1.3" stroke-linecap="round"/></svg>
    <input placeholder="Search candidates, jobs, reports…" style={sx(`width:100%;height:38px;border:1px solid var(--border);border-radius:10px;padding:0 74px 0 38px;font-size:13px;font-family:inherit;background:var(--surface-2);color:var(--text);outline:none`)} data-hf="0" />
    <span className="sr-mono" style={sx(`position:absolute;right:11px;top:50%;transform:translateY(-50%);font-size:10.5px;color:var(--subtle);border:1px solid var(--border);border-radius:5px;padding:2px 6px`)}>⌘K</span>
  </div>

  <div style={sx(`margin-left:auto;display:flex;align-items:center;gap:8px`)}>
    <button title="Toggle palette" onClick={togglePalette} style={sx(`height:34px;padding:0 12px;border-radius:9px;border:1px solid var(--border);background:var(--surface-2);color:var(--text-2);font-size:12px;font-weight:600;display:flex;align-items:center;gap:7px;cursor:pointer`)} data-hz="0">
      <span style={sx(`width:13px;height:13px;border-radius:4px;background:linear-gradient(135deg,var(--primary),var(--accent))`)}></span>{paletteLabel}
    </button>
    <button title="Toggle theme" onClick={toggleDark} style={sx(`width:34px;height:34px;border-radius:9px;border:1px solid var(--border);background:var(--surface-2);color:var(--text-2);display:flex;align-items:center;justify-content:center;cursor:pointer`)} data-hz="1">
      <span style={sx(`font-size:15px`)}>{themeIcon}</span>
    </button>
    <button onClick={() => onNavigate('notifications')} style={sx(`position:relative;width:34px;height:34px;border-radius:9px;border:1px solid var(--border);background:var(--surface-2);color:var(--text-2);display:flex;align-items:center;justify-content:center;cursor:pointer`)} data-hz="2">
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M8 2a4 4 0 0 0-4 4c0 3-1.2 4-1.2 4h10.4S12 9 12 6a4 4 0 0 0-4-4Z" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/><path d="M6.5 13a1.6 1.6 0 0 0 3 0" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>
      <span style={sx(`position:absolute;top:5px;right:6px;width:7px;height:7px;border-radius:50%;background:var(--accent);border:1.5px solid var(--surface)`)}></span>
    </button>
    <div style={sx(`width:1px;height:24px;background:var(--border);margin:0 3px`)}></div>
    <div style={sx(`display:flex;align-items:center;gap:9px;cursor:pointer;padding:3px 6px 3px 3px;border-radius:20px`)} data-hz="3">
      <div style={sx(`width:32px;height:32px;border-radius:50%;background:linear-gradient(135deg,var(--primary),var(--primary-2));color:#fff;display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:700`)}>AK</div>
      <div style={sx(`line-height:1.15`)}>
        <div style={sx(`font-size:12.5px;font-weight:700;color:var(--text)`)}>Aditi Kapoor</div>
        <div style={sx(`font-size:10.5px;color:var(--subtle);font-weight:600`)}>HR Lead</div>
      </div>
    </div>
  </div>
</nav>
  );
}
