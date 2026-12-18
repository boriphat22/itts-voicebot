'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { GemIcon, GridIcon, KanbanIcon, LogoutIcon, SettingsIcon, UsersIcon } from './Icons.jsx';
import { Brand } from './Brand.jsx';
import { displayName, useAuth } from '@/lib/auth.jsx';
import { useData } from '@/lib/store.jsx';

export const APP_LINKS = [
  { href: '/dashboard', label: 'Dashboard', caption: 'ภาพรวมระบบ', icon: GridIcon },
  { href: '/pipeline', label: 'สถานะงาน', caption: 'ติดตามการรับสาย', icon: KanbanIcon },
  { href: '/customers', label: 'รายชื่อสมาชิก', caption: 'ฐานข้อมูลลูกค้า', icon: UsersIcon },
  { href: '/products', label: 'ข้อมูลที่บอทตอบ', caption: 'คลังความรู้', icon: GemIcon },
  { href: '/settings', label: 'ตั้งค่า', caption: 'จัดการ workspace', icon: SettingsIcon },
];

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const { user, signOut } = useAuth();
  const { calls = [], customers = [] } = useData();
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [preferenceLoaded, setPreferenceLoaded] = useState(false);

  useEffect(() => {
    const saved = window.localStorage.getItem('nong-hin-on-sidebar-collapsed');
    if (saved !== null) setIsCollapsed(saved === 'true');
    setPreferenceLoaded(true);
  }, []);

  useEffect(() => {
    if (preferenceLoaded) window.localStorage.setItem('nong-hin-on-sidebar-collapsed', String(isCollapsed));
  }, [isCollapsed, preferenceLoaded]);

  const failedCalls = calls.filter((call) => call.stage === 'failed').length;
  const activeCalls = calls.filter((call) => ['received', 'transcribed', 'summarized'].includes(call.stage)).length;
  const badges = { '/pipeline': failedCalls || activeCalls, '/customers': customers.length };

  async function logout() {
    await signOut();
    router.replace('/');
  }

  return (
    <nav className={'sidebar itts-sidebar' + (isCollapsed ? ' collapsed' : '')} aria-label="เมนูหลัก">
      <style jsx global>{`
        .itts-sidebar {
          position:sticky;top:0;align-self:flex-start;isolation:isolate;overflow:hidden;
          display:flex;flex-direction:column;gap:22px;height:100vh;flex:0 0 276px;width:276px;max-width:276px;min-width:276px;
          padding:20px 16px 16px;color:#294B30;background:linear-gradient(155deg,#FFFFFF 0%,#F7FBF5 48%,#EDF5EA 100%);
          border-right:1px solid rgba(108,151,103,.16);box-shadow:10px 0 36px rgba(43,83,47,.055);
          transition:width .32s cubic-bezier(.2,.75,.25,1),flex-basis .32s cubic-bezier(.2,.75,.25,1),padding .28s ease;
        }
        .itts-sidebar::before{content:'';position:absolute;z-index:-2;inset:-8%;pointer-events:none;background-image:radial-gradient(ellipse 62% 48% at 8% 4%,rgba(183,214,174,.42),transparent 72%),radial-gradient(ellipse 56% 54% at 100% 90%,rgba(211,231,204,.58),transparent 72%),linear-gradient(125deg,#FFFFFF,#F5FAF2 52%,#EAF3E7);background-size:220% 100%,cover,cover;background-position:0% 50%,center,center;animation:lpHeroITIMDrift 42s ease-in-out infinite alternate;will-change:background-position,transform}
        .itts-sidebar::after{content:'';position:absolute;z-index:-1;inset:-16%;pointer-events:none;opacity:.45;mix-blend-mode:multiply;background:radial-gradient(ellipse at 55% 0%,rgba(117,164,112,.11),transparent 42%),linear-gradient(112deg,transparent 34%,rgba(184,211,176,.18) 49%,rgba(255,255,255,.55) 54%,transparent 68%);animation:lpHeromatchaFlow 19s ease-in-out infinite alternate}
        .itts-sidebar>*{position:relative;z-index:1}
        .itts-sidebar .side-brand{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:3px 2px 17px;border-bottom:1px solid rgba(91,139,88,.16)}
        .itts-sidebar .brand-link{min-width:0;text-decoration:none}
        .itts-sidebar .brand{gap:10px;color:#23452A}
        .itts-sidebar .brand-name{font-family:var(--font);font-size:18px;font-weight:800;letter-spacing:-.03em}
        .itts-sidebar .brand-sub{font-size:9px;font-weight:800;letter-spacing:.13em;color:#789178}
        .itts-sidebar .brand-link .brand>img{width:42px!important;height:42px!important}
        .itts-sidebar .collapse-toggle{display:grid;place-items:center;width:34px;height:34px;flex:0 0 34px;border:1px solid rgba(105,151,99,.2);border-radius:11px;color:#4A7C53;background:rgba(255,255,255,.72);box-shadow:0 4px 12px rgba(45,88,48,.06);cursor:pointer;transition:all .2s ease}
        .itts-sidebar .collapse-toggle:hover{background:#EAF4E7;border-color:#A8C7A2;transform:translateY(-1px)}
        .itts-sidebar .collapse-toggle svg{transition:transform .28s ease}
        .itts-sidebar .side-section-label{display:flex;align-items:center;justify-content:space-between;padding:0 9px;margin:0 0 9px;color:#8A9D87;font-size:10px;font-weight:800;letter-spacing:.14em;text-transform:uppercase}
        .itts-sidebar .side-section-label span:last-child{font-size:9px;letter-spacing:.04em;color:#A3B4A0}
        .itts-sidebar .nav-list{display:flex;flex-direction:column;gap:6px}
        .itts-sidebar .nav-link{position:relative;display:flex;align-items:center;gap:12px;min-height:58px;padding:8px 10px;border:1px solid transparent;border-radius:15px;color:#647C65;text-decoration:none;transition:background .2s,border-color .2s,color .2s,transform .2s,box-shadow .2s}
        .itts-sidebar .nav-link:hover{background:rgba(255,255,255,.78);border-color:rgba(137,174,130,.2);color:#315D39;transform:translateX(2px)}
        .itts-sidebar .nav-link.active{color:#244C2B;background:linear-gradient(115deg,rgba(220,239,216,.96),rgba(244,249,241,.92) 58%,rgba(255,255,255,.9));border-color:rgba(115,163,107,.3);box-shadow:0 8px 20px rgba(65,112,66,.09),inset 3px 0 #6F9D70}
        .itts-sidebar .nav-icon{display:grid;place-items:center;width:38px;height:38px;flex:0 0 38px;border:1px solid rgba(122,160,116,.13);border-radius:12px;background:rgba(255,255,255,.72);color:#789476;transition:all .2s}
        .itts-sidebar .nav-link.active .nav-icon{color:#FFFFFF;border-color:transparent;background:linear-gradient(135deg,#83AD7B,#4A7C53 55%,#315C3A);box-shadow:0 5px 12px rgba(63,117,76,.2)}
        .itts-sidebar .nav-copy{display:flex;flex-direction:column;gap:2px;min-width:0;flex:1}
        .itts-sidebar .nav-link-label{font-size:13px;font-weight:750;line-height:1.35;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
        .itts-sidebar .nav-caption{font-size:10px;color:#93A391;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
        .itts-sidebar .nav-link.active .nav-caption{color:#719075}
        .itts-sidebar .nav-count{display:grid;place-items:center;min-width:22px;height:22px;padding:0 6px;border-radius:99px;background:linear-gradient(135deg,#DDEBDD,#C4DEC1);color:#3F7048;font-size:10px;font-weight:800;font-variant-numeric:tabular-nums}
        .itts-sidebar .nav-count.alert{background:#FCE9E5;color:#A23B2A}
        .itts-sidebar .side-spacer{flex:1;min-height:0}
        .itts-sidebar .user-box{flex:0 0 auto;position:relative;display:block;padding-top:12px;border-top:1px solid rgba(91,139,88,.16)}
        .itts-sidebar .profile-trigger{display:flex;align-items:center;gap:10px;min-height:50px;padding:5px 7px;border-radius:13px;cursor:pointer;list-style:none;color:#355B3B;transition:background .18s}
        .itts-sidebar .profile-trigger::-webkit-details-marker{display:none}
        .itts-sidebar .profile-trigger:hover,.itts-sidebar .user-box[open] .profile-trigger{background:rgba(255,255,255,.76)}
        .itts-sidebar .avatar-dark{display:grid;place-items:center;width:36px;height:36px;flex:0 0 36px;border:1px solid #C9DEC4;border-radius:12px;background:linear-gradient(145deg,#E4F1E0,#C7DFC2);color:#3D7146;font-weight:800}
        .itts-sidebar .user-text{display:flex;flex:1;flex-direction:column;min-width:0;gap:2px}
        .itts-sidebar .user-name,.itts-sidebar .user-email{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
        .itts-sidebar .user-name{font-size:11px;font-weight:800;color:#355B3B}
        .itts-sidebar .user-email{font-size:9px;color:#8A9D87}
        .itts-sidebar .profile-chevron{flex-shrink:0;color:#819780;transition:transform .2s}
        .itts-sidebar .user-box[open] .profile-chevron{transform:rotate(180deg)}
        .itts-sidebar .profile-actions{position:absolute;inset:auto 0 calc(100% + 7px);z-index:4;padding:5px;border:1px solid #D8E7D4;border-radius:13px;background:rgba(255,255,255,.96);box-shadow:0 12px 28px rgba(39,78,42,.14);backdrop-filter:blur(14px)}
        .itts-sidebar .user-box:not([open]) .profile-actions{display:none}
        .itts-sidebar .logout-btn{display:flex;align-items:center;width:100%;min-height:40px;gap:9px;padding:0 10px;border:0;border-radius:9px;background:transparent;color:#6C7E6C;font-size:12px;cursor:pointer;transition:background .18s,color .18s}
        .itts-sidebar .logout-btn:hover{background:#F8ECE9;color:#A23B2A}
        .itts-sidebar a:focus-visible,.itts-sidebar button:focus-visible,.itts-sidebar summary:focus-visible{outline:2px solid #6F9D70;outline-offset:3px}
        .itts-sidebar.collapsed{flex:0 0 78px;width:78px;max-width:78px;min-width:78px;padding:18px 9px 12px;gap:15px}
        .itts-sidebar.collapsed .side-brand{flex-direction:column;align-items:center;justify-content:center;gap:8px;padding:0 0 13px}
        .itts-sidebar.collapsed .brand-link .brand{justify-content:center}
        .itts-sidebar.collapsed .brand-link .brand>img{width:44px!important;height:44px!important}
        .itts-sidebar.collapsed .brand-text,.itts-sidebar.collapsed .side-section-label,.itts-sidebar.collapsed .nav-copy,.itts-sidebar.collapsed .bot-card,.itts-sidebar.collapsed .user-text,.itts-sidebar.collapsed .profile-chevron{display:none}
        .itts-sidebar.collapsed .collapse-toggle{width:30px;height:27px;flex-basis:27px;border-radius:9px;background:rgba(255,255,255,.58);box-shadow:none}
        .itts-sidebar.collapsed .collapse-toggle svg{transform:rotate(180deg)}
        .itts-sidebar.collapsed .nav-list{gap:9px}
        .itts-sidebar.collapsed .nav-link{justify-content:center;min-height:52px;padding:5px;border-radius:14px}
        .itts-sidebar.collapsed .nav-icon{width:42px;height:42px;flex-basis:42px;border-radius:13px}
        .itts-sidebar.collapsed .nav-link.active{box-shadow:inset 0 0 0 1px rgba(105,151,99,.18),0 5px 14px rgba(65,112,66,.08)}
        .itts-sidebar.collapsed .nav-count{position:absolute;top:0;right:0;min-width:16px;height:16px;padding:0 4px;font-size:8px}
        .itts-sidebar.collapsed .side-spacer{min-height:0}
        .itts-sidebar.collapsed .user-box{display:block;padding:9px 0 0;border-top:1px solid rgba(91,139,88,.16)}
        .itts-sidebar.collapsed .profile-trigger{justify-content:center;min-height:44px;padding:4px 0}
        .itts-sidebar.collapsed .avatar-dark{width:38px;height:38px;flex-basis:38px}
        .itts-sidebar.collapsed .profile-actions{inset:auto auto calc(100% + 7px) 0;width:190px}
        .itts-sidebar.collapsed .logout-btn{justify-content:flex-start;padding:0 10px}
        @media(max-width:760px){
          .itts-sidebar{position:relative;top:auto;align-self:stretch;height:auto;flex:1 1 100%;width:100%;max-width:none;min-width:0;padding:15px;gap:14px}
          .itts-sidebar.collapsed{flex:1 1 100%;width:100%;max-width:none;min-width:0;padding:15px;gap:14px}
          .itts-sidebar .side-brand,.itts-sidebar.collapsed .side-brand{flex-direction:row;justify-content:space-between;padding-bottom:12px}
          .itts-sidebar .brand-text,.itts-sidebar.collapsed .brand-text{display:flex}
          .itts-sidebar .side-section-label{display:flex}
          .itts-sidebar.collapsed .side-section-label{display:none}
          .itts-sidebar .nav-list{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px}
          .itts-sidebar .nav-link,.itts-sidebar.collapsed .nav-link{justify-content:flex-start;min-height:54px;padding:7px}
          .itts-sidebar .nav-copy,.itts-sidebar.collapsed .nav-copy{display:flex}
          .itts-sidebar .nav-link-label{font-size:11px}
          .itts-sidebar .nav-caption{display:none}
          .itts-sidebar .nav-icon,.itts-sidebar.collapsed .nav-icon{width:36px;height:36px;flex-basis:36px}
          .itts-sidebar .nav-count{position:static;margin-left:auto}
          .itts-sidebar .user-box{display:none}
        }
        @media(prefers-reduced-motion:reduce){
          .itts-sidebar,.itts-sidebar *{scroll-behavior:auto!important;transition-duration:.01ms!important}
        }
      `}</style>

      <div className="side-brand">
        <Link href="/" className="brand-link" aria-label="หน้าแรก น้องไอติม"><Brand tone="light" /></Link>
        <button type="button" className="collapse-toggle" onClick={() => setIsCollapsed((current) => !current)} aria-label={isCollapsed ? 'ขยายเมนูด้านข้าง' : 'ย่อเมนูด้านข้าง'} aria-expanded={!isCollapsed} title={isCollapsed ? 'ขยายเมนู' : 'ย่อเมนู'}>
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m14.5 5-7 7 7 7"/><path d="M20 5v14" opacity=".55"/></svg>
        </button>
      </div>

      <section className="side-navigation" aria-label="เมนูหลัก">
        <p className="side-section-label"><span>WORKSPACE</span><span>เมนูหลัก</span></p>
        <div className="nav-list">
          {APP_LINKS.map(({ href, label, caption, icon: Icon }) => {
            const active = pathname === href;
            const badge = badges[href];
            const alert = href === '/pipeline' && failedCalls > 0;
            return (
              <Link key={href} href={href} className={'nav-link' + (active ? ' active' : '')} aria-current={active ? 'page' : undefined} aria-label={label} title={isCollapsed ? label : undefined}>
                <span className="nav-icon"><Icon /></span>
                <span className="nav-copy"><span className="nav-link-label">{label}</span><span className="nav-caption">{caption}</span></span>
                {badge > 0 && <span className={'nav-count' + (alert ? ' alert' : '')} aria-label={`${badge} รายการ`}>{badge > 99 ? '99+' : badge}</span>}
              </Link>
            );
          })}
        </div>
      </section>

      <div className="side-spacer" />

      <details className="user-box" onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) e.currentTarget.open = false; }} onKeyDown={(e) => {
        if (e.key === 'Escape' && e.currentTarget.open) { e.currentTarget.querySelector('summary')?.focus(); e.currentTarget.open = false; }
      }}>
        <summary className="profile-trigger" aria-label={`เมนูบัญชีของ ${displayName(user)}`}>
          <span className="avatar avatar-dark" aria-hidden="true">{displayName(user).charAt(0).toUpperCase()}</span>
          <span className="user-text"><span className="user-name">{displayName(user)}</span><span className="user-email">{user?.email}</span></span>
          <svg className="profile-chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m6 15 6-6 6 6"/></svg>
        </summary>
        <div className="profile-actions"><button type="button" className="logout-btn" onClick={logout} aria-label="ออกจากระบบ" title="ออกจากระบบ"><LogoutIcon /><span>ออกจากระบบ</span></button></div>
      </details>
    </nav>
  );
}
