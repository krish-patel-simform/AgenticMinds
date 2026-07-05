import React, { useRef, useState } from 'react';
import { sx } from '../lib/style.js';
import { getPipelineStages, seedPipeline } from '../data/mockData.js';
import { scoreColor } from '../lib/helpers.js';

const STAGES = getPipelineStages();
const STAGE_ACCENT = ['var(--st-applied)', 'var(--st-screening)', 'var(--st-interview)', 'var(--primary)', 'var(--st-review)', 'var(--c5)', 'var(--c6)', 'var(--accent)', 'var(--st-shortlist)', 'var(--st-rejected)'];

// props: { toast } — TODO: replace seedPipeline()/local state with a real
// GET /api/pipeline + PATCH /api/candidates/:id/stage on drop.
export default function Pipeline({ toast }) {
  const [cards, setCards] = useState(seedPipeline);
  const dragId = useRef(null);

  const dragStart = (id) => () => { dragId.current = id; };
  const allowDrop = (e) => e.preventDefault();
  const dropOn = (stage) => (e) => {
    e.preventDefault();
    const id = dragId.current;
    if (!id) return;
    setCards((cs) => {
      const card = cs.find((c) => c.id === id);
      if (!card || card.stage === stage) return cs;
      toast('🗂️', 'Stage updated', card.name + ' → ' + stage);
      return cs.map((c) => (c.id === id ? { ...c, stage } : c));
    });
    dragId.current = null;
  };

  const pipelineColumns = STAGES.map((s, i) => {
    const stageCards = cards.filter((c) => c.stage === s).map((c) => ({
      ...c,
      scoreTxt: c.score != null ? c.score.toFixed(1) : null,
      scoreColor: c.score != null ? `var(${scoreColor(c.score)})` : 'var(--subtle)',
      accent: STAGE_ACCENT[i],
      dragStart: dragStart(c.id),
    }));
    return { name: s, accent: STAGE_ACCENT[i], count: stageCards.length, cards: stageCards, onDrop: dropOn(s), onDragOver: allowDrop };
  });

  return (
<div className="sr-page">
  <div style={sx(`display:flex;align-items:flex-start;justify-content:space-between;margin-bottom:18px`)}>
    <div><h1 style={sx(`font-size:23px;font-weight:800;letter-spacing:-.03em;color:var(--text)`)}>Hiring Pipeline</h1><p style={sx(`font-size:13.5px;color:var(--muted);margin-top:3px`)}>Drag candidates between stages</p></div>
  </div>
  <div style={sx(`display:flex;gap:14px;overflow-x:auto;padding-bottom:12px`)}>
    {(pipelineColumns||[]).map((col, $index) => (
<React.Fragment key={$index}>

      <div onDragOver={col.onDragOver} onDrop={col.onDrop} style={sx(`width:250px;flex-shrink:0;background:var(--surface-2);border:1px solid var(--border);border-radius:14px;padding:12px;min-height:520px`)}>
        <div style={sx(`display:flex;align-items:center;gap:8px;padding:4px 6px 12px;border-bottom:2px solid ${col.accent};margin-bottom:10px`)}>
          <span style={sx(`width:8px;height:8px;border-radius:50%;background:${col.accent}`)}></span>
          <span style={sx(`font-size:12.5px;font-weight:800;color:var(--text)`)}>{col.name}</span>
          <span className="sr-mono" style={sx(`margin-left:auto;font-size:11px;font-weight:700;color:var(--muted);background:var(--surface);padding:1px 8px;border-radius:20px`)}>{col.count}</span>
        </div>
        <div style={sx(`display:flex;flex-direction:column;gap:9px`)}>
          {(col.cards||[]).map((c, $index) => (
<React.Fragment key={$index}>

            <div draggable="true" onDragStart={c.dragStart} style={sx(`background:var(--surface);border:1px solid var(--border);border-left:3px solid ${c.accent};border-radius:10px;padding:11px 12px;cursor:grab;box-shadow:var(--shadow)`)} data-hz="28">
              <div style={sx(`font-size:12.5px;font-weight:700;color:var(--text)`)}>{c.name}</div>
              <div style={sx(`font-size:10.5px;color:var(--muted);margin-top:2px;margin-bottom:7px`)}>{c.role}</div>
              {Boolean(c.scoreTxt) && (
<React.Fragment>

              <span className="sr-mono" style={sx(`font-size:11px;font-weight:800;color:${c.scoreColor};background:var(--surface-3);padding:2px 8px;border-radius:6px`)}>{c.scoreTxt}</span>
              
</React.Fragment>
)}

            </div>
          
</React.Fragment>
))}

        </div>
      </div>
    
</React.Fragment>
))}

  </div>
</div>
  );
}
