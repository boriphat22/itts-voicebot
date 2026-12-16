// โลโก้ ITTS Voicebot

import { useId } from 'react';

export function BrandMark({ size = 40 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden="true" role="img">
      <rect x="1" y="1" width="38" height="38" rx="12" fill="#402618" />
      <g fill="#DDB767">
        <rect x="9" y="17" width="3" height="6" rx="1.5" />
        <rect x="14.5" y="12" width="3" height="16" rx="1.5" />
        <rect x="20" y="9" width="3" height="22" rx="1.5" />
        <rect x="25.5" y="13" width="3" height="14" rx="1.5" />
        <rect x="31" y="17.5" width="3" height="5" rx="1.5" />
      </g>
      <rect x="1.5" y="1.5" width="37" height="37" rx="11.5" fill="none" stroke="#DAC79D" strokeOpacity="0.7" />
    </svg>
  );
}

export function Brand({ size = 40, sub = 'AI รับสาย · ITTS', tone = 'light' }) {
  return (
    <span className={'brand brand-' + tone}>
      <BrandMark size={size} />
      <span className="brand-text">
        <span className="brand-name">น้องไอติม</span>
        {sub && <span className="brand-sub">{sub}</span>}
      </span>
    </span>
  );
}

// ลายเส้นหินอ่อน วางทับพื้นหลัง (position: absolute)
export function Veins({ color = '#FFFFFF', opacity = 0.12, className = '' }) {
  return (
    <svg className={'veins ' + className} viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice" aria-hidden="true" style={{ opacity }}>
      <g fill="none" stroke={color} strokeLinecap="round">
        <path d="M-40 620 C 160 540, 300 690, 520 610 S 900 430, 1240 520" strokeWidth="2.4" />
        <path d="M-40 160 C 140 230, 260 100, 430 150 S 760 260, 1240 130" strokeWidth="1.4" />
        <path d="M700 -20 C 740 120, 860 190, 900 330 S 1000 560, 1120 820" strokeWidth="2" />
        <path d="M430 150 C 470 230, 560 250, 600 340 S 640 470, 700 520" strokeWidth="1" />
        <path d="M-40 380 C 90 350, 170 420, 260 400 S 380 330, 460 360" strokeWidth="0.9" />
        <path d="M900 330 C 960 330, 1020 290, 1100 300" strokeWidth="0.9" />
        <path d="M200 820 C 230 740, 300 700, 340 640" strokeWidth="1.2" />
      </g>
    </svg>
  );
}
