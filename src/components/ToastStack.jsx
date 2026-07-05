import React from 'react';
import { sx } from '../lib/style.js';

// props: { toasts: [{ id, icon, title, body, color }] }
export default function ToastStack({ toasts }) {
  return (
    <div style={sx(`position:fixed;bottom:22px;right:22px;z-index:300;display:flex;flex-direction:column;gap:10px`)}>
      {(toasts || []).map((t) => (
        <React.Fragment key={t.id}>
<div style={sx(`min-width:260px;background:var(--surface);border:1px solid var(--border);border-left:3px solid ${t.color};border-radius:11px;box-shadow:var(--shadow-lg);padding:13px 16px;display:flex;align-items:center;gap:11px;animation:sr-toast .3s ease both`)}>
      <span style={sx(`font-size:16px`)}>{t.icon}</span>
      <div><div style={sx(`font-size:12.5px;font-weight:700;color:var(--text)`)}>{t.title}</div><div style={sx(`font-size:11.5px;color:var(--muted)`)}>{t.body}</div></div>
    </div>
        </React.Fragment>
      ))}
    </div>
  );
}
