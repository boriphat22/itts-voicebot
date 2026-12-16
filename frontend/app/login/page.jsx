'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/auth.jsx';
import { isDemoMode } from '@/lib/supabase.js';
import { Brand, BrandMark } from '@/components/Brand.jsx';

const LOGIN_SLOGANS = [
  'ทุกสายเข้า\nมีคนรับเสมอ',
  'เช็กแต้ม ถามราคา\nตอบได้ทันที',
  'ลดสายล้น\nช่วงเร่งด่วน',
]

export default function Login() {
  const { user, ready, signIn, enterDemo } = useAuth();
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [sloganIndex, setSloganIndex] = useState(0);
  const [typedSlogan, setTypedSlogan] = useState('');
  const [isDeletingSlogan, setIsDeletingSlogan] = useState(false);

  useEffect(() => {
    if (ready && user) router.replace('/dashboard');
  }, [ready, user, router]);

  useEffect(() => {
    const currentSlogan = LOGIN_SLOGANS[sloganIndex];
    let delay = isDeletingSlogan ? 38 : 82;
    if (!isDeletingSlogan && typedSlogan === currentSlogan) delay = 1750;
    if (isDeletingSlogan && typedSlogan === '') {
      setIsDeletingSlogan(false);
      setSloganIndex((index) => (index + 1) % LOGIN_SLOGANS.length);
      return;
    }
    const timer = window.setTimeout(() => {
      if (!isDeletingSlogan && typedSlogan === currentSlogan) {
        setIsDeletingSlogan(true);
      } else if (isDeletingSlogan) {
        setTypedSlogan((value) => Array.from(value).slice(0, -1).join(''));
      } else {
        setTypedSlogan(Array.from(currentSlogan).slice(0, Array.from(typedSlogan).length + 1).join(''));
      }
    }, delay);
    return () => window.clearTimeout(timer);
  }, [sloganIndex, typedSlogan, isDeletingSlogan]);

  async function submit(e) {
    e.preventDefault();
    setError('');
    if (!email.trim() || !password) {
      setError('กรุณากรอกอีเมลและรหัสผ่าน');
      return;
    }
    setBusy(true);
    try {
      await signIn(email.trim(), password);
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  }

  return (
    <div className="login">
      <style jsx global>{`
        .login { position: relative; isolation: isolate; display: grid; grid-template-columns: 60% 40%; align-items: stretch; gap: 0; width: 100%; height: 100vh; height: 100svh; min-height: 0; max-width: none; margin: 0; padding: 0; overflow: hidden; box-sizing: border-box; background: #F4F0E8; }
        .login::before { content: ''; position: absolute; z-index: -1; top: -3%; bottom: -3%; left: -3%; right: 40%; background-image: linear-gradient(118deg,transparent 22%,rgba(255,236,205,.10) 30%,transparent 36%), radial-gradient(ellipse 70% 60% at 22% 30%,#6B3A22 0%,transparent 62%), radial-gradient(ellipse 60% 70% at 82% 78%,#5A2E19 0%,transparent 60%), linear-gradient(160deg,#3A1D10 0%,#2A140B 55%,#1E0E07 100%); background-size: 220% 100%,cover,cover,cover; background-position: center; opacity: .78; transform: scale(1.02); animation: login-marble-drift 38s ease-in-out infinite alternate; will-change: background-position,transform; }
        .login::after { content: ''; position: absolute; z-index: -1; top: -20%; bottom: -20%; left: -10%; right: 40%; pointer-events: none; background: linear-gradient(112deg,transparent 30%,rgba(225,181,92,.055) 44%,rgba(255,225,164,.13) 50%,rgba(225,181,92,.045) 56%,transparent 70%),radial-gradient(ellipse at 28% 48%,rgba(196,148,58,.13),transparent 38%); mix-blend-mode: screen; opacity: .8; animation: login-gold-flow 19s ease-in-out infinite alternate; }
        @keyframes login-marble-drift { 0% { background-position: center,0% 48%; transform: scale(1.02); } 100% { background-position: center,100% 52%; transform: scale(1.08); } }
        @keyframes login-gold-flow { 0% { transform: translate3d(-3%,1%,0) rotate(-2deg); opacity: .45; } 100% { transform: translate3d(3%,-1%,0) rotate(2deg); opacity: .9; } }
        .login-hero { position: relative; isolation: isolate; display: flex; align-items: center; width: 100%; min-width: 0; min-height: 0; height: 100%; overflow: hidden; background: transparent; }
        .login-hero::before { content: ''; position: absolute; width: min(74%,680px); aspect-ratio: 1; left: 48%; top: 50%; transform: translate(-50%,-50%); border-radius: 50%; background: radial-gradient(circle,rgba(207,167,88,.16) 0%,rgba(207,167,88,.07) 34%,rgba(207,167,88,0) 70%); filter: blur(12px); pointer-events: none; }
        .login-hero::after { content: none; }
        .login-hero-content { position: relative; z-index: 1; display: flex; flex-direction: column; justify-content: center; width: 100%; max-width: none; min-height: 0; margin: 0; padding: 0 clamp(38px,5.2vw,88px); gap: clamp(30px,5vh,54px); }
        .login-hero-content > a .brand svg { width: 68px; height: 68px; }
        .login-hero-content > a .brand { gap: 19px; }
        .login-hero-content > a .brand-name { font-size: 24px; }
        .login-hero-content > a .brand-sub { font-size: 14px; }
        .login-kicker { display: inline-flex; align-items: center; gap: 12px; margin: 0; color: #DBB569; font-size: 13px; font-weight: 700; letter-spacing: .12em; text-transform: uppercase; }
        .login-kicker::before { content: ''; width: 34px; height: 2px; background: #CDA658; }
        .login-headline { display: block; height: 2.32em; min-height: 2.32em; flex: 0 0 2.32em; width: max-content; max-width: none; margin: 28px 0 24px; overflow: visible; white-space: pre; word-break: keep-all; overflow-wrap: normal; font-size: clamp(64px,6.2vw,96px); font-weight: 800; letter-spacing: -.045em; line-height: 1.16; text-shadow: 0 8px 32px rgba(0,0,0,.16); }
        .login-headline em { color: #E7C378; font-style: italic; text-shadow: 0 0 34px rgba(208,168,88,.18); }
        .login-typewriter-caret { display: inline-block; width: 3px; height: .82em; margin-left: 7px; vertical-align: -.04em; border-radius: 3px; background: #E7C378; box-shadow: 0 0 14px rgba(231,195,120,.55); animation: login-caret-blink .85s steps(2,end) infinite; }
        @keyframes login-caret-blink { 50% { opacity: 0; } }
        .login-sub { max-width: 720px; margin: 0; color: #D3C6BE; font-size: clamp(16px,1.3vw,19px); line-height: 1.85; }
        .login-quote { display: inline-flex; align-items: center; gap: 20px; width: fit-content; max-width: min(100%,720px); min-height: 82px; margin-top: clamp(12px,2.5vh,26px); padding: 22px 30px; border: 1px solid rgba(230,205,155,.26); border-radius: 18px; background: linear-gradient(120deg,rgba(255,255,255,.09),rgba(255,255,255,.035)); color: #EEE8DC; font-size: 14px; line-height: 1.7; backdrop-filter: blur(14px); box-shadow: inset 0 1px rgba(255,255,255,.06),0 14px 34px rgba(0,0,0,.12); }
        .login-panel { position: relative; isolation: isolate; z-index: 3; width: 100%; min-width: 0; min-height: 0; height: 100%; padding: clamp(24px,4vh,52px) clamp(28px,4vw,64px); display: flex; align-items: center; justify-content: center; overflow: hidden; box-sizing: border-box; background: linear-gradient(135deg,#FAF6EF 0%,#F6EDE0 100%); }
        .login-panel::before { content: ''; position: absolute; z-index: -1; inset: 0; pointer-events: none; background: radial-gradient(ellipse at 82% 18%,rgba(211,176,106,.19),transparent 34%),radial-gradient(ellipse at 10% 88%,rgba(211,176,106,.13),transparent 35%),repeating-radial-gradient(circle at 100% 100%,transparent 0 54px,rgba(182,148,86,.10) 55px 56px,transparent 57px 88px),linear-gradient(145deg,rgba(255,255,255,.84),transparent 65%); animation: login-panel-glow 18s ease-in-out infinite; }
        .login-panel::after { content: ''; position: absolute; z-index: 0; left: 0; top: 12%; bottom: 12%; width: 1px; background: linear-gradient(transparent,rgba(186,148,77,.42),transparent); pointer-events: none; box-shadow: 0 0 18px rgba(186,148,77,.2); }
        .login-form { position: relative; z-index: 1; width: 100%; max-width: 460px; padding: 0; border: 0; border-radius: 0; background: transparent; box-shadow: none; animation: login-card-enter .55s ease-out both; }
        .login-form::before { content: ''; position: absolute; z-index: -1; width: 170px; height: 170px; right: -95px; top: -118px; border: 1px solid rgba(186,148,77,.20); border-radius: 50%; box-shadow: 0 0 0 18px rgba(186,148,77,.035),0 0 0 38px rgba(186,148,77,.025); pointer-events: none; }
        .login-card-brand { display: none; }
        .login-card-brand-mark { display: grid; place-items: center; width: 50px; height: 50px; border: 1px solid rgba(188,145,61,.34); border-radius: 16px; background: linear-gradient(145deg,#FFFDF8,#EBDEC2); box-shadow: 0 8px 20px rgba(120,91,38,.12),inset 0 1px #FFFFFF; }
        .login-card-brand-copy { display: grid; gap: 3px; }
        .login-card-brand-copy strong { color: #442719; font-size: 13px; letter-spacing: .12em; }
        .login-card-brand-copy small { color: #9C7C6A; font-size: 10px; letter-spacing: .16em; }
        .login-card-access { margin-left: auto; padding: 6px 9px; border: 1px solid #E8DECA; border-radius: 999px; color: #92733A; background: rgba(255,255,255,.6); font-size: 9px; font-weight: 800; letter-spacing: .1em; }
        @keyframes login-card-enter { from { opacity: 0; transform: translateY(16px) scale(.985); } to { opacity: 1; transform: translateY(0) scale(1); } }
        .login-form .back-link { display: inline-flex; align-items: center; gap: 8px; margin: 0 0 clamp(22px,4vh,36px); color: #8B6D5C; font-size: 14px; font-weight: 650; text-decoration: none; transition: color .2s ease,transform .2s ease; }
        .login-form .back-link:hover { color: #77561C; transform: translateX(-3px); }
        .login-title { position: relative; gap: 9px; margin-bottom: clamp(22px,3.4vh,32px); }
        .login-title::after { content: none; }
        .login-title h1 { color: #412618; font-size: clamp(34px,2.9vw,44px); font-weight: 760; letter-spacing: -.055em; line-height: 1.2; }
        .login-title .muted { color: #927361; font-size: 15px; line-height: 1.75; }
        .login-form .input-group { gap: 9px; margin-bottom: clamp(15px,2.2vh,20px); font-weight: 750; color: #794931; font-size: 14px; letter-spacing: .015em; }
         .login-form .input-group input { min-height: 58px; padding: 0 18px; border-radius: 12px; border: 1px solid #EDDCC3; background: rgba(255,255,255,.88); color: #412618; font-size: 15px; box-shadow: 0 3px 10px rgba(61,36,23,.035); transition: border-color .18s ease,box-shadow .18s ease,background .18s ease; }
        .login-form .input-group input::placeholder { color: #BBA599; }
        .login-form .input-group:focus-within { color: #906B28; }\n        .login-form .input-group input:focus { border-color: #BA9045; background: #FFFFFF; box-shadow: 0 0 0 3px rgba(186,144,69,.14); outline: none; }
         .login-form > .btn { min-height: 58px; margin-top: 10px; border-radius: 12px; font-size: 16px; font-weight: 750; letter-spacing: .01em; box-shadow: 0 7px 16px rgba(63,37,24,.13); transition: transform .18s ease,box-shadow .18s ease,filter .18s ease; }
        .login-form > .btn:hover:not(:disabled) { transform: translateY(-2px); box-shadow: 0 14px 28px rgba(51,30,19,.2); filter: brightness(1.04); }
        .login-form > .btn:disabled { cursor: wait; opacity: .72; }
         .login-form .btn-gold { min-height: 54px; font-size: 15px; border: 1px solid rgba(133,98,34,.18); background: linear-gradient(120deg,#DBB769,#BC8F3C 55%,#A2782D); color: #361F14; box-shadow: 0 10px 22px rgba(171,127,45,.24),inset 0 1px rgba(255,255,255,.3); transition: transform .2s ease,box-shadow .2s ease,filter .2s ease; }
        .login-form .btn-gold:hover { transform: translateY(-2px); box-shadow: 0 14px 26px rgba(171,127,45,.3); filter: brightness(1.04); }
        .login-form > p.muted.small.center { margin-top: 26px; color: #9E806E; font-size: 13px; line-height: 1.75; }
        .login-form .divider { color: #AB9081; font-size: 13px; letter-spacing: .08em; }
        .login-form .divider { margin: 22px 0 14px; }
        .login-form .form-error { margin: -2px 0 14px; border: 1px solid #F0C9C0; border-radius: 12px; padding: 11px 13px; background: #FFF3F0; color: #A33D2D; font-size: 13px; line-height: 1.6; }
        .login-form a:focus-visible,.login-form button:focus-visible { outline: 3px solid #BF9338; outline-offset: 3px; }\n        .login-form input:focus-visible { outline: none; }\n        .login-form button:disabled { cursor: wait; opacity: .68; }\n        @media (min-width: 961px) and (max-height: 760px) {\n          .login-panel { padding-top: 12px; padding-bottom: 12px; }\n          .login-card-brand { margin-bottom: 12px; padding-bottom: 10px; }\n          .login-card-brand-mark { width: 42px; height: 42px; border-radius: 13px; }\n          .login-form .back-link { margin-bottom: 12px; }\n          .login-title { margin-bottom: 16px; }\n          .login-form .input-group { margin-bottom: 10px; }\n          .login-form .input-group input { min-height: 46px; }\n          .login-form > .btn { min-height: 48px; }\n          .login-form > p.muted.small.center { margin-top: 12px; }\n        }
        @media (max-width: 1100px) and (min-width: 961px) {
          .login { gap: 0; grid-template-columns: 60% 40%; padding: 0; }
          .login-form { max-width: 440px; }
          .login-headline { height: 2.32em; min-height: 2.32em; flex-basis: 2.32em; font-size: clamp(56px,5.6vw,80px); }
        }
        @media (max-width: 960px) {
          .login { display: flex; align-items: center; justify-content: center; width: 100%; height: auto; min-height: 100svh; padding: 28px 18px; overflow-x: hidden; overflow-y: auto; background: #F4F0E8; }
          .login-hero { display: none; }
          .login-panel { position: relative; width: min(440px,100%); min-height: 0; padding: 0; overflow: visible; background: transparent; }
          .login-panel::before,.login-panel::after { content: none; }
          .login-mobile-brand { display: flex; }
          .login-card-brand { margin-bottom: 22px; }
          .login-form { padding: 0; box-shadow: none; }
        }
        @media (max-width: 420px) { .login-form { padding: 0; border-radius: 0; } .login-card-access { display: none; } }
        @media (prefers-reduced-motion: reduce) { .login::before, .login::after, .login-typewriter-caret, .login-form *, .login-panel { transition-duration: .01ms !important; animation-duration: .01ms !important; animation-iteration-count: 1 !important; } }
      `}</style>
      <section className="login-hero">
        <div className="login-hero-content">
          <Link href="/" style={{ textDecoration: 'none' }} aria-label="กลับหน้าแรก"><Brand tone="dark" sub="AI รับสาย · ITTS" /></Link>
          <div className="login-hero-text">
            <p className="login-kicker">AI รับสายภาษาไทย</p>
            <p className="login-headline" aria-label={LOGIN_SLOGANS[sloganIndex]}><em>{typedSlogan}</em><span className="login-typewriter-caret" aria-hidden="true" /></p>
            <p className="login-sub">AI Voicebot รับสายเข้าแทนทีม Call Center บน ITTS Cloud Contact Center ตอบคำถามที่ถามบ่อย และส่งข้อมูลทางอีเมลให้ลูกค้าอัตโนมัติ</p>
          </div>
          <div className="login-quote">
            <span className="avatar" style={{ background: '#F8F1E7', width: 48, height: 48 }}><BrandMark size={36} /></span>
            <span>“รับฟังทุกเรื่อง แล้วส่งต่อใจความสำคัญให้ทีมทันทีค่ะ”</span>
          </div>
        </div>
      </section>

      <section className="login-panel">
        <form className="login-form" onSubmit={submit} noValidate>
          <Link href="/" className="back-link">← กลับหน้าแรก</Link>
          <div className="login-title">
            <h1>เข้าสู่ระบบ</h1>
            <p className="muted">จัดการสายโทรเข้าและดูแลลูกค้าของคุณ</p>
          </div>

          <label className="input-group">
            อีเมล
            <input type="email" autoComplete="username" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="name@itts.co.th" />
          </label>
          <label className="input-group">
            รหัสผ่าน
            <span style={{ display: 'block', position: 'relative' }}>
              <input type={showPassword ? 'text' : 'password'} autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} style={{ width: '100%', paddingRight: 48 }} />
              <button type="button" onClick={() => setShowPassword((visible) => !visible)} aria-label={showPassword ? 'ซ่อนรหัสผ่าน' : 'แสดงรหัสผ่าน'} aria-pressed={showPassword} title={showPassword ? 'ซ่อนรหัสผ่าน' : 'แสดงรหัสผ่าน'} style={{ position: 'absolute', right: 8, top: '50%', transform: 'translateY(-50%)', border: 0, background: 'transparent', color: '#826757', padding: 8, display: 'inline-flex', alignItems: 'center', cursor: 'pointer' }}>
                {showPassword ? (
                  <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 3l18 18" /><path d="M10.6 10.6a2 2 0 0 0 2.8 2.8" /><path d="M9.9 5.2A10.8 10.8 0 0 1 12 5c5 0 8.5 4.2 9.5 7-.4 1.1-1.2 2.3-2.3 3.3M6.2 6.2C4.2 7.5 2.9 9.5 2.5 12c.8 2.5 4.3 7 9.5 7 1.2 0 2.3-.2 3.3-.7" /></svg>
                ) : (
                  <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M2.5 12s3.5-7 9.5-7 9.5 7 9.5 7-3.5 7-9.5 7-9.5-7-9.5-7Z" /><circle cx="12" cy="12" r="2.7" /></svg>
                )}
              </button>
            </span>
          </label>

          {error && <p className="form-error" role="alert">{error}</p>}

          <button type="submit" className="btn btn-dark btn-block" disabled={busy}>
            {busy ? 'กำลังเข้าสู่ระบบ…' : 'เข้าสู่ระบบ'}
          </button>

          {isDemoMode && (
            <>
              <div className="divider"><span>หรือทดลองใช้งาน</span></div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <button type="button" className="btn btn-gold btn-block" onClick={enterDemo}>เข้าสู่โหมดเดโม <span aria-hidden="true">→</span></button>
                <p className="muted small center" style={{ lineHeight: 1.7 }}>กดเพื่อทดลอง Dashboard, บอร์ดสถานะการส่งผล, นำเข้ารายชื่อสมาชิกด้วย CSV และตั้งค่าระบบได้ทันที โดยไม่ต้องกรอกรหัสผ่าน</p>
              </div>
            </>
          )}

          <p className="muted small center">ลืมรหัสผ่านหรือยังไม่มีบัญชี ติดต่อผู้ดูแลระบบ</p>
        </form>
      </section>
    </div>
  );
}
