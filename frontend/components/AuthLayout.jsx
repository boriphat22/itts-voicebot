'use client';

import { BrandMark } from '@/components/Brand.jsx';

export default function AuthLayout({ children, variant = 'login' }) {
  return (
    <main className={`auth-screen auth-screen--${variant}`}>
      <div className="auth-backdrop" aria-hidden="true">
        <span className="auth-orb auth-orb--one" />
        <span className="auth-orb auth-orb--two" />
        <span className="auth-orb auth-orb--three" />
        <span className="auth-grid" />
        <span className="auth-glow" />
        <div className="auth-particle-field">
          {Array.from({ length: 72 }, (_, index) => (
            <span
              className={index % 4 === 0 ? 'auth-particle auth-particle--logo' : 'auth-particle'}
              key={index}
              style={{
                '--particle-x': `${(index * 37 + 4) % 100}%`,
                '--particle-delay': `${-((index * 7) % 27)}s`,
                '--particle-duration': `${18 + (index % 9)}s`,
                '--particle-size': `${index % 4 === 0 ? 17 + (index % 3) * 2 : 6 + (index % 4)}px`,
                '--particle-drift': `${((index * 19) % 81) - 40}px`,
              }}
            >
              <img
                src={index % 4 === 0
                  ? "/itim-logo.webp"
                  : [
                      "/particles/circle-solid.svg",
                      "/particles/leaf.svg",
                      "/particles/sparkle.svg",
                      "/particles/diamond.svg",
                      "/particles/ribbon.svg",
                      "/particles/speech-bubble.svg",
                    ][index % 6]}
                alt=""
              />
            </span>
          ))}
        </div>
      </div>
      <section className="auth-modal" aria-label={variant === 'register' ? 'สมัครสมาชิก ITTS' : 'เข้าสู่ระบบ ITTS'}>
        <div className="auth-modal-glow" aria-hidden="true" />
        <div className="auth-modal-inner">
          <div className="auth-modal-content">{children}</div>
          <footer className="auth-modal-footer">IT TELECOM SOLUTION <span>·</span> YOUR COMMUNICATION PARTNER</footer>
        </div>
      </section>

      <style jsx global>{`
        .auth-screen { position:relative; isolation:isolate; display:flex; align-items:center; justify-content:center; width:100%; height:100svh; min-height:100svh; padding:28px 18px; overflow:hidden; box-sizing:border-box; background:linear-gradient(90deg,#ffffff 0%,#f7faef 18%,#e8f1d9 42%,#dcebc9 62%,#eef5e5 82%,#ffffff 100%); background-size:260% 100%; background-position:0% 50%; animation:auth-matcha-flow 20s ease-in-out infinite alternate; }
        .auth-backdrop { position:absolute; z-index:-1; inset:0; overflow:hidden; pointer-events:none; background:radial-gradient(ellipse at 12% 18%,rgba(100,192,111,.2),transparent 32%),radial-gradient(ellipse at 86% 82%,rgba(68,166,81,.16),transparent 34%),linear-gradient(120deg,rgba(255,255,255,.2),transparent 48%,rgba(255,255,255,.28)); }
        .auth-particle-field { position:absolute; inset:0; overflow:hidden; pointer-events:none; }
        .auth-particle { position:absolute; top:-12%; left:var(--particle-x); display:block; width:var(--particle-size); height:var(--particle-size); overflow:hidden; border:1px solid rgba(255,255,255,.72); border-radius:50%; background:radial-gradient(circle at 32% 28%,rgba(255,255,255,.98),rgba(190,222,160,.55) 58%,rgba(111,157,83,.18)); box-shadow:0 0 10px rgba(255,255,255,.68),0 0 18px rgba(130,170,103,.22); opacity:0; animation:auth-particle-drop var(--particle-duration) linear var(--particle-delay) infinite; will-change:transform,opacity; }
        .auth-particle--logo { width:var(--particle-size); height:var(--particle-size); border:0; border-radius:0; background:transparent; box-shadow:none; }
        .auth-particle--logo img { filter:drop-shadow(0 0 5px rgba(255,255,255,.95)) drop-shadow(0 0 12px rgba(106,158,85,.45)); }
        .auth-particle:not(.auth-particle--logo) { border:0; border-radius:0; background:transparent; box-shadow:none; }
        .auth-particle > img { display:block; width:100%; height:100%; max-width:100%; max-height:100%; object-fit:contain; filter:brightness(0) saturate(100%) invert(43%) sepia(24%) saturate(1050%) hue-rotate(76deg) brightness(94%) contrast(88%) drop-shadow(0 0 5px rgba(255,255,255,.9)) drop-shadow(0 0 12px rgba(69,145,73,.55)); }
        .auth-particle:not(.auth-particle--logo) img { opacity:.78; }
        @keyframes auth-matcha-flow { from { background-position:0% 50%; } to { background-position:100% 50%; } }
        @keyframes auth-particle-drop { 0% { transform:translate3d(0,-8vh,0) rotate(0deg); opacity:0; } 9% { opacity:.76; } 82% { opacity:.64; } 100% { transform:translate3d(var(--particle-drift),112vh,0) rotate(240deg); opacity:0; } }
        .auth-backdrop::before { content:''; position:absolute; inset:-30%; opacity:.52; background:repeating-radial-gradient(ellipse at 50% 50%,transparent 0 68px,rgba(78,160,89,.11) 69px 70px,transparent 71px 112px); transform:rotate(-18deg); animation:auth-pattern-drift 48s linear infinite; }
        .auth-backdrop::after { content:''; position:absolute; inset:0; opacity:.34; background-image:radial-gradient(rgba(58,129,69,.25) .7px,transparent .7px); background-size:18px 18px; mask-image:linear-gradient(135deg,#000,transparent 72%); }
        .auth-grid { position:absolute; inset:0; opacity:.18; background:linear-gradient(90deg,transparent 49.9%,rgba(63,145,75,.12) 50%,transparent 50.1%),linear-gradient(transparent 49.9%,rgba(63,145,75,.12) 50%,transparent 50.1%); background-size:88px 88px; mask-image:radial-gradient(ellipse at center,#000,transparent 76%); }
        .auth-orb { position:absolute; display:block; border:1px solid rgba(73,157,85,.18); border-radius:50%; box-shadow:0 0 0 18px rgba(73,157,85,.025),0 0 0 42px rgba(73,157,85,.02),inset 0 0 50px rgba(73,157,85,.04); }
        .auth-orb--one { width:380px;height:380px;left:-120px;top:-150px; }
        .auth-orb--two { width:520px;height:520px;right:-190px;bottom:-260px; }
        .auth-orb--three { width:180px;height:180px;right:14%;top:8%;border-color:rgba(73,157,85,.12); }
        .auth-glow { position:absolute; width:60vw;height:60vw;max-width:900px;max-height:900px;left:50%;top:50%;transform:translate(-50%,-50%);border-radius:50%;background:radial-gradient(circle,rgba(255,255,255,.68),rgba(255,255,255,0) 68%); }
        @keyframes auth-pattern-drift { from { transform:translate3d(-1%,0,0) rotate(-18deg); } to { transform:translate3d(1%,1%,0) rotate(-14deg); } }
        .auth-modal { position:relative; isolation:isolate; display:flex; flex-direction:column; box-sizing:border-box; width:min(100%,520px); height:min(820px,calc(100svh - 56px)); min-height:0; max-height:calc(100svh - 56px); overflow-x:hidden; overflow-y:auto; overscroll-behavior:contain; flex:0 0 auto; padding:30px 38px 22px; border:1px solid rgba(255,255,255,.88); border-radius:25px; background:linear-gradient(145deg,rgba(255,255,255,.96),rgba(248,253,248,.91)); box-shadow:0 28px 90px rgba(33,91,42,.17),0 8px 24px rgba(33,91,42,.08),inset 0 1px rgba(255,255,255,.95); backdrop-filter:blur(24px); scrollbar-width:thin; scrollbar-color:#B8DDBD transparent; animation:auth-modal-enter .48s cubic-bezier(.2,.75,.25,1) both; }
        .auth-modal::before { content:''; position:absolute; z-index:-1; inset:0 0 auto; height:5px; border-radius:25px 25px 0 0; background:linear-gradient(90deg,#BCE9C2,#59C46A 48%,#A5DDAE); }
        .auth-modal-glow { position:absolute; z-index:-1; width:220px;height:220px;right:-130px;top:-130px;border-radius:50%;background:rgba(115,205,127,.13);filter:blur(12px);pointer-events:none; }
        .auth-screen--register .auth-modal { width:min(100%,520px); height:min(820px,calc(100svh - 56px)); max-height:calc(100svh - 56px); padding:22px 34px 18px; }
        .auth-screen--register .auth-modal-content .auth-title { margin-bottom:13px; }
        .auth-screen--register .auth-modal-content .auth-title h1 { font-size:27px; }
        .auth-screen--register .auth-modal-content .input-group { gap:5px; margin-bottom:9px; }
        .auth-screen--register .auth-modal-content .input-group input { min-height:42px; }
        .auth-screen--register .auth-modal-content .auth-submit { min-height:44px; }
        .auth-screen--register .auth-modal-content .auth-divider { margin:9px 0; }
        .auth-screen--register .auth-modal-content .auth-social { min-height:41px; margin-top:7px; }
        .auth-screen--register .auth-modal-footer { margin-top:12px; padding-top:10px; }
        @keyframes auth-modal-enter { from { opacity:0; transform:translateY(18px) scale(.985); } to { opacity:1; transform:translateY(0) scale(1); } }
        .auth-brand { display:flex; align-items:center; justify-content:center; gap:13px; margin:0 auto 24px; }
        .auth-brand-mark { display:grid;place-items:center;width:64px;height:64px;border:1px solid #D3EED6;border-radius:19px;background:linear-gradient(145deg,#FFFFFF,#E5F6E7);box-shadow:0 7px 20px rgba(52,135,64,.12),inset 0 1px #fff; }
        .auth-brand-copy { display:flex;flex-direction:column;gap:4px; }
        .auth-brand-copy strong { color:#17451F;font-size:23px;font-weight:800;letter-spacing:-.04em; }
        .auth-brand-copy small { color:#72A77A;font-size:9px;font-weight:800;letter-spacing:.15em; }
        .auth-modal-content { position:relative; display:flex; flex:1 0 auto; flex-direction:column; justify-content:center; min-height:0; }\n        .auth-modal-content > form { width:100%; }
        .auth-modal-content .auth-title { margin:0 0 22px;text-align:center; }
        .auth-title h1 { display:flex;align-items:center;justify-content:center;gap:10px;color:#17451F;font-size:30px;font-weight:800;letter-spacing:-.055em;line-height:1.25; }
        .auth-title h1 img { width:36px;height:36px;object-fit:contain;flex:0 0 36px; }
        .auth-title p { margin-top:7px;color:#6B9271;font-size:13px;line-height:1.65; }
        .auth-modal-content .input-group { display:flex;flex-direction:column;gap:7px;margin:0 0 15px;color:#32753D;font-size:13px;font-weight:750; }
        .auth-modal-content .input-group input { width:100%;min-width:0;min-height:48px;box-sizing:border-box;padding:0 14px;border:1px solid #D0E9D3;border-radius:11px;background:rgba(255,255,255,.92);color:#194520;font-size:14px;box-shadow:0 3px 10px rgba(23,61,28,.035);transition:border-color .18s,box-shadow .18s,background .18s; }
        .auth-modal-content .input-group input::placeholder { color:#A0BDA4; }
        .auth-modal-content .input-group input:focus { border-color:#55BD64;background:#fff;box-shadow:0 0 0 3px rgba(69,186,85,.13);outline:none; }
        .auth-modal-content .auth-password-wrap { position:relative;display:block; }
        .auth-modal-content .auth-password-wrap input { padding-right:54px; }
        .auth-modal-content .auth-password-wrap button { position:absolute;right:7px;top:50%;transform:translateY(-50%);display:grid;place-items:center;min-width:38px;height:34px;padding:0 7px;border:0;border-radius:8px;background:transparent;color:#54825B;font-size:11px;font-weight:700;cursor:pointer; }
        .auth-modal-content .auth-password-wrap button:hover { background:#EDF8EF; }
        .auth-modal-content .auth-submit { display:flex;align-items:center;justify-content:center;width:100%;min-height:50px;margin-top:4px;border:1px solid rgba(43,124,54,.18);border-radius:11px;background:linear-gradient(120deg,#7BD386,#4DBB5D 55%,#389C47);color:#FFFFFF;font-size:15px;font-weight:800;box-shadow:0 9px 20px rgba(56,160,70,.2),inset 0 1px rgba(255,255,255,.36);cursor:pointer;transition:transform .18s,filter .18s,box-shadow .18s; }
        .auth-modal-content .auth-submit:hover:not(:disabled) { transform:translateY(-1px);filter:brightness(1.04);box-shadow:0 13px 24px rgba(56,160,70,.24); }
        .auth-modal-content button:disabled { opacity:.62;cursor:wait; }
        .auth-modal-content .form-error { margin:0 0 13px;padding:10px 12px;border:1px solid #F0C9C0;border-radius:10px;background:#FFF3F0;color:#A33D2D;font-size:12px;line-height:1.6; }
        .auth-modal-content .auth-divider { display:flex;align-items:center;gap:12px;margin:17px 0;color:#8AAE8F;font-size:11px; }
        .auth-modal-content .auth-divider::before,.auth-modal-content .auth-divider::after { content:'';flex:1;height:1px;background:#DCEFE0; }
        .auth-modal-content .auth-social { display:flex;align-items:center;justify-content:center;gap:10px;width:100%;min-height:47px;margin-top:10px;border:1px solid #D6E9D8;border-radius:11px;background:rgba(255,255,255,.84);color:#315F37;font-size:13px;font-weight:750;cursor:pointer;transition:background .18s,border-color .18s,transform .18s; }
        .auth-modal-content a.auth-social { text-decoration:none; }\n        .auth-modal-content .auth-social:hover:not(:disabled) { transform:translateY(-1px);border-color:#A9D9B0;background:#fff; }
        .auth-modal-content .auth-social--line { border-color:#06C755;background:#06C755;color:#fff; }
        .auth-modal-content .auth-social--line:hover:not(:disabled) { border-color:#05B94F;background:#05B94F; }
        .auth-line-logo { display:grid;place-items:center;width:24px;height:24px;flex:0 0 24px;border-radius:50%;background:#fff;color:#06C755;font-size:9px;font-weight:900;letter-spacing:-.08em; }
        .auth-modal-content .auth-links { display:flex;align-items:center;justify-content:space-between;gap:10px;margin:13px 0 0;color:#709477;font-size:12px; }
        .auth-modal-content .auth-home-link { display:block;width:fit-content;min-height:0;box-sizing:border-box;margin:26px auto 0;padding:0;border:0;border-radius:0;background:transparent;color:#56865D;font-size:12px;font-weight:750;text-decoration:none;transition:color .18s; }
        .auth-modal-content .auth-home-link:hover { color:#347A40;text-decoration:underline; }
        .auth-modal-content .auth-links a,.auth-modal-content .auth-links button,.auth-modal-content .auth-foot a { padding:0;border:0;background:none;color:#2E853C;font:inherit;font-weight:750;text-decoration:none;cursor:pointer; }
        .auth-modal-content .auth-links a:hover,.auth-modal-content .auth-links button:hover,.auth-modal-content .auth-foot a:hover { text-decoration:underline; }
        .auth-modal-content .auth-foot { margin:17px 0 0;color:#709477;text-align:center;font-size:12px;line-height:1.7; }
        .auth-modal-content .auth-foot a { margin-left:4px; }
        .auth-modal-content .auth-reset { padding:13px;border:1px solid #D6EBD9;border-radius:12px;background:#F7FCF7; }
        .auth-modal-content .auth-reset p { margin:0 0 10px;color:#4C7853;font-size:12px;line-height:1.6; }
        .auth-modal-content .auth-reset-actions { display:flex;gap:8px; }
        .auth-modal-content .auth-reset-actions button { flex:1;min-height:38px;border:1px solid #D3E8D6;border-radius:9px;background:#fff;color:#397543;font-size:12px;font-weight:700;cursor:pointer; }
        .auth-modal-content .auth-reset-actions button:first-child { border-color:#B6DFBC;background:#EAF7EC; }
        .auth-modal-content .register-grid { display:grid;grid-template-columns:1fr 1fr;gap:0 13px; }
        .auth-modal-content .register-grid .input-group { min-width:0; }
        .auth-modal-content .register-identity-grid { grid-template-columns:minmax(0,1.45fr) minmax(0,.85fr); }
        .auth-modal-content .register-success { padding:15px;border:1px solid #B9E5BF;border-radius:12px;background:#F3FBF4;color:#245D2C;font-size:14px;line-height:1.8; }
        .auth-modal-content .register-success a { color:#277D35;font-weight:750;text-decoration:none; }
        .auth-modal-footer { margin-top:20px;padding-top:14px;border-top:1px solid rgba(197,226,201,.7);color:#A0BCA4;text-align:center;font-size:8px;font-weight:800;letter-spacing:.17em; }
        .auth-modal-footer span { padding:0 4px;color:#69B977; }
        .auth-modal-content a:focus-visible,.auth-modal-content button:focus-visible { outline:3px solid #40B750;outline-offset:3px; }
        @media(max-width:560px) { .auth-screen { align-items:center;padding:16px 12px; } .auth-modal { height:min(820px,calc(100svh - 32px));max-height:calc(100svh - 32px);padding:20px 21px 15px;border-radius:21px; } .auth-modal-content { flex:1 0 auto; } .auth-screen--register .auth-modal { width:min(100%,520px);height:min(820px,calc(100svh - 32px));max-height:calc(100svh - 32px);padding:18px 25px 13px; } .auth-brand { margin-bottom:19px; } .auth-brand-mark { width:56px;height:56px;border-radius:16px; } .auth-brand-copy strong { font-size:21px; } .auth-title h1 { font-size:27px; } .auth-modal-content .register-grid { grid-template-columns:1fr 1fr;gap:0 10px; } .auth-orb--three { right:-70px;top:10%; } }
        @media(max-height:820px) { .auth-screen { padding-top:12px;padding-bottom:12px; } .auth-modal,.auth-screen--register .auth-modal { padding-top:18px;padding-bottom:14px; } .auth-brand { margin-bottom:12px; } .auth-brand-mark { width:48px;height:48px; } .auth-title h1 { font-size:25px; } .auth-modal-content .auth-title { margin-bottom:12px; } .auth-modal-content .input-group { gap:5px;margin-bottom:9px;font-size:12px; } .auth-modal-content .input-group input { min-height:42px; } .auth-modal-content .auth-submit { min-height:44px; } .auth-modal-content .auth-divider { margin:10px 0; } .auth-modal-content .auth-social { min-height:41px;margin-top:7px; } .auth-modal-content .auth-foot { margin-top:10px; } .auth-modal-footer { margin-top:12px;padding-top:10px; } }
        .auth-screen--register .auth-modal { width:min(100%,520px); overflow:hidden; scrollbar-width:none; padding-top:18px; padding-bottom:14px; }
        .auth-screen--register .auth-modal::-webkit-scrollbar { display:none; }
        .auth-screen--register .auth-modal-content { flex:1 1 auto; justify-content:center; }
        .auth-screen--register .auth-modal-content .auth-title { margin-bottom:12px; }
        .auth-screen--register .auth-modal-content .auth-title h1 { font-size:27px; line-height:1.2; }
        .auth-screen--register .auth-modal-content .auth-title p { margin-top:5px; font-size:13px; }
        .auth-screen--register .auth-modal-content .input-group { gap:5px; margin-bottom:8px; font-size:12px; }
        .auth-screen--register .auth-modal-content .input-group input { min-height:48px; padding:0 14px; font-size:14px; }
        .auth-screen--register .auth-modal-content .auth-password-wrap button { height:30px; }
        .auth-screen--register .auth-modal-content .auth-submit { min-height:43px; margin-top:14px; font-size:14px; }
        .auth-screen--register .auth-modal-content .auth-divider { margin:8px 0; font-size:11px; }
        .auth-screen--register .auth-modal-content .auth-social { min-height:47px; margin-top:10px; font-size:13px; }
        .auth-screen--register .auth-modal-footer { flex:0 0 auto; margin-top:10px; padding-top:9px; font-size:8px; }
        .auth-screen--register .register-social-row { display:grid; grid-template-columns:minmax(0,1fr) minmax(0,1fr); gap:10px; width:100%; }
        .auth-screen--register .register-social-row .auth-social { min-width:0; min-height:47px; margin-top:10px; padding:0 8px; gap:7px; white-space:nowrap; font-size:13px; }
        .auth-screen--register .register-social-row .auth-social svg { flex:0 0 18px; }
        .auth-screen--register .register-social-row .auth-line-logo { flex:0 0 22px; width:22px; height:22px; }
        @media(max-width:380px) { .auth-screen--register .register-social-row { gap:6px; } .auth-screen--register .register-social-row .auth-social { padding:0 4px; gap:4px; font-size:10px; } }
        @media(prefers-reduced-motion:reduce) { .auth-screen { animation:none!important; background-position:50% 50%; } .auth-backdrop::before,.auth-modal,.auth-particle { animation:none!important; } .auth-particle { opacity:.3; } .auth-modal-content * { transition:none!important; } }
        /* Keep auth popup dimensions and control sizing stable across viewport changes. */
        /* Fit both auth popups to the viewport without requiring wheel scrolling. */
        .auth-screen { min-height:100svh; height:100svh; overflow:hidden; }
        .auth-modal,.auth-screen--register .auth-modal {
          width:520px; max-width:calc(100vw - 24px);
          height:min(760px,calc(100svh - 32px)); min-height:0;
          max-height:calc(100svh - 32px); flex:0 1 auto;
          padding:30px 38px 22px; overflow:hidden;
        }
        .auth-screen--register .auth-modal { padding:30px 38px 22px; }
        .auth-modal-content,.auth-screen--register .auth-modal-content {
          flex:1 1 auto; min-height:0; justify-content:center;
        }
        .auth-modal-footer { flex:0 0 auto; }
        .auth-modal-content .auth-home-link { margin-top:26px; font-size:15px; font-weight:800; line-height:1.5; }
        @media(max-width:560px) {
          .auth-screen { align-items:center; padding:12px; }
          .auth-modal,.auth-screen--register .auth-modal {
            width:520px; max-width:calc(100vw - 24px);
            height:min(760px,calc(100svh - 24px)); max-height:calc(100svh - 24px);
            padding:24px 24px 18px;
          }
        }
        @media(max-height:680px) {
          .auth-modal,.auth-screen--register .auth-modal { padding-top:12px; padding-bottom:10px; }
          .auth-modal-content .auth-brand { margin-bottom:8px; }
          .auth-modal-content .auth-brand-mark { width:42px; height:42px; }
          .auth-modal-content .auth-title { margin-bottom:8px; }
          .auth-modal-content .input-group { gap:4px; margin-bottom:6px; }
          .auth-modal-content .input-group input { min-height:38px; }
          .auth-modal-content .auth-submit { min-height:40px; margin-top:8px; }
          .auth-modal-content .auth-divider { margin:6px 0; }
          .auth-modal-content .auth-social { min-height:38px; margin-top:6px; }
          .auth-modal-content .auth-home-link { margin-top:12px; }
          .auth-modal-footer { margin-top:8px; padding-top:7px; }
        }
        /* Scale the complete form as one unit so every control keeps its proportions. */
        .auth-modal-inner {
          display:flex;
          flex:1 1 auto;
          flex-direction:column;
          justify-content:center;
          width:100%;
          min-height:0;
          zoom:clamp(.68,calc((100svh - 140px) / 760px),.88);
        }
        .auth-modal-content { flex:1 1 auto; min-height:0; justify-content:center; }
        .auth-modal-inner .auth-modal-footer { flex:0 0 auto; }
        .auth-screen--register .auth-modal-inner {
          zoom:clamp(.68,calc((100svh - 140px) / 760px),.88);
        }
        /* Slightly larger register typography while preserving the current group scale. */
        .auth-screen--register .auth-modal-content .auth-title h1 { font-size:29px; }
        .auth-screen--register .auth-modal-content .auth-title p { font-size:14px; }
        .auth-screen--register .auth-modal-content .input-group { font-size:13px; }
        .auth-screen--register .auth-modal-content .input-group input { font-size:15px; }
        .auth-screen--register .auth-modal-content .auth-submit { font-size:15px; }
        .auth-screen--register .auth-modal-content .auth-divider { font-size:12px; }
        .auth-screen--register .auth-modal-content .auth-social { font-size:14px; }
        .auth-screen--register .auth-modal-content .auth-links,
        .auth-screen--register .auth-modal-content .auth-foot { font-size:13px; }
        .auth-screen--register .auth-modal-content .auth-home-link { font-size:15px; }
        .auth-screen--register .auth-modal-footer { font-size:9px; }
      `}</style>
    </main>
  );
}
