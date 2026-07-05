// ============================================================
// Shared style + formatting helpers.
// ============================================================

export function candStatusStyle(s) {
    const m={'Applied':'--st-applied','Scheduled':'--st-interview','Completed':'--st-screening','Reviewed':'--st-review','Awaiting Review':'--st-hold','Partial':'--st-hold','No Answer':'--st-rejected','Rejected':'--st-rejected','Shortlisted':'--st-shortlist'};
    const c=m[s]||'--st-applied';
    return `display:inline-flex;align-items:center;gap:5px;font-size:11px;font-weight:700;padding:3px 10px;border-radius:20px;white-space:nowrap;color:var(${c});background:var(${c}-bg)`;
  }

export function verdictStyle(v) {
    const m={'STRONG HIRE':'--st-shortlist','HIRE':'--st-shortlist','HOLD':'--st-hold','BORDERLINE':'--st-hold','REJECT':'--st-rejected'};
    const c=m[v]||'--st-hold';
    return `font-size:11px;font-weight:800;letter-spacing:.04em;padding:5px 13px;border-radius:20px;white-space:nowrap;color:var(${c});background:var(${c}-bg)`;
  }

export function scoreColor(s) { return s>=7.5?'--st-shortlist':(s>=5?'--st-hold':'--st-rejected'); }

export function buildMonthGrid(year,month,eventDays) {
    const first=new Date(year,month,1);
    const startOffset=first.getDay();
    const daysInMonth=new Date(year,month+1,0).getDate();
    const today=new Date();
    const cells=[];
    for(let i=0;i<startOffset;i++) cells.push({blank:true,key:'b'+i,day:''});
    for(let d=1; d<=daysInMonth; d++){
      cells.push({blank:false,key:'d'+d,day:d,
        isToday: today.getFullYear()===year && today.getMonth()===month && today.getDate()===d,
        hasEvent: eventDays.includes(d)});
    }
    return cells;
  }

