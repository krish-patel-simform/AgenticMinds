import React, { useState } from 'react';
import { sx } from '../lib/style.js';
import { getNotificationsRaw } from '../data/mockData.js';

const FILTERS = ['All', 'Interviews', 'Reports', 'Mentions', 'Reminders'];
const TYPE_MAP = { Interviews: 'interview', Reports: 'report', Mentions: 'mention', Reminders: 'reminder' };

export default function Notifications() {
  const [notifFilter, setNotifFilter] = useState('All');
  const [readIds, setReadIds] = useState([]);

  const NOTIFS = getNotificationsRaw();
  const toggle = (id) => setReadIds((ids) => (ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id]));
  const markAllRead = () => setReadIds(NOTIFS.map((n) => n.id));

  const notifFilters = FILTERS.map((f) => ({
    label: f,
    active: f === notifFilter,
    st: `padding:7px 15px;border-radius:20px;font-size:12.5px;font-weight:600;cursor:pointer;border:1px solid ${f === notifFilter ? 'var(--primary)' : 'var(--border)'};background:${f === notifFilter ? 'var(--primary-soft)' : 'var(--surface)'};color:${f === notifFilter ? 'var(--primary)' : 'var(--muted)'}`,
    pick: () => setNotifFilter(f),
  }));

  const filtered = notifFilter === 'All' ? NOTIFS : NOTIFS.filter((n) => n.type === TYPE_MAP[notifFilter]);
  const notifications = filtered.map((n) => ({
    ...n,
    dotSt: readIds.includes(n.id) ? 'display:none' : 'display:block;width:8px;height:8px;border-radius:50%;background:var(--accent);flex-shrink:0',
    rowBg: readIds.includes(n.id) ? 'transparent' : 'var(--primary-soft)',
    toggle: () => toggle(n.id),
  }));
  const unreadCount = NOTIFS.filter((n) => !readIds.includes(n.id)).length;

  return (
<div className="sr-page">
  <div style={sx(`display:flex;align-items:flex-start;justify-content:space-between;margin-bottom:18px`)}>
    <div><h1 style={sx(`font-size:23px;font-weight:800;letter-spacing:-.03em;color:var(--text)`)}>Notifications</h1><p style={sx(`font-size:13.5px;color:var(--muted);margin-top:3px`)}>{unreadCount} unread</p></div>
    <button onClick={markAllRead} style={sx(`height:38px;padding:0 16px;border-radius:10px;border:1px solid var(--border);background:var(--surface);color:var(--text-2);font-size:13px;font-weight:600;cursor:pointer`)} data-hz="30">Mark all as read</button>
  </div>
  <div style={sx(`display:flex;gap:8px;margin-bottom:16px;flex-wrap:wrap`)}>
    {(notifFilters||[]).map((f, $index) => (
<React.Fragment key={$index}>
<button onClick={f.pick} style={sx(`${f.st}`)}>{f.label}</button>
</React.Fragment>
))}

  </div>
  <div style={sx(`background:var(--surface);border:1px solid var(--border);border-radius:14px;box-shadow:var(--shadow);overflow:hidden`)}>
    {(notifications||[]).map((n, $index) => (
<React.Fragment key={$index}>

      <div onClick={n.toggle} style={sx(`display:flex;align-items:flex-start;gap:13px;padding:15px 20px;border-bottom:1px solid var(--border);cursor:pointer;background:${n.rowBg}`)} data-hz="31">
        <div style={sx(`width:38px;height:38px;border-radius:11px;background:var(--primary-soft);color:var(--primary);display:flex;align-items:center;justify-content:center;font-size:16px;flex-shrink:0`)}>{n.icon}</div>
        <div style={sx(`flex:1;min-width:0`)}>
          <div style={sx(`font-size:13px;font-weight:700;color:var(--text)`)}>{n.title}</div>
          <div style={sx(`font-size:12px;color:var(--muted);margin-top:2px;line-height:1.5`)}>{n.body}</div>
          <div style={sx(`font-size:10.5px;color:var(--subtle);margin-top:5px;font-weight:600`)}>{n.time}</div>
        </div>
        <span style={sx(`${n.dotSt};margin-top:5px`)}></span>
      </div>
    
</React.Fragment>
))}

  </div>
</div>
  );
}
