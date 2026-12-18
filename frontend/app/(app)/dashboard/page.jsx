'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useData } from '@/lib/store.jsx';
import { displayName, useAuth } from '@/lib/auth.jsx';
import { CustomerTag, StageBadge, StageTracker, StatCard, UsageRing } from '@/components/ui.jsx';
import { BrandMark, Veins } from '@/components/Brand.jsx';
import {
  AlertIcon, CheckIcon, ClockIcon, CopyIcon, DownloadIcon, KanbanIcon, PhoneIcon,
  RefreshIcon, SearchIcon, UserCheckIcon, UserPlusIcon, UsersIcon, XIcon,
} from '@/components/Icons.jsx';
import { formatPhone } from '@/lib/phone.js';
import {
  DAY_KEYS, DEFAULT_SCHEDULE, ENQUIRY_FIELDS, LINE_TEXT_LIMIT, MONTHLY_MINUTES, monthMinutesUsed, callerCompany, callerName, durationSec, formatDate,
  formatDuration, formatLongToday, formatTime, greeting, initialOf, isToday, needsFollowUp,
  bangkokDay,
} from '@/lib/format.js';
import { useWorkspacePrefs } from '@/lib/workspace.js';
import { isDemoMode } from '@/lib/supabase.js';

const FILTERS = [
  ['all', 'ทั้งหมด'],
  ['new', 'ลูกค้าใหม่'],
  ['existing', 'ลูกค้าเก่า'],
  ['failed', 'ส่งไม่สำเร็จ'],
];

const STAGE_TEXT = {
  received: 'กำลังถอดความ', transcribed: 'กำลังสรุป', summarized: 'รอส่งผล', sent: 'ส่งผลแล้ว', failed: 'ส่งไม่สำเร็จ',
};

// ---------- เวลาทำการ (อ่านจากหน้าตั้งค่า ถ้ายังไม่เคยตั้ง ใช้ จ.–ศ. 9:00–17:00) ----------
const toMin = (hhmm) => { const [h, m] = String(hhmm || '0:0').split(':').map(Number); return h * 60 + (m || 0); };

const BUCKETS = [
  { key: 'office', label: 'ในเวลาทำการ', color: '#BAD1BD' },
  { key: 'lunch', label: 'พักเที่ยง (12:00–13:00)', color: '#7BD086' },
  { key: 'after', label: 'ก่อนเปิด / หลังเลิกงาน', color: '#40B750' },
  { key: 'holiday', label: 'วันหยุด', color: '#276F31' },
];

function bucketOf(iso, schedule) {
  const d = new Date(iso);
  const day = schedule[DAY_KEYS[d.getDay()]];
  if (!day?.on) return 'holiday';
  const m = d.getHours() * 60 + d.getMinutes();
  if (m < toMin(day.open) || m >= toMin(day.close)) return 'after';
  if (m >= 12 * 60 && m < 13 * 60) return 'lunch';
  return 'office';
}

// ---------- ข้อความสรุปที่จะเด้งเข้ากลุ่ม LINE (รูปแบบเดียวกับ backend/src/lib/message.js) ----------
function lineHeader(call, lang) {
  const time = formatTime(call.started_at);
  const phone = formatPhone(call.caller_phone);
  if (lang === 'en') return `Call ${time} · ${call.customer_type === 'new' ? 'New customer' : 'Existing customer'} · ${phone}`;
  return `สายเข้า ${time} · ${call.customer_type === 'new' ? 'ลูกค้าใหม่' : 'ลูกค้าเก่า'} · ${phone}`;
}

function summaryParts(call, view) {
  const parts = [];
  if ((view === 'both' || view === 'th') && call.summary) parts.push({ lang: 'th', text: call.summary });
  if ((view === 'both' || view === 'en') && call.summary_en) parts.push({ lang: 'en', text: call.summary_en });
  return parts;
}

