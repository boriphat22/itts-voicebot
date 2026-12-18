import React from 'react';

export function BrandMark({ size = 44, className = '' }) {
  return (
    <img
      src="/itim-logo.webp"
      width={size}
      height={size}
      className={className}
      alt="โลโก้น้องไอติม"
      draggable="false"
      style={{ width: size, height: size, objectFit: 'contain', flex: '0 0 auto' }}
    />
  );
}

export function Brand({ size = 44, sub = 'AI VOICE · ITTS', tone = 'light' }) {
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

export function Veins({ color = '#FFFFFF', opacity = 0.12, className = '' }) {
  return (
    <svg className={'veins ' + className} viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice" aria-hidden="true" style={{ opacity }}>
      <g fill="none" stroke={color} strokeLinecap="round">
        <path d="M-40 620 C 160 540, 300 690, 520 610 S 900 430, 1240 520" strokeWidth="2.4" />
        <path d="M-40 160 C 140 230, 260 100, 430 150 S 760 260, 1240 130" strokeWidth="1.4" />
        <path d="M700 -20 C 740 120, 860 190, 900 330 S 1000 560, 1120 820" strokeWidth="2" />
      </g>
    </svg>
  );
}
