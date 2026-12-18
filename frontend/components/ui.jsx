import { STAGES, stageIndex } from '@/lib/format.js';
import { CheckIcon } from './Icons.jsx';

export function CustomerTag({ type }) {
  const isNew = type === 'new';
  return <span className={'tag ' + (isNew ? 'tag-new' : 'tag-old')}>{isNew ? 'ลูกค้าใหม่' : 'ลูกค้าเก่า'}</span>;
}

const STAGE_LABEL = {
  received: ['busy', 'กำลังถอดความ'],
  transcribed: ['busy', 'กำลังสรุป'],
  summarized: ['busy', 'รอส่งผล'],
  sent: ['ok', 'ส่งผลแล้ว'],
  failed: ['fail', 'ส่งไม่สำเร็จ'],
};

export function StageBadge({ stage }) {
  const [tone, label] = STAGE_LABEL[stage] || STAGE_LABEL.received;
  return (
    <span className={'stage-badge ' + tone}>
      <span className="dot" />
      {label}
    </span>
  );
}

// แถบขั้นตอน: รับสาย → ถอดความ → สรุป → ส่งผล
export function StageTracker({ stage }) {
  const idx = stageIndex(stage);
  const failed = stage === 'failed';
  return (
    <ol className="tracker" aria-label="ขั้นตอนของสายนี้">
      {STAGES.map(([key, label], i) => {
        const done = i < idx || (i === idx && stage === 'sent');
        const isFail = failed && i === 3;
        const current = !done && !isFail && i === idx;
        const cls = isFail ? 'fail' : done ? 'done' : current ? 'current' : '';
        return (
          <li key={key} className={'tracker-step ' + cls}>
            <span className="tracker-dot">{done ? <CheckIcon width={12} height={12} /> : isFail ? '!' : i + 1}</span>
            <span className="tracker-label">{label}</span>
          </li>
        );
      })}
    </ol>
  );
}

export function StatCard({ label, value, unit, sub, tone, icon }) {
  return (
    <div className="card stat">
      <div className="stat-top">
        <span className="stat-label">{label}</span>
        {icon && <span className={'stat-icon' + (tone ? ' tone-' + tone : '')}>{icon}</span>}
      </div>
      <span className="stat-value">
        {value}
        {unit && <span className="stat-unit"> {unit}</span>}
      </span>
      {sub && <span className="stat-sub">{sub}</span>}
    </div>
  );
}

export function UsageRing({ used, total, label }) {
  const r = 34;
  const c = 2 * Math.PI * r;
  const pct = Math.min(1, total ? used / total : 0);
  return (
    <div className="usage-ring" role="img" aria-label={`ใช้ไป ${used} จาก ${total} นาที`}>
      <svg width="84" height="84" viewBox="0 0 84 84" aria-hidden="true">
        <defs><linearGradient id="usage-ring-matcha" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stopColor="#A9C99F" /><stop offset="52%" stopColor="#6F9D70" /><stop offset="100%" stopColor="#315C3A" /></linearGradient></defs>
        <circle cx="42" cy="42" r={r} stroke="#E4EEE1" strokeWidth="8" fill="none" />
        <circle cx="42" cy="42" r={r} stroke="url(#usage-ring-matcha)" strokeWidth="8" fill="none" strokeLinecap="round" strokeDasharray={`${c * pct} ${c}`} />
      </svg>
      <span>{label ?? `${Math.round(pct * 100)}%`}</span>
    </div>
  );
}