// ---------- กฎห้ามแจ้งราคาในสาย: หาจังหวะที่ลูกค้าถามราคาแล้วบอทส่งต่อให้ฝ่ายขาย ----------
const PRICE_ASK = /ราคา|เท่าไหร่|เท่าไร|ตารางเมตรละ|price|how much/i;
const PRICE_DEFLECT = /ใบเสนอราคา|แจ้งราคา|ฝ่ายขาย|เซลส์|quotation/i;

function priceGuardIndexes(transcript = []) {
  const marked = new Set();
  transcript.forEach((t, i) => {
    if (t.role !== 'customer' || !PRICE_ASK.test(t.text)) return;
    const reply = transcript.findIndex((r, j) => j > i && r.role === 'bot');
    if (reply > -1 && PRICE_DEFLECT.test(transcript[reply].text)) marked.add(reply);
  });
  return marked;
}

// ---------- CSV ----------
const csvCell = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;

function downloadCsv(filename, rows) {
  const csv = '﻿' + rows.map((r) => r.map(csvCell).join(',')).join('\r\n');
  const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}

// ชื่อทีม/ฝ่าย ไม่ต้องมีคำว่า "คุณ" นำหน้า
function greetingLine(name) {
  return /^(ฝ่ายขาย|ทีม)/.test(name) ? `${greeting()} · ${name}` : `${greeting()} คุณ${name}`;
}

export default function Dashboard() {
  const { calls, customers, loading, error, retryPush, reload } = useData();
  const { user } = useAuth();
  const [selectedId, setSelectedId] = useState(null);
  const [range, setRange] = useState('today');
  const [filter, setFilter] = useState('all');
  const [hoursFilter, setHoursFilter] = useState('all');
  const [query, setQuery] = useState('');
  const prefs = useWorkspacePrefs();
  const schedule = prefs?.schedule ?? DEFAULT_SCHEDULE;
  const lowMinutes = prefs?.lowMinutes ?? null;

  const customerById = useMemo(() => new Map(customers.map((c) => [c.id, c])), [customers]);
  const todayCalls = useMemo(() => calls.filter((c) => isToday(c.started_at)), [calls]);
  const base = range === 'today' ? todayCalls : calls;

  // ค้นหาจาก ชื่อ บริษัท เบอร์ หัวข้อ และคำในบทสรุป (ไทย/อังกฤษ)
  const searched = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return base;
    const qDigits = q.replace(/\D/g, '');
    return base.filter((c) => {
      const cust = customerById.get(c.customer_id);
      const text = [callerName(c, cust), callerCompany(c, cust), c.topic, c.summary, c.summary_en].join(' ').toLowerCase();
      const phoneDigits = formatPhone(c.caller_phone).replace(/\D/g, '');
      return text.includes(q) || (qDigits.length >= 3 && phoneDigits.includes(qDigits));
    });
  }, [base, query, customerById]);

  const hoursFiltered = useMemo(() => hoursFilter === 'all'
    ? searched
    : searched.filter((call) => bucketOf(call.started_at, schedule) === hoursFilter),
  [searched, hoursFilter, schedule]);

  const counts = useMemo(() => ({
    all: hoursFiltered.length,
    new: hoursFiltered.filter((c) => c.customer_type === 'new').length,
    existing: hoursFiltered.filter((c) => c.customer_type === 'existing').length,
    failed: hoursFiltered.filter(needsFollowUp).length,
  }), [hoursFiltered]);

  const list = useMemo(() => hoursFiltered.filter((c) => {
    if (filter === 'failed') return needsFollowUp(c);
    if (filter === 'all') return true;
    return c.customer_type === filter;
  }), [hoursFiltered, filter]);

  const stats = useMemo(() => {
    const totalSec = todayCalls.reduce((s, c) => s + durationSec(c), 0);
    const monthMin = monthMinutesUsed(calls);
    return {
      total: todayCalls.length,
      avg: todayCalls.length ? (totalSec / todayCalls.length / 60).toFixed(1) : '0',
      newCount: todayCalls.filter((c) => c.customer_type === 'new').length,
      oldCount: todayCalls.filter((c) => c.customer_type === 'existing').length,
      failed: todayCalls.filter(needsFollowUp).length,
      sent: todayCalls.filter((c) => c.stage === 'sent').length,
      working: todayCalls.filter((c) => ['received', 'transcribed', 'summarized'].includes(c.stage)).length,
      monthMin,
      left: Math.max(0, MONTHLY_MINUTES - monthMin),
    };
  }, [todayCalls, calls]);

  const hours = useMemo(() => {
    const count = Object.fromEntries(BUCKETS.map((b) => [b.key, 0]));
    for (const c of calls) count[bucketOf(c.started_at, schedule)] += 1;
    const total = calls.length;
    const outside = total - count.office;
    return { count, total, outside, max: Math.max(1, ...Object.values(count)) };
  }, [calls, schedule]);

  function exportCsv() {
    const header = ['วันที่', 'เวลา', 'ชื่อ', 'บริษัท', 'เบอร์โทร', 'ประเภทลูกค้า', 'หัวข้อ', 'สถานะ', 'ระยะเวลา', 'สรุป (ไทย)', 'Summary (English)', 'สาเหตุส่งไม่สำเร็จ'];
    const rows = list.map((c) => {
      const cust = customerById.get(c.customer_id);
      return [
        formatDate(c.started_at), formatTime(c.started_at), callerName(c, cust), callerCompany(c, cust),
        formatPhone(c.caller_phone), c.customer_type === 'new' ? 'ลูกค้าใหม่' : 'ลูกค้าเก่า', c.topic || '',
        STAGE_TEXT[c.stage] || c.stage, formatDuration(durationSec(c)), c.summary || '', c.summary_en || '', c.line_error || '',
      ];
    });
    const stamp = new Date().toISOString().slice(0, 10);
    downloadCsv(`call-history-${stamp}.csv`, [header, ...rows]);
  }

  const selected = calls.find((c) => c.id === selectedId) || null;

  return (
    <main className="main dashboard-main">
      <header className="page-header">
        <div className="page-title">
          <span className="eyebrow">{formatLongToday()}</span>
          <h1>{greetingLine(displayName(user))}</h1>
        </div>
        <div className="actions dashboard-header-actions">
          <button type="button" className="btn btn-outline dashboard-refresh" onClick={() => reload()} disabled={loading || isDemoMode} title={isDemoMode ? "ข้อมูลตัวอย่างไม่ต้องรีเฟรชจากเซิร์ฟเวอร์" : "ดึงข้อมูลล่าสุดจากระบบ"}>
            <RefreshIcon />{loading ? 'กำลังอัปเดต…' : isDemoMode ? 'ข้อมูลตัวอย่าง' : 'รีเฟรชข้อมูล'}
          </button>
          <Link href="/pipeline" className="btn btn-matcha"><KanbanIcon />ดูสถานะงาน</Link>
        </div>
      </header>

      {error && <div className="alert">โหลดข้อมูลไม่สำเร็จ: {error}</div>}
      {lowMinutes !== null && lowMinutes > 0 && !loading && stats.left <= lowMinutes && (
        <div className="alert" role="alert">
          {stats.left === 0
            ? `นาทีของเดือนนี้หมดแล้ว (${MONTHLY_MINUTES.toLocaleString('th-TH')} นาที) บอทจะรับสายไม่ได้จนกว่าจะเติมนาที`
            : `นาทีใกล้หมด เหลือ ${stats.left} นาที จาก ${MONTHLY_MINUTES.toLocaleString('th-TH')} นาที (แจ้งเตือนเมื่อเหลือไม่เกิน ${lowMinutes} นาที)`}
        </div>
      )}

      <section className="hero-banner itts-matcha-flow" aria-label="สถานะน้องไอติม">
        <div className="hero-left">
          <span className="hero-bot"><BrandMark size={56} /></span>
          <div className="hero-copy">
            <span className="live">น้องไอติม · AI Voice Assistant</span>
            <h2>ผู้ช่วยสื่อสารธุรกิจของคุณ</h2>
            <p className="dashboard-hero-caption">วันนี้น้องไอติมรับสายแล้ว <strong>{stats.total} สาย</strong> พร้อมสรุปผลและส่งข้อมูลให้ทีมแบบเรียลไทม์</p>
            <p>
              ส่งผลแล้ว <strong>{stats.sent} สาย</strong>
              {stats.working > 0 && <> · กำลังประมวลผล <strong>{stats.working} สาย</strong></>}
              {stats.failed > 0 && <> · ส่งไม่สำเร็จ <strong className="text-fail">{stats.failed} สาย</strong></>}
            </p>
          </div>
        </div>
        <div className="usage">
          <UsageRing used={stats.monthMin} total={MONTHLY_MINUTES} />
          <div className="usage-text">
            <span className="label">นาทีคงเหลือเดือนนี้</span>
            <span className="value">{stats.left.toLocaleString('th-TH')} <small>นาที</small></span>
            <span className="label">ใช้ไป {stats.monthMin.toLocaleString('th-TH')} จาก {MONTHLY_MINUTES.toLocaleString('th-TH')} นาที</span>
          </div>
        </div>
        <div className="dashboard-hero-links">
          <Link href="/ai-agent">ตั้งค่าน้องไอติม <span aria-hidden="true">↗</span></Link>
          <Link href="/customers">จัดการรายชื่อลูกค้า <span aria-hidden="true">↗</span></Link>
        </div>
      </section>

      <section className="stat-grid" aria-label="สรุปตัวเลขวันนี้">
        <StatCard label="สายทั้งหมดวันนี้" value={stats.total} sub={`เฉลี่ย ${stats.avg} นาทีต่อสาย`} icon={<PhoneIcon />} />
        <StatCard label="ลูกค้าใหม่" value={stats.newCount} tone="new" sub="เบอร์ที่ไม่อยู่ในรายชื่อ" icon={<UserPlusIcon />} />
        <StatCard label="ลูกค้าเก่า" value={stats.oldCount} tone="old" sub="จำได้จากเบอร์โทร" icon={<UserCheckIcon />} />
        <StatCard label="ส่งไม่สำเร็จ" value={stats.failed} tone="fail" sub="ดูสาเหตุได้ที่สถานะงาน" icon={<AlertIcon />} />
        <StatCard label="ลูกค้าในระบบ" value={customers.length.toLocaleString('th-TH')} sub="รายชื่อในฐานข้อมูล CRM" icon={<UsersIcon />} />
      </section>

      <section className="dashboard-analytics" aria-label="วิเคราะห์การรับสาย">
        <div className="dashboard-analytics-intro">
          <div><span className="section-label">CALL ANALYTICS</span><h2>ภาพรวมการให้บริการ</h2></div>
          <p>ติดตามช่วงเวลาที่ลูกค้าโทรเข้าและแนวโน้มจำนวนสายย้อนหลัง</p>
        </div>
        <div className="dashboard-analytics-grid">
          <HoursCard hours={hours} selected={hoursFilter} onSelect={setHoursFilter} />
          {!loading && <Insights calls={calls} />}
        </div>
      </section>

      <div>
        <section className="card call-list dashboard-call-list" aria-label="รายการสาย">
          <div className="card-head">
            <div><span className="section-label">CALL HISTORY</span><h2>ประวัติการติดต่อ</h2><p className="dashboard-section-sub">ค้นหา ตรวจสอบ และส่งออกข้อมูลการสนทนากับลูกค้า</p></div>
            <div className="pills" role="group" aria-label="ช่วงเวลา">
              <button type="button" className={'pill' + (range === 'today' ? ' active' : '')} aria-pressed={range === 'today'} onClick={() => setRange('today')}>วันนี้</button>
              <button type="button" className={'pill' + (range === 'month' ? ' active' : '')} aria-pressed={range === 'month'} onClick={() => setRange('month')}>ทั้งหมด</button>
            </div>
          </div>
          <div className="toolbar call-search-toolbar">
            <label className="search" style={{ maxWidth: 'none' }}>
              <SearchIcon />
              <span className="sr-only">ค้นหาสาย</span>
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="ค้นหาชื่อ บริษัท เบอร์ หัวข้อ หรือคำในสรุป"
              />
            </label>
            <button type="button" className="btn btn-outline" onClick={exportCsv} disabled={list.length === 0}>
              <DownloadIcon />ดาวน์โหลดประวัติสาย (CSV)
            </button>
          </div>
          <div className="toolbar call-filter-toolbar">
            <div className="call-filter-heading">
              <strong>กรองตามสถานะ</strong>
              <span>เลือกหมวดหมู่เพื่อดูประวัติที่ต้องการ</span>
            </div>
            <div className="pills" role="group" aria-label="ตัวกรอง">
              {FILTERS.map(([key, label]) => (
                <button key={key} type="button" className={'pill' + (filter === key ? ' active' : '')} aria-pressed={filter === key} onClick={() => setFilter(key)}>
                  {label}<span className="count">{counts[key]}</span>
                </button>
              ))}
            </div>
          </div>
          {loading ? (
            <p className="empty">กำลังโหลด…</p>
          ) : list.length === 0 ? (
            <p className="empty">{query ? `ไม่พบสายที่ตรงกับ "${query}"` : 'ไม่มีสายในหมวดนี้'}</p>
          ) : (
            <ul className="rows">
              {list.map((c) => {
                const cust = customerById.get(c.customer_id);
                const name = callerName(c, cust);
                return (
                  <li key={c.id}>
                    <button type="button" className="call-row" aria-haspopup="dialog" onClick={() => setSelectedId(c.id)}>
                      <span className={'avatar ' + (c.customer_type === 'new' ? 'avatar-new' : 'avatar-old')} aria-hidden="true">{initialOf(name)}</span>
                      <span className="call-main">
                        <span className="call-line1">
                          <span className="call-name">{name}</span>
                          <span className="call-company">{callerCompany(c, cust)}</span>
                        </span>
                        <span className="call-line2">
                          <CustomerTag type={c.customer_type} />
                          {c.topic && <span className="chip">{c.topic}</span>}
                        </span>
                      </span>
                      <span className="call-side">
                        <span className="call-time">{isToday(c.started_at) ? '' : `${formatDate(c.started_at)} · `}{formatTime(c.started_at)} น.</span>
                        <StageBadge stage={c.stage} />
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </section>

        {selected && (
          <CallDetail
            key={selected.id}
            call={selected}
            customer={customerById.get(selected.customer_id)}
            onRetry={() => retryPush(selected.id)}
            onClose={() => setSelectedId(null)}
          />
        )}
      </div>
    </main>
  );
}

// กราฟแท่ง: สายที่เข้ามาในเวลาทำการ เทียบกับนอกเวลา (พนักงานไม่ได้เฝ้าโทรศัพท์ตลอดเวลา)
// ภาพรวม: สาย 7 วันล่าสุด
const TH_DAYS = ['อา.', 'จ.', 'อ.', 'พ.', 'พฤ.', 'ศ.', 'ส.'];

function Insights({ calls }) {
  const month = bangkokDay().slice(0, 7);
  const monthCalls = calls.filter((call) => call.started_at && bangkokDay(Date.parse(call.started_at)).startsWith(month));
  const days = Array.from({ length: 7 }, (_, i) => {
    const time = Date.now() - (6 - i) * 86400000;
    const key = bangkokDay(time);
    const date = new Date(time + 7 * 3600000);
    return { key, label: i === 6 ? 'วันนี้' : TH_DAYS[date.getUTCDay()], count: calls.filter((call) => call.started_at && bangkokDay(Date.parse(call.started_at)) === key).length };
  });
  const peak = Math.max(1, ...days.map((day) => day.count));
  const week = days.reduce((sum, day) => sum + day.count, 0);
  const newCustomers = monthCalls.filter((call) => call.customer_type === 'new').length;

  return (
    <section className="insights" aria-label="ภาพรวมเดือนนี้">
      <div className="card insight-card dashboard-week-card">
        <div className="insight-head"><h3>สาย 7 วันล่าสุด</h3><span className="hint">{week} สาย</span></div>
        <div className="week-bars" role="img" aria-label={days.map((day) => `${day.label} ${day.count} สาย`).join(', ')}>
          {days.map((day) => (
            <div key={day.key} className={'week-bar' + (day.label === 'วันนี้' ? ' today' : '')}>
              <span className="week-count">{day.count || ''}</span>
              <span className="week-fill" style={{ height: `${Math.max(4, (day.count / peak) * 100)}%` }} />
              <span className="week-label">{day.label}</span>
            </div>
          ))}
        </div>
        <p className="hint">เดือนนี้ลูกค้าใหม่ {newCustomers} สาย จากทั้งหมด {monthCalls.length} สาย</p>
      </div>
    </section>
  );
}

function HoursCard({ hours, selected, onSelect }) {
  const pct = hours.total ? Math.round((hours.outside / hours.total) * 100) : 0;
  const radius = 66;
  const circumference = 2 * Math.PI * radius;
  let offset = 0;
  const segments = BUCKETS.map((bucket) => {
    const value = hours.total ? hours.count[bucket.key] / hours.total : 0;
    const segment = { ...bucket, value, length: circumference * value, offset };
    offset += segment.length;
    return segment;
  });
  const selectedLabel = selected === 'all' ? 'ทุกช่วงเวลา' : BUCKETS.find((bucket) => bucket.key === selected)?.label;

  return (
    <section className="card dashboard-hours-card" aria-labelledby="hours-title">
      <div className="hours-chart-layout">
        <div className="hours-donut-wrap">
          <svg className="hours-donut" viewBox="0 0 168 168" role="group" aria-label={BUCKETS.map((b) => `${b.label} ${hours.count[b.key]} สาย`).join(', ')}>
            <circle cx="84" cy="84" r={radius} fill="none" stroke="#E8F0E5" strokeWidth="18" />
            {segments.map((segment) => (
              <circle
                key={segment.key}
                className={'hours-donut-segment' + (selected === segment.key ? ' selected' : '') + (selected !== 'all' && selected !== segment.key ? ' muted' : '')}
                cx="84" cy="84" r={radius} fill="none" stroke={segment.color} strokeWidth={selected === segment.key ? 22 : 18}
                strokeDasharray={`${segment.length} ${circumference - segment.length}`}
                strokeDashoffset={-segment.offset}
                transform="rotate(-90 84 84)"
                tabIndex={0}
                role="button"
                aria-label={`กรอง ${segment.label} ${hours.count[segment.key]} สาย`}
                aria-pressed={selected === segment.key}
                onClick={() => onSelect(selected === segment.key ? 'all' : segment.key)}
                onKeyDown={(event) => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); onSelect(selected === segment.key ? 'all' : segment.key); } }}
              />
            ))}
            <text x="84" y="76" textAnchor="middle" dominantBaseline="middle" className="hours-donut-value">{hours.total}</text>
            <text x="84" y="96" textAnchor="middle" dominantBaseline="middle" className="hours-donut-caption">สายทั้งหมด</text>
          </svg>
          <div className="hours-donut-center-note">{selectedLabel}</div>
        </div>
        <div className="hours-chart-details">
          <div className="hours-card-heading">
            <span className="section-label">CALL TIME ANALYSIS</span>
            <h2 id="hours-title">ช่วงเวลาที่ลูกค้าโทรเข้า</h2>
            <p>เลือกส่วนของกราฟเพื่อกรองประวัติการโทรด้านล่าง</p>
          </div>
          <div className="hours-outside-summary">
            <span>นอกเวลาทำการ</span>
            <strong>{hours.outside} จาก {hours.total} สาย <em>({pct}%)</em></strong>
          </div>
          <div className="hours-chart-legend" role="group" aria-label="กรองตามช่วงเวลาที่โทรเข้า">
            <button type="button" className={'hours-legend-item' + (selected === 'all' ? ' active' : '')} aria-pressed={selected === 'all'} onClick={() => onSelect('all')}>
              <span className="hours-legend-dot all" /><span>ทุกช่วงเวลา</span><strong>{hours.total}</strong>
            </button>
            {segments.map((segment) => (
              <button key={segment.key} type="button" className={'hours-legend-item' + (selected === segment.key ? ' active' : '')} aria-pressed={selected === segment.key} onClick={() => onSelect(selected === segment.key ? 'all' : segment.key)}>
                <span className="hours-legend-dot" style={{ background: segment.color }} /><span>{segment.label}</span><strong>{hours.count[segment.key]}</strong>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function CallDetail({ call, customer, onRetry, onClose }) {
  const [closing, setClosing] = useState(false);
  function close() {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return onClose();
    setClosing(true);
    setTimeout(onClose, 160);
  }
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') close(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  const hasTh = Boolean(call.summary);
  const hasEn = Boolean(call.summary_en);
  const [view, setView] = useState(hasTh && hasEn ? 'both' : hasEn ? 'en' : 'th');
  const [showLine, setShowLine] = useState(false);
  const [copied, setCopied] = useState('');

  const parts = summaryParts(call, view);
  const summaryText = parts.map((p) => p.text).join('\n\n');
  const lineText = parts.map((p) => `${lineHeader(call, p.lang)}\n${p.text}`).join('\n\n');
  const guarded = useMemo(() => priceGuardIndexes(call.transcript), [call.transcript]);
  const tags = call.enquiry ? ENQUIRY_FIELDS.filter(([k]) => call.enquiry[k]) : [];

  async function copy(text, which) {
    if (await copyText(text)) {
      setCopied(which);
      setTimeout(() => setCopied(''), 1500);
    }
  }

  const stagger = (i) => ({ '--i': i });

  return (
    <div className={'modal-backdrop' + (closing ? ' closing' : '')} onClick={close}>
    <section className="modal card detail detail-modal" role="dialog" aria-modal="true" aria-labelledby="call-detail-title" onClick={(e) => e.stopPropagation()}>
      <header className="detail-hero">
        <Veins color="#7AA680" opacity={0.35} />
        <div className="detail-title">
          <div className="detail-title-row">
            <h2 id="call-detail-title">{callerName(call, customer)}</h2>
            <CustomerTag type={call.customer_type} />
            {call.topic && <span className="chip">{call.topic}</span>}
          </div>
          <div className="detail-meta">
            {callerCompany(call, customer) && <span>{callerCompany(call, customer)}</span>}
            <span><PhoneIcon width={14} height={14} />{formatPhone(call.caller_phone)}</span>
            <span><ClockIcon width={14} height={14} />{isToday(call.started_at) ? '' : `${formatDate(call.started_at)} · `}{formatTime(call.started_at)} น. · {formatDuration(durationSec(call))}</span>
          </div>
        </div>
        <button type="button" className="icon-btn detail-close" aria-label="ปิดรายละเอียดสาย" onClick={close}><XIcon /></button>
      </header>

      <div className="detail-columns">
        <div className="detail-info">
          <div className="detail-block" style={stagger(0)}><StageTracker stage={call.stage} /></div>

          {call.stage === 'failed' && (
            <div className="fail-box detail-block" role="status" style={stagger(1)}>
              <AlertIcon />
              <div>
                <strong>ส่งผลไม่สำเร็จ</strong>
                <p>{call.line_error}</p>
              </div>
              <button type="button" className="btn btn-outline btn-sm" onClick={onRetry}><RefreshIcon />ส่งใหม่</button>
            </div>
          )}

          {tags.length > 0 && (
            <section className="detail-block" style={stagger(2)} aria-labelledby="enquiry-title">
              <span id="enquiry-title" className="section-label">ข้อมูลที่ลูกค้าให้ไว้</span>
              <dl className="enquiry-grid">
                {tags.map(([k, label]) => (
                  <div key={k}><dt>{label}</dt><dd>{call.enquiry[k]}</dd></div>
                ))}
              </dl>
            </section>
          )}

          <section className="detail-block" style={stagger(3)} aria-labelledby="summary-title">
            <div className="block-head">
              <span id="summary-title" className="section-label">สรุปจากน้องไอติม</span>
              {(hasTh || hasEn) && (
                <div className="segmented segmented-sm" role="group" aria-label="ภาษาของสรุป">
                  <button type="button" aria-pressed={view === 'both'} onClick={() => setView('both')} disabled={!hasTh || !hasEn}>2 ภาษา</button>
                  <button type="button" aria-pressed={view === 'th'} onClick={() => setView('th')} disabled={!hasTh}>TH</button>
                  <button type="button" aria-pressed={view === 'en'} onClick={() => setView('en')} disabled={!hasEn}>EN</button>
                </div>
              )}
            </div>
            {hasTh || hasEn ? (
              <>
                {parts.map((p) => <p key={p.lang} className="summary detail-summary" lang={p.lang}>{p.text}</p>)}
                {view !== 'th' && !hasEn && <p className="hint">สายนี้ยังไม่มีสรุปภาษาอังกฤษ</p>}
                <div className="quick-row">
                  <button type="button" className="btn btn-outline btn-sm" onClick={() => copy(summaryText, 'summary')}>
                    {copied === 'summary' ? <><CheckIcon width={16} height={16} />คัดลอกแล้ว</> : <><CopyIcon width={16} height={16} />คัดลอกสรุป</>}
                  </button>
                  <button type="button" className={'btn btn-sm ' + (showLine ? 'btn-dark' : 'btn-outline')} aria-pressed={showLine} onClick={() => setShowLine((v) => !v)}>
                    ดูสรุปที่บันทึกลง CRM
                  </button>
                </div>
                {showLine && (
                  <div className="line-preview detail-line" aria-label="สรุปที่บันทึกลง CRM">
                    <div className="line-bubble">{lineText}</div>
                  </div>
                )}
              </>
            ) : <p className="summary pending">กำลังสรุปบทสนทนา…</p>}
          </section>
        </div>

        <section className="detail-transcript detail-block" style={stagger(2)} aria-labelledby="transcript-title">
          <div className="block-head">
            <span id="transcript-title" className="section-label">บทสนทนา</span>
            {call.transcript?.length > 0 && <span className="hint">{call.transcript.length} ประโยค</span>}
          </div>
          {call.transcript?.length > 0 ? (
            <div className="transcript detail-transcript-scroll" tabIndex={0} aria-label="บทสนทนาทั้งหมด เลื่อนดูได้">
              {call.transcript.map((t, i) => (
                <div key={i} className={'bubble-wrap ' + (t.role === 'bot' ? 'bot' : 'customer')}>
                  <span className="bubble-who">{t.role === 'bot' ? 'น้องไอติม' : 'ลูกค้า'}</span>
                  <span className="bubble">{t.text}</span>
                  {guarded.has(i) && <PriceGuardBadge />}
                </div>
              ))}
            </div>
          ) : <p className="hint detail-empty">ยังไม่มีบทสนทนา</p>}
        </section>
      </div>

      <footer className="detail-foot">
        <StageBadge stage={call.stage} />
        {call.caller_phone !== 'preview' && <a className="btn btn-dark" href={`tel:${call.caller_phone}`}><PhoneIcon />โทรกลับลูกค้า</a>}
      </footer>
    </section>
    </div>
  );
}

// ป้ายแจ้งเตือน: บอทไม่แจ้งราคาในสาย ส่งต่อให้ฝ่ายขายทำใบเสนอราคา
function PriceGuardBadge() {
  return (
    <span
      style={{
        display: 'inline-flex', alignItems: 'center', gap: 6, marginTop: 2, padding: '3px 10px', borderRadius: 999,
        background: 'var(--matcha-soft)', color: 'var(--matcha-ink)', border: '1px solid #ABE1B2', fontSize: 12, fontWeight: 600,
      }}
    >
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" />
        <path d="M9 12l2 2 4-4" />
      </svg>
      ปฏิเสธแจ้งราคาในสายตามกติกา
    </span>
  );
}
