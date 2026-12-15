'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useAuth } from '@/lib/auth.jsx';
import { Brand, BrandMark, Veins } from '@/components/Brand.jsx';
import { ArrowRightIcon, CheckIcon, ChatIcon, GlobeIcon, ListIcon, PhoneIcon, UsersIcon } from '@/components/Icons.jsx';

const LOGIN_SLOGANS = [
  'ทุกสายเข้า\nมีคนรับเสมอ',
  'เช็กแต้ม ถามราคา\nตอบได้ทันที',
  'ลดสายล้น\nช่วงเร่งด่วน',
  'รับสาย 24 ชม.\nไม่มีวันหยุด',
];

const FEATURES = [
  { icon: <PhoneIcon width={22} height={22} />, title: 'รับหลายสายพร้อมกัน', subtitle: 'ไม่มีสายรอคิว ไม่มีสายหลุด', detail: 'Voicebot รับสายเข้าได้หลายคู่สายพร้อมกัน (Concurrent Call) ขยายตามปริมาณจริง ช่วงเร่งด่วนลูกค้าก็ไม่ต้องรอคิว และเปิดบริการได้ 24 ชม.' },
  { icon: <UsersIcon width={22} height={22} />, title: 'รู้จักสมาชิกจากเบอร์โทร', subtitle: 'ทักด้วยชื่อตั้งแต่ประโยคแรก', detail: 'เทียบเบอร์ที่โทรเข้ากับข้อมูลสมาชิก ถ้าเป็นเบอร์ในระบบทักด้วยชื่อได้ทันที ถ้าเป็นเบอร์ใหม่ก็ถามเลขสมาชิกแล้วยืนยันตัวตนให้' },
  { icon: <ListIcon width={22} height={22} />, title: 'ตอบคำถามจากข้อมูลจริง', subtitle: 'แต้มสะสม · ราคาน้ำมันวันนี้', detail: 'ดึงข้อมูลจากระบบหลังบ้านผ่าน API แล้วตอบเป็นเสียงภาษาไทยทันที เช่น แต้มคงเหลือ วันหมดอายุแต้ม และราคาน้ำมันแต่ละชนิด ไม่เดาข้อมูลเอง' },
  { icon: <GlobeIcon width={22} height={22} />, title: 'ส่งข้อมูลทางอีเมล', subtitle: 'ทวนอีเมลทีละตัวก่อนส่ง', detail: 'ลูกค้าขอรายละเอียดเพิ่มเติมได้ในสาย น้องไอติม เก็บอีเมล ทวนให้ยืนยัน แล้วส่งเอกสารให้อัตโนมัติหลังวางสาย พร้อมบันทึกผลลง CRM' },
];

const DEMOS = [
  {
    label: 'เช็กพอยท์',
    status: 'สมาชิก',
    transcript: [
      ['bot', 'สวัสดีค่ะ ศูนย์บริการลูกค้า น้องไอติมยินดีให้บริการค่ะ วันนี้ให้ช่วยเรื่องอะไรดีคะ'],
      ['customer', 'อยากเช็กแต้มสะสมครับ เลขสมาชิก 123456'],
      ['bot', 'คุณสมชายมีแต้มคงเหลือ 1,250 แต้ม หมดอายุ 31 มีนาคม 2570 ค่ะ ทุก 100 แต้มแลกส่วนลดน้ำมันได้ 10 บาทค่ะ'],
    ],
    summary: 'คุณสมชาย (สมาชิก 123456) เช็กแต้มสะสม แจ้งยอด 1,250 แต้ม หมดอายุ 31 มี.ค. 2570 พร้อมอัตราแลก 100 แต้ม = ส่วนลด 10 บาท ปิดสายเรียบร้อย',
    tag: 'ตอบคำถามแล้ว',
  },
  {
    label: 'สอบถามราคาน้ำมัน',
    status: 'สอบถามทั่วไป',
    transcript: [
      ['bot', 'สวัสดีค่ะ ศูนย์บริการลูกค้า น้องไอติมยินดีให้บริการค่ะ'],
      ['customer', 'วันนี้แก๊สโซฮอล์ 95 ลิตรละเท่าไหร่ แล้วดีเซลล่ะครับ'],
      ['bot', 'วันนี้แก๊สโซฮอล์ 95 ลิตรละ 35.05 บาท ดีเซล B7 ลิตรละ 31.94 บาทค่ะ'],
    ],
    summary: 'ผู้โทรสอบถามราคาน้ำมันวันนี้ แจ้งราคาแก๊สโซฮอล์ 95 และดีเซล B7 จากระบบราคาล่าสุด ไม่มีเรื่องต้องติดตามต่อ',
    tag: 'ตอบคำถามแล้ว',
  },
  {
    label: 'ส่งข้อมูลทางอีเมล',
    status: 'สมาชิก',
    transcript: [
      ['customer', 'อยากได้รายละเอียดโปรโมชันสมาชิก ส่งทางอีเมลได้ไหมครับ'],
      ['bot', 'ได้ค่ะ รบกวนสะกดอีเมลทีละตัวค่ะ'],
      ['bot', 'ทวนนะคะ ดี อี เอ็ม โอ แอท อี เอ็กซ์ เอ ดับเบิลยู พี แอล อี จุด ซีโอเอ็ม ถูกต้องไหมคะ จะส่งข้อมูลให้ภายในวันนี้ค่ะ'],
    ],
    summary: 'สมาชิกขอรายละเอียดโปรโมชันสมาชิกทางอีเมล ยืนยันอีเมล demo@example.com แล้ว ระบบส่งเอกสารอัตโนมัติหลังวางสาย',
    tag: 'ส่งอีเมลแล้ว',
  },
];

const CONNECT_STEPS = [
  { number: '01', title: 'ลูกค้าโทรเข้าเบอร์ Call Center', detail: 'ลูกค้าโทรเข้าเบอร์เดิมของบริษัทตามปกติ ไม่ต้องเปลี่ยนหรือประกาศเบอร์ใหม่' },
  { number: '02', title: 'ITTS Cloud PBX → SIP Trunk', detail: 'ส่งสายเข้า Voicebot ตามเวลาหรือเงื่อนไขที่ตั้งไว้ เช่น สายล้น หรือนอกเวลาทำการ' },
  { number: '03', title: 'Botnoi Voicebot', detail: 'ฟัง ถาม ตอบภาษาไทยด้วยเสียงที่เป็นธรรมชาติ (STT · AI Agent · TTS) ดึงข้อมูลแต้มและราคาผ่าน API' },
  { number: '04', title: 'อีเมล + CRM + ส่งต่อเจ้าหน้าที่', detail: 'ส่งข้อมูลให้ลูกค้าทางอีเมล บันทึกผลลง CRM และโอนสายให้เจ้าหน้าที่เมื่อลูกค้าต้องการคุยกับคน' },
];

export default function Landing() {
  const howRef = useRef(null);
  const [activeDemo, setActiveDemo] = useState(0);
  const [sloganIndex, setSloganIndex] = useState(0);
  const [typedSlogan, setTypedSlogan] = useState('');
  const [isDeletingSlogan, setIsDeletingSlogan] = useState(false);
  const [activeFeatureIndex, setActiveFeatureIndex] = useState(0);
  const [showFeatureDetail, setShowFeatureDetail] = useState(false);
  const { user, signOut } = useAuth();
  const [signingOut, setSigningOut] = useState(false);
  const [signOutError, setSignOutError] = useState(false);

  useEffect(() => {
    const currentSlogan = LOGIN_SLOGANS[sloganIndex];
    const delay = !isDeletingSlogan && typedSlogan === currentSlogan ? 1750 : isDeletingSlogan ? 38 : 82;
    if (isDeletingSlogan && typedSlogan === '') {
      setIsDeletingSlogan(false);
      setSloganIndex((index) => (index + 1) % LOGIN_SLOGANS.length);
      return;
    }
    const timer = window.setTimeout(() => {
      if (!isDeletingSlogan && typedSlogan === currentSlogan) setIsDeletingSlogan(true);
      else if (isDeletingSlogan) setTypedSlogan((value) => Array.from(value).slice(0, -1).join(''));
      else setTypedSlogan(Array.from(currentSlogan).slice(0, Array.from(typedSlogan).length + 1).join(''));
    }, delay);
    return () => window.clearTimeout(timer);
  }, [sloganIndex, typedSlogan, isDeletingSlogan]);
  const ctaHref = user ? '/dashboard' : '/login';
  const ctaLabel = user ? 'ไปที่ Dashboard' : 'เข้าสู่ระบบ';
  const demo = DEMOS[activeDemo];
  const activeFeature = FEATURES[activeFeatureIndex];

  async function handleSignOut() {
    setSigningOut(true);
    setSignOutError(false);
    try {
      const result = await signOut();
      if (result?.error) setSignOutError(true);
    } catch {
      setSignOutError(true);
    } finally {
      setSigningOut(false);
    }
  }

  return (
    <div className="landing">
      <style jsx global>{`
        .landing { background: #EFF1F5; color: #121E47; }
        .landing .lp-hero { isolation: isolate; background: radial-gradient(ellipse at 78% 18%, rgba(21,193,181,.2), transparent 34%), radial-gradient(ellipse at 8% 90%, rgba(255,255,255,.07), transparent 34%), linear-gradient(135deg,#101C42 0%,#121F48 52%,#101C42 100%); }
        .landing .lp-hero::after { content: ''; position: absolute; inset: 0; pointer-events: none; opacity: .16; background-image: linear-gradient(rgba(255,255,255,.035) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.035) 1px,transparent 1px); background-size: 54px 54px; mask-image: linear-gradient(to bottom,black,transparent 82%); }
        .landing .lp-nav { border-bottom: 1px solid rgba(207,215,232,.14); }
        .landing .lp-hero-inner { gap: clamp(36px,5vw,72px); padding-top: clamp(56px,7vw,88px); padding-bottom: clamp(76px,9vw,120px); }
        .landing .lp-hero-text { max-width: 590px; }
        .landing .lp-badge { letter-spacing: .015em; backdrop-filter: blur(12px); box-shadow: inset 0 1px rgba(255,255,255,.08); }
        .landing .lp-hero h1 { letter-spacing: -.035em; line-height: 1.18; text-wrap: balance; }
        .landing .lp-hero h1 em { color: #CFD7E8; text-shadow: 0 0 34px rgba(21,193,181,.2); }
        .landing .lp-lead { color: #BEC5D3; max-width: 520px; }
        .landing .lp-mock { filter: drop-shadow(0 30px 55px rgba(15,26,61,.25)); }
        .landing .lp-call { border: 1px solid rgba(255,255,255,.65); background: linear-gradient(145deg,#fff 0%,#E8ECF4 100%); box-shadow: 0 22px 50px rgba(15,26,61,.24),inset 0 1px #fff; }
        .landing .lp-demo-tabs { display: flex; flex-wrap: wrap; gap: 7px; margin: 0 0 16px; }
        .landing .lp-bubble { box-shadow: 0 2px 8px rgba(16,28,65,.05); }
        .landing .lp-line { border: 1px solid rgba(255,255,255,.72); background: linear-gradient(145deg,#13204C,#111D44); color: #ECEFF6; box-shadow: 0 24px 55px rgba(15,26,61,.3); }
        .landing .lp-line-head .ok { color: #CFD7E8; }
        .landing .lp-section { padding-top: clamp(72px,8vw,108px); padding-bottom: clamp(72px,8vw,108px); }
        .landing .lp-section-head { margin-bottom: 42px; }
        .landing .lp-h2 { letter-spacing: -.025em; text-wrap: balance; }
        .landing .lp-section-head p { max-width: 590px; }
        .landing .lp-feature { border: 1px solid #D7DDE8; border-radius: 20px; background: linear-gradient(145deg,#fff 0%,#F4F6FA 100%); box-shadow: 0 8px 24px rgba(18,31,73,.045); }
        .landing .lp-feature:hover { transform: translateY(-5px); border-color: #CFD7E8; box-shadow: 0 18px 38px rgba(18,31,73,.1); }
        .landing .lp-feature-icon { border: 1px solid rgba(21,193,181,.28); background: linear-gradient(145deg,#13214E,#111D43); box-shadow: 0 8px 18px rgba(17,29,67,.12); }
        .landing .lp-how { background: linear-gradient(180deg,#E8EAEF,#F1F3F8); border-color: #D4D9E3; }
        .landing .lp-how article.card { border: 1px solid #D2D8E4; border-radius: 18px; background: linear-gradient(145deg,#fff,#F1F3F8); box-shadow: 0 8px 22px rgba(18,31,73,.05); transition: transform .22s ease,box-shadow .22s ease; }
        .landing .lp-how article.card:hover { transform: translateY(-4px); box-shadow: 0 16px 32px rgba(18,31,73,.1); }
        .landing .lp-section[aria-labelledby="pricing-title"] article.card { border-radius: 20px !important; background: linear-gradient(150deg,#fff,#F2F4F9); box-shadow: 0 10px 28px rgba(18,31,73,.055); transition: transform .22s ease,box-shadow .22s ease; }
        .landing .lp-section[aria-labelledby="pricing-title"] article.card:hover { transform: translateY(-4px); box-shadow: 0 18px 38px rgba(18,31,73,.11); }
        .landing .lp-section[aria-labelledby="pricing-title"] article.card[style*="2px solid"] { background: radial-gradient(ellipse at 100% 0%,rgba(207,215,232,.2),transparent 46%),linear-gradient(145deg,#fff,#ECEFF5); }
        .landing .lp-section[aria-labelledby="pricing-title"] .card { border: 1px solid #D3D9E5; border-radius: 20px; box-shadow: 0 12px 32px rgba(18,31,73,.06); }
        .landing .lp-band { border: 1px solid rgba(207,215,232,.25); background: radial-gradient(ellipse at 90% 0%,rgba(21,193,181,.2),transparent 42%),linear-gradient(125deg,#121F49,#101B40); box-shadow: 0 24px 60px rgba(17,29,67,.16); }
        .landing .lp-footer { color: #596886; }
        .landing a:focus-visible,.landing button:focus-visible,.landing input:focus-visible { outline: 3px solid #15C1B5; outline-offset: 3px; }
        @media (max-width: 700px) {
          .landing .lp-hero-inner { gap: 36px; }
          .landing .lp-mock { max-width: none; }
          .landing .lp-line { margin-left: 12px; }
          .landing .lp-section-head { margin-bottom: 28px; }
        }
        @media (prefers-reduced-motion: reduce) {
          .landing .lp-feature,.landing .lp-how article.card,.landing .lp-section[aria-labelledby="pricing-title"] article.card { transition: none; }
          .landing .lp-feature:hover,.landing .lp-how article.card:hover,.landing .lp-section[aria-labelledby="pricing-title"] article.card:hover { transform: none; }
        }
        .landing .lp-account { display:flex; align-items:center; gap:8px; flex-shrink:0; }
        .landing .lp-account .btn { white-space:nowrap; }
        .landing .lp-auth-error { margin:0; padding:8px 16px; color:#8d2e2a; background:#fff0ef; text-align:center; }
        @media (max-width:520px) {
          .landing .lp-nav { flex-wrap:wrap; gap:8px; }
          .landing .lp-account { margin-left:auto; }
          .landing .lp-account .btn { padding-inline:10px; }
        }
      `}</style>
      <style jsx global>{`
        .landing { overflow-x: clip; overflow-y: visible; background: #EBEDF2; }
        .landing .lp-dark.lp-hero {
          position: relative; min-height: 650px; overflow: hidden;
          background:
            radial-gradient(ellipse at 78% 16%, rgba(21,193,181,.24), transparent 30%),
            radial-gradient(ellipse at 8% 86%, rgba(255,255,255,.08), transparent 32%),
            linear-gradient(125deg,#101B3F 0%,#111D44 48%,#101B40 100%);
        }
        .landing .lp-hero::before {
          content:''; position:absolute; inset:0; pointer-events:none; opacity:.22;
          background:
            radial-gradient(ellipse at 82% 42%, transparent 0 22%, rgba(207,215,232,.12) 22.1%, transparent 22.35%),
            linear-gradient(132deg, transparent 0 57%, rgba(207,215,232,.16) 57.1%, transparent 57.3% 60%, rgba(207,215,232,.08) 60.1%, transparent 60.25%);
          mask-image:linear-gradient(100deg,transparent 8%,#0F1A3D 60%,#0F1A3D);
        }
        .landing .lp-hero::after { opacity:.1; background-size:44px 44px; }
        .landing .lp-nav {
          position:fixed; top:0; left:0; right:0; z-index:100;
          width:100%; max-width:none; margin:0 auto;
          padding:14px clamp(20px,4.5vw,64px); min-height:78px;
          display:flex; align-items:center; justify-content:space-between;
          border-bottom:1px solid rgba(207,215,232,.2);
          background:rgba(16,27,63,.78); backdrop-filter:blur(22px) saturate(145%);
          -webkit-backdrop-filter:blur(22px) saturate(145%);
          box-shadow:0 12px 32px rgba(15,26,61,.12);
          transition:background .25s ease,border-color .25s ease,box-shadow .25s ease;
        }
        .landing .lp-nav::before {
          content:''; position:absolute; inset:0; pointer-events:none; opacity:.32;
          background:linear-gradient(105deg,rgba(255,255,255,.035),transparent 36%,rgba(207,215,232,.045));
        }
        .landing .lp-nav > * { position:relative; z-index:1; }
        .landing .lp-nav a:focus-visible { outline-color:#CFD7E8; }
        .landing .lp-hero-inner { padding-top:clamp(112px,12vw,150px); }
        .landing [id$="-title"] { scroll-margin-top:104px; }
        .landing .lp-nav-links { display:flex; align-items:center; gap:clamp(14px,2.4vw,32px); margin-left:auto; margin-right:28px; }
        .landing .lp-nav-links a { color:#B4BCCD; font-size:13px; text-decoration:none; transition:color .2s ease; }
        .landing .lp-nav-links a:hover { color:#CFD7E8; }
        .landing .lp-hero-inner {
          position:relative; z-index:1; max-width:1320px; margin:0 auto;
          padding:clamp(58px,7vw,92px) clamp(20px,4.5vw,64px) clamp(66px,7vw,88px);
          gap:clamp(36px,5vw,76px); align-items:center;
        }
        .landing .lp-hero-text { animation:lpRise .7s cubic-bezier(.2,.7,.2,1) both; }
        .landing .lp-badge {
          display:inline-flex; align-items:center; gap:9px; padding:8px 13px;
          border:1px solid rgba(207,215,232,.28); border-radius:999px;
          color:#CFD7E8; background:rgba(207,215,232,.08); font-size:12px;
          letter-spacing:.025em;
        }
        .landing .lp-badge::before { content:''; width:6px; height:6px; border-radius:50%; background:#CFD7E8; box-shadow:0 0 0 4px rgba(207,215,232,.12); }
        .landing .lp-hero h1 { margin-top:22px; font-size:clamp(42px,5.3vw,68px); line-height:1.16; letter-spacing:-.045em; }
        .landing .lp-hero h1 em { font-style:normal; background:linear-gradient(110deg,#CFD7E8,#15C1B5 55%,#CFD7E8); -webkit-background-clip:text; background-clip:text; color:transparent; }
        .landing .lp-lead { margin-top:18px; font-size:clamp(15px,1.35vw,17px); line-height:1.85; color:#B6BECF; }
        .landing .lp-cta { margin-top:28px; gap:10px; }
        .landing .lp-cta .btn { border-radius:999px; min-height:50px; padding-inline:23px; }
        .landing .lp-cta .btn-gold { color:#111D44; background:linear-gradient(115deg,#CFD7E8,#15C1B5); box-shadow:0 10px 28px rgba(21,193,181,.2); }
        .landing .lp-cta .btn-gold:hover { transform:translateY(-2px); box-shadow:0 14px 34px rgba(21,193,181,.3); }
        .landing .lp-mock { animation:lpRise .85s .12s cubic-bezier(.2,.7,.2,1) both; }
        .landing .lp-call { border-radius:22px; padding:22px; border:1px solid rgba(255,255,255,.72); }
        .landing .lp-call-head { margin-bottom:18px; }
        .landing .lp-demo-tabs { gap:6px; margin-bottom:14px; }
        .landing .lp-demo-tabs button { transition:background .2s ease,border-color .2s ease,color .2s ease,transform .2s ease; }
        .landing .lp-demo-tabs button:hover { transform:translateY(-1px); }
        .landing .lp-bubbles { gap:9px; }
        .landing .lp-bubble { border-radius:13px !important; line-height:1.6; }
        .landing .lp-bubble.bot { border:1px solid #D7DDE9; }
        .landing .lp-bubble.customer { background:#121F49; color:#fff; }
        .landing .lp-line { margin-left:clamp(18px,4vw,54px); margin-top:-4px; border-radius:18px; padding:18px 20px; border-color:rgba(207,215,232,.28); }
        .landing .lp-proof {
          max-width:1200px; margin:-1px auto 0; padding:20px clamp(20px,4vw,48px);
          display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:12px;
          border-bottom:1px solid #D3D8E2;
        }
        .landing .lp-proof-item { display:flex; align-items:center; justify-content:center; gap:10px; min-width:0; color:#455067; font-size:13px; }
        .landing .lp-proof-item strong { color:#13204B; font-size:15px; font-weight:750; }
        .landing .lp-proof-mark { width:28px; height:28px; display:grid; place-items:center; border-radius:9px; color:#12A79D; background:linear-gradient(145deg,#E1E6EF,#CFD7E8); border:1px solid #CFD7E8; flex-shrink:0; }
        .landing .lp-section { max-width:1280px; padding:clamp(42px,5.2vw,68px) clamp(20px,4.5vw,56px); }
        .landing .lp-section-head { gap:7px; margin-bottom:24px; max-width:700px; }
        .landing .lp-section-head .eyebrow { text-transform:uppercase; letter-spacing:.12em; font-size:11px; }
        .landing .lp-h2 { font-size:clamp(27px,3.2vw,38px); line-height:1.28; letter-spacing:-.035em; }
        .landing .lp-section-head p { font-size:15px; line-height:1.7; }
        .landing .lp-features { gap:14px; }
        .landing .lp-feature {
          position:relative; isolation:isolate; overflow:hidden; padding:22px;
          border:1px solid #D3D9E5; border-radius:17px;
          background:linear-gradient(145deg,rgba(255,255,255,.98),rgba(241,243,248,.96));
          box-shadow:0 5px 18px rgba(18,31,73,.045);
          transition:transform .28s cubic-bezier(.2,.7,.2,1),border-color .28s,box-shadow .28s;
        }
        .landing .lp-feature::after {
          content:''; position:absolute; z-index:-1; inset:0; opacity:.13; pointer-events:none;
          background:linear-gradient(125deg,transparent 18%,rgba(21,193,181,.22) 18.2%,transparent 18.5% 62%,rgba(21,193,181,.16) 62.2%,transparent 62.5%);
        }
        .landing .lp-feature:hover { transform:translateY(-4px); border-color:#CFD7E8; box-shadow:0 16px 34px rgba(18,31,73,.1); }
        .landing .lp-feature-icon { width:44px; height:44px; border-radius:13px; color:#CFD7E8; background:linear-gradient(145deg,#152353,#101C42); }
        .landing .lp-feature h3 { font-size:16px; margin-top:2px; }
        .landing .lp-feature p { font-size:13px; line-height:1.75; color:#4A566E; }
        .landing .lp-how { background:linear-gradient(180deg,#E0E3EA,#ECEEF3); border-top:1px solid #CDD3DF; border-bottom:1px solid #CDD3DF; }
        .landing .lp-how .lp-section { padding-top:clamp(42px,5vw,64px); padding-bottom:clamp(42px,5vw,64px); }
        .landing .lp-how .lp-section {
          width:100%; max-width:1480px; padding-left:clamp(22px,3vw,42px); padding-right:clamp(22px,3vw,42px);
        }
        .landing .lp-steps-grid {
          display:grid; grid-template-columns:repeat(4,minmax(0,1fr)); gap:34px;
          align-items:stretch; overflow:visible;
        }
        .landing .lp-how article.card {
          position:relative; z-index:1; padding:19px !important; border-radius:16px !important;
          border:1px solid #CAD1E0; background:linear-gradient(145deg,#fff,#EFF2F7);
          box-shadow:0 6px 18px rgba(18,31,73,.05); overflow:visible !important;
          transition:transform .3s cubic-bezier(.2,.7,.2,1),box-shadow .3s ease,border-color .3s ease;
          animation:lpStepEnter .65s cubic-bezier(.2,.7,.2,1) both;
        }
        .landing .lp-how article.card:nth-child(2) { animation-delay:.09s; }
        .landing .lp-how article.card:nth-child(3) { animation-delay:.18s; }
        .landing .lp-how article.card:nth-child(4) { animation-delay:.27s; }
        .landing .lp-how article.card:hover { z-index:2; transform:translateY(-6px); border-color:#CFD7E8; box-shadow:0 18px 34px rgba(18,31,73,.12); }
        .landing .lp-step-arrow {
          position:absolute; z-index:4; top:50%; right:-17px; transform:translate(50%,-50%);
          display:grid; place-items:center; width:28px; height:28px; border-radius:50%;
          color:#15BBB0; font-size:17px; line-height:1;
          border:1px solid rgba(21,193,181,.48); background:#EBEEF4;
          box-shadow:0 4px 12px rgba(19,33,77,.12);
          animation:lpArrowPulse 2.4s ease-in-out infinite;
        }
        .landing .lp-step-arrow::after {
          content:''; position:absolute; inset:-5px; border:1px solid rgba(21,193,181,.22);
          border-radius:50%; animation:lpArrowRipple 2.4s ease-out infinite;
        }
        .landing .lp-how article.card > span:first-child { width:34px !important; height:34px !important; border-radius:10px !important; margin-bottom:12px !important; background:linear-gradient(145deg,#142251,#101C42) !important; color:#CFD7E8 !important; }
        .landing .lp-how article.card h3 { font-size:15px !important; }
        .landing .lp-how article.card p { font-size:13px !important; }
        .landing .lp-section[aria-labelledby="pricing-title"] { padding-top:clamp(42px,5vw,68px); }
        .landing .lp-section[aria-labelledby="pricing-title"] article.card {
          padding:21px !important; border-radius:17px !important; border:1px solid #D1D7E3 !important;
          background:linear-gradient(145deg,#fff,#F0F3F8); box-shadow:0 6px 20px rgba(18,31,73,.05);
          transition:transform .25s ease,box-shadow .25s ease,border-color .25s ease;
        }
        .landing .lp-section[aria-labelledby="pricing-title"] article.card:hover { transform:translateY(-4px); box-shadow:0 16px 34px rgba(18,31,73,.1); border-color:#CFD7E8 !important; }
        .landing .lp-section[aria-labelledby="pricing-title"] article.card[style*="2px solid"] {
          background:radial-gradient(ellipse at 100% 0%,rgba(207,215,232,.24),transparent 48%),linear-gradient(145deg,#fff,#E4E8F0);
          border:1px solid #15C1B5 !important; box-shadow:0 12px 30px rgba(21,193,181,.13);
        }
        .landing .lp-section[aria-labelledby="pricing-title"] article.card h3 { letter-spacing:-.02em; }
        .landing .lp-section[aria-labelledby="pricing-title"] .card {
          border-radius:18px; border:1px solid #CFD5E2; box-shadow:0 8px 24px rgba(18,31,73,.055);
          background:linear-gradient(145deg,#fff,#F4F6F9);
        }
        .landing .lp-section[aria-labelledby="pricing-title"] input[type="range"] { height:6px; }
        .landing .lp-section[aria-labelledby="pricing-title"] input[type="range"]::-webkit-slider-thumb { width:18px; height:18px; border-radius:50%; border:3px solid #fff; box-shadow:0 1px 6px rgba(15,26,61,.25); }
        .landing .lp-section[aria-labelledby="pricing-title"] .card > div[style*="background: rgb(238,241,247)"] { border:1px solid #CFD7E8; background:linear-gradient(135deg,#EBEEF4,#DCE1EC) !important; }
        .landing .lp-band-wrap { max-width:1280px; padding:clamp(36px,4vw,54px) clamp(20px,4.5vw,56px); }
        .landing .lp-band {
          border-radius:22px; padding:clamp(28px,4vw,44px);
          background:radial-gradient(ellipse at 88% 10%,rgba(21,193,181,.22),transparent 42%),linear-gradient(125deg,#121F49,#101B40);
          border:1px solid rgba(207,215,232,.28); box-shadow:0 22px 50px rgba(17,29,67,.16);
        }
        .landing .lp-band h2 { font-size:clamp(23px,2.8vw,30px); }
        .landing .lp-band p { font-size:14px; line-height:1.7; color:#B3BBCC; }
        .landing .lp-band .btn { border-radius:999px; }
        .landing .lp-footer { max-width:1280px; padding:0 clamp(20px,4.5vw,56px) 24px; font-size:12px; }
        .landing a:focus-visible,.landing button:focus-visible,.landing input:focus-visible { outline:3px solid #15C1B5; outline-offset:3px; }
        @keyframes lpRise { from { opacity:0; transform:translateY(16px); } to { opacity:1; transform:translateY(0); } }
        @keyframes lpStepEnter { from { opacity:0; transform:translateY(18px) scale(.985); } to { opacity:1; transform:translateY(0) scale(1); } }
        @keyframes lpArrowPulse { 0%,100% { box-shadow:0 4px 12px rgba(19,33,77,.12); } 50% { box-shadow:0 5px 18px rgba(21,193,181,.28); } }
        @keyframes lpArrowRipple { 0% { opacity:.65; transform:scale(.82); } 80%,100% { opacity:0; transform:scale(1.42); } }
        @media (max-width:900px) {
          .landing .lp-steps-grid { grid-template-columns:repeat(2,minmax(0,1fr)); }
          .landing .lp-steps-grid article:nth-child(2) .lp-step-arrow { display:none; }
          .landing .lp-nav-links { gap:14px; margin-right:16px; }
          .landing .lp-hero-inner { padding-top:58px; }
        }
        @media (max-width:700px) {
          .landing .lp-nav { min-height:72px; }
          .landing .lp-nav-links { display:none; }
          .landing .lp-hero-inner { gap:34px; padding-top:46px; padding-bottom:54px; }
          .landing .lp-hero h1 { font-size:clamp(39px,10vw,54px); }
          .landing .lp-call { padding:16px; }
          .landing .lp-line { margin-left:10px; padding:15px; }
          .landing .lp-proof { padding:16px 18px; gap:8px; }
          .landing .lp-proof-item { flex-direction:column; text-align:center; gap:5px; font-size:11px; }
          .landing .lp-proof-item strong { font-size:13px; }
          .landing .lp-section { padding:42px 18px; }
          .landing .lp-section-head { margin-bottom:20px; }
          .landing .lp-features { grid-template-columns:repeat(2,minmax(0,1fr)); gap:10px; }
          .landing .lp-feature { padding:16px; gap:9px; }
          .landing .lp-feature h3 { font-size:14px; }
          .landing .lp-feature p { font-size:12px; }
          .landing .lp-how .lp-section { padding:42px 18px; }
          .landing .lp-band-wrap { padding:34px 18px; }
        }
        @media (max-width:420px) {
          .landing .lp-steps-grid { grid-template-columns:1fr; gap:14px; }
          .landing .lp-step-arrow {
            display:grid !important; top:auto; right:50%; bottom:-20px;
            transform:translate(50%,50%) rotate(90deg);
          }
          .landing .lp-steps-grid article:last-child .lp-step-arrow { display:none !important; }
          .landing .lp-features { grid-template-columns:1fr; }
          .landing .lp-proof { padding-inline:10px; }
          .landing .lp-cta { align-items:stretch; flex-direction:column; }
          .landing .lp-cta .btn { width:100%; }
        }
        @media (prefers-reduced-motion:reduce) {
          .landing .lp-hero-text,.landing .lp-mock,.landing .lp-how article.card { animation:none; }
          .landing .lp-step-arrow,.landing .lp-step-arrow::after { animation:none; }
          .landing .lp-feature,.landing .lp-how article.card,.landing .lp-section[aria-labelledby="pricing-title"] article.card,.landing .lp-demo-tabs button,.landing .lp-cta .btn-gold { transition:none; }
          .landing .lp-feature:hover,.landing .lp-how article.card:hover,.landing .lp-section[aria-labelledby="pricing-title"] article.card:hover,.landing .lp-cta .btn-gold:hover { transform:none; }
        }
      `}</style>
      <style jsx global>{`
        /* Luxury landing refinements */
        .landing .lp-nav { isolation:isolate; }
        .landing .lp-nav::after {
          content:''; position:absolute; left:clamp(20px,4.5vw,64px); right:clamp(20px,4.5vw,64px); bottom:-1px;
          height:1px; background:linear-gradient(90deg,transparent,rgba(207,215,232,.55),transparent);
          pointer-events:none;
        }
        .landing .lp-nav-links a { position:relative; padding:9px 0; }
        .landing .lp-nav-links a::after {
          content:''; position:absolute; left:0; right:100%; bottom:2px; height:1px;
          background:linear-gradient(90deg,#15C1B5,#CFD7E8); transition:right .28s cubic-bezier(.2,.7,.2,1);
        }
        .landing .lp-nav-links a:hover::after { right:0; }
        .landing .lp-overview-shell {
          position:relative; isolation:isolate; max-width:1280px; margin:26px auto 34px;
          padding:8px 0; overflow:visible; border:0; border-radius:0;
          background:transparent; box-shadow:none;
        }
        .landing .lp-overview-shell::before { content:none; }
        .landing .lp-overview-shell .lp-section {
          max-width:none; padding:clamp(34px,4vw,54px) clamp(22px,4.5vw,58px);
        }
        .landing .lp-overview-shell .lp-feature-section { border-bottom:1px solid rgba(21,193,181,.25); }
        .landing .lp-overview-shell .lp-section-head { margin-bottom:24px; }
        .landing .lp-overview-shell .lp-how { background:transparent; border:0; }
        .landing .lp-overview-shell .lp-how .lp-section { padding-top:clamp(32px,4vw,48px); padding-bottom:clamp(34px,4vw,50px); }
        .landing .lp-overview-shell .lp-how article.card {
          min-height:188px; border:1px solid rgba(120,223,209,.58);
          background:linear-gradient(145deg,rgba(255,255,255,.92),rgba(239,242,247,.88));
          box-shadow:0 10px 28px rgba(19,32,76,.055),inset 0 1px rgba(255,255,255,.9);
          transition:transform .3s cubic-bezier(.2,.7,.2,1),box-shadow .3s ease,border-color .3s ease;
        }
        .landing .lp-overview-shell .lp-how article.card:hover {
          transform:translateY(-5px); border-color:#15C1B5; box-shadow:0 18px 36px rgba(19,32,76,.11);
        }
        .landing .lp-overview-shell .lp-how article.card > span:first-child {
          box-shadow:0 5px 14px rgba(18,30,71,.13); border:1px solid rgba(21,193,181,.18);
        }
        .landing .lp-pricing-section { position:relative; }
        .landing .lp-pricing-section .lp-section-head { max-width:760px; margin-bottom:30px; }
        .landing .lp-pricing-section .lp-section-head .eyebrow {
          display:inline-flex; align-items:center; gap:9px; color:#12A69C; font-weight:700;
        }
        .landing .lp-pricing-section .lp-section-head .eyebrow::before {
          content:''; width:25px; height:1px; background:linear-gradient(90deg,#15BEB3,#CFD7E8);
        }
        .landing .lp-pricing-grid { gap:18px !important; perspective:1200px; }
        .landing .lp-plan-card {
          display:flex; flex-direction:column; min-height:270px; overflow:hidden;
          border-radius:23px !important; padding:clamp(22px,2.5vw,30px) !important;
          background:linear-gradient(150deg,#fff 0%,#F7FBF9 58%,#E7EBF2 100%) !important;
          border:1px solid #CED6E5 !important;
          box-shadow:0 12px 32px rgba(19,32,76,.065),inset 0 1px #fff !important;
          transition:transform .32s cubic-bezier(.2,.7,.2,1),box-shadow .32s ease,border-color .32s ease;
        }
        .landing .lp-plan-card:hover { transform:translateY(-7px); border-color:#CFD7E8 !important; box-shadow:0 22px 46px rgba(19,32,76,.13),inset 0 1px #fff !important; }
        .landing .lp-plan-card h3 { letter-spacing:-.025em; font-size:21px !important; }
        .landing .lp-plan-card > p:nth-of-type(2) { color:#12A79D !important; font-size:clamp(34px,3.5vw,42px) !important; line-height:1.1; }
        .landing .lp-plan-card > p:nth-of-type(3) { display:inline-flex; align-self:flex-start; margin-top:8px !important; padding:7px 11px; border-radius:10px; color:#121F48; background:#DEE3EE; }
        .landing .lp-plan-card > p:last-child { margin-top:auto !important; padding-top:18px; }
        .landing .lp-plan-card.is-featured {
          transform:translateY(-7px); border:1px solid #15C1B5 !important;
          background:
            radial-gradient(ellipse at 100% 0%,rgba(207,215,232,.27),transparent 48%),
            linear-gradient(145deg,#FAFBFD,#E1E6EF 100%) !important;
          box-shadow:0 22px 48px rgba(18,163,153,.16),inset 0 1px rgba(255,255,255,.95) !important;
        }
        .landing .lp-plan-card.is-featured::after {
          content:''; position:absolute; top:0; left:22px; right:22px; height:2px;
          background:linear-gradient(90deg,transparent,#15C1B5,#CFD7E8,#15C1B5,transparent);
        }
        .landing .lp-plan-card.is-featured:hover { transform:translateY(-11px); box-shadow:0 28px 56px rgba(18,163,153,.22),inset 0 1px #fff !important; }
        .landing .lp-plan-card > span {
          align-self:flex-start; border:1px solid rgba(21,193,181,.2); letter-spacing:.01em;
          box-shadow:0 4px 12px rgba(19,170,160,.08);
        }
        .landing .lp-calculator {
          position:relative; overflow:hidden; border-radius:25px !important;
          border:1px solid #BEC8DC !important;
          background:
            radial-gradient(ellipse at 100% 0%,rgba(21,193,181,.17),transparent 42%),
            linear-gradient(145deg,#fff 0%,#F2F4F8 62%,#E0E5EF 100%) !important;
          box-shadow:0 18px 42px rgba(19,32,76,.08),inset 0 1px #fff !important;
        }
        .landing .lp-calculator::before {
          content:''; position:absolute; top:0; left:28px; right:28px; height:1px;
          background:linear-gradient(90deg,transparent,rgba(21,193,181,.55),transparent);
        }
        .landing .lp-calculator > div:first-child { position:relative; }
        .landing .lp-calculator h3 { letter-spacing:-.025em; }
        .landing .lp-calculator input[type="range"] { height:7px; border-radius:99px; background:linear-gradient(90deg,#15C1B5,#CFD7E8); }
        .landing .lp-calculator input[type="range"]::-webkit-slider-thumb {
          width:22px; height:22px; border:4px solid #fff; background:#15C1B5;
          box-shadow:0 3px 12px rgba(18,31,73,.3); transition:transform .2s ease,box-shadow .2s ease;
        }
        .landing .lp-calculator input[type="range"]:active::-webkit-slider-thumb { transform:scale(1.13); box-shadow:0 0 0 7px rgba(21,193,181,.13); }
        .landing .lp-calculator-result {
          border:1px solid #CFD7E8; border-radius:18px !important;
          background:linear-gradient(115deg,#EAEDF4,#D9DFEA) !important;
          box-shadow:inset 0 1px rgba(255,255,255,.95);
        }
        .landing .lp-calculator-result > div { flex:1 1 180px; min-width:0; }
        .landing .lp-calculator-result > div:last-child { padding-left:18px; border-left:1px solid #CFD7E8; }
        .landing .lp-calculator-result > div:last-child p:last-child { text-shadow:0 2px 12px rgba(18,159,150,.12); }
        .landing .lp-pricing-section > p:last-child { max-width:1000px; margin-inline:auto !important; padding:0 8px; }
        @media (max-width:900px) {
          .landing .lp-overview-shell { margin:20px 16px 28px; }
          .landing .lp-plan-card.is-featured { transform:none; }
        }
        @media (max-width:700px) {
          .landing .lp-nav { min-height:68px; padding:10px 16px; }
          .landing .lp-nav::after { left:16px; right:16px; }
          .landing .lp-hero-inner { padding-top:112px; }
          .landing .lp-overview-shell { margin:14px 12px 22px; border-radius:22px; }
          .landing .lp-overview-shell .lp-section { padding:30px 17px; }
          .landing .lp-overview-shell .lp-how .lp-section { padding-top:28px; padding-bottom:30px; }
          .landing .lp-overview-shell .lp-how article.card { min-height:0; }
          .landing .lp-pricing-grid { gap:12px !important; }
          .landing .lp-plan-card { min-height:0; }
          .landing .lp-calculator-result { gap:14px !important; }
          .landing .lp-calculator-result > div:last-child { padding-left:0; padding-top:12px; border-left:0; border-top:1px solid #CFD7E8; flex-basis:100%; }
        }
        /* Interactive capability showcase */
        .landing .lp-nav {
          position:fixed; top:0; left:0; right:0; z-index:1000;
          width:100%; max-width:none; margin:0;
          padding:12px clamp(20px,4.5vw,64px); min-height:78px;
          background:rgba(16,27,64,.94); border-bottom:1px solid rgba(207,215,232,.24);
          box-shadow:0 10px 34px rgba(15,26,61,.18);
          backdrop-filter:blur(22px) saturate(150%);
          -webkit-backdrop-filter:blur(22px) saturate(150%);
        }
        .landing .lp-nav::after {
          content:''; position:absolute; bottom:-1px; left:clamp(20px,4.5vw,64px); right:clamp(20px,4.5vw,64px);
          height:1px; background:linear-gradient(90deg,transparent,rgba(207,215,232,.62),transparent);
          pointer-events:none;
        }
        .landing .lp-nav > * { position:relative; z-index:1; }
        .landing .lp-hero-inner { padding-top:clamp(128px,14vw,170px); }
        .landing [id$="-title"] { scroll-margin-top:112px; }
        .landing .lp-feature-experience {
          display:grid; grid-template-columns:minmax(270px,.78fr) minmax(0,1.22fr);
          gap:18px; align-items:stretch;
        }
        .landing .lp-feature-selector {
          display:flex; flex-direction:column; gap:10px; min-width:0;
        }
        .landing .lp-feature-option {
          position:relative; display:flex; align-items:center; gap:14px; width:100%; min-width:0;
          padding:17px 16px; text-align:left; cursor:pointer; border-radius:17px;
          border:1px solid rgba(112,221,207,.48);
          background:linear-gradient(145deg,rgba(255,255,255,.92),rgba(239,242,247,.86));
          color:#121F4A; box-shadow:0 7px 18px rgba(19,32,76,.045);
          transition:transform .25s ease,border-color .25s ease,background .25s ease,box-shadow .25s ease;
        }
        .landing .lp-feature-option:hover { transform:translateX(4px); border-color:#15C1B5; box-shadow:0 12px 24px rgba(19,32,76,.09); }
        .landing .lp-feature-option.is-active {
          border-color:#15C1B5; background:linear-gradient(120deg,#121F4A,#101C42);
          color:#E9ECF3; box-shadow:0 14px 28px rgba(18,30,70,.18),inset 0 1px rgba(255,255,255,.1);
        }
        .landing .lp-feature-option.is-active::before {
          content:''; position:absolute; left:-1px; top:17%; bottom:17%; width:3px; border-radius:0 4px 4px 0;
          background:linear-gradient(#CFD7E8,#15C1B5);
        }
        .landing .lp-feature-option-icon {
          display:grid; place-items:center; flex:0 0 42px; width:42px; height:42px; border-radius:13px;
          color:#CFD7E8; background:linear-gradient(145deg,#14214F,#101C42);
          border:1px solid rgba(21,193,181,.35); box-shadow:0 6px 14px rgba(16,28,65,.12);
        }
        .landing .lp-feature-option-copy { display:flex; flex:1; min-width:0; flex-direction:column; gap:4px; }
        .landing .lp-feature-option-copy strong { font-size:14px; line-height:1.45; font-weight:700; }
        .landing .lp-feature-option-copy small { color:#657698; font-size:11px; line-height:1.4; }
        .landing .lp-feature-option.is-active .lp-feature-option-copy small { color:#78DFD1; }
        .landing .lp-feature-option-arrow { color:#15C1B5; font-size:17px; transition:transform .2s ease; }
        .landing .lp-feature-option.is-active .lp-feature-option-arrow { transform:rotate(45deg); color:#CFD7E8; }
        .landing .lp-feature-option:focus-visible { outline:3px solid #15C1B5; outline-offset:3px; }
        .landing .lp-feature-stage {
          position:relative; display:flex; min-width:0; flex-direction:column; justify-content:space-between;
          overflow:hidden; padding:clamp(23px,3vw,34px); border-radius:24px;
          color:#E7EBF2; border:1px solid rgba(207,215,232,.36);
          background:
            radial-gradient(ellipse at 76% 18%,rgba(21,193,181,.23),transparent 38%),
            radial-gradient(ellipse at 8% 100%,rgba(255,255,255,.07),transparent 42%),
            linear-gradient(145deg,#121F49,#101B40 72%);
          box-shadow:0 22px 44px rgba(18,30,70,.17),inset 0 1px rgba(255,255,255,.1);
          animation:lpFeatureReveal .34s cubic-bezier(.2,.7,.2,1) both;
        }
        .landing .lp-feature-stage::before {
          content:''; position:absolute; inset:0; pointer-events:none; opacity:.14;
          background:linear-gradient(132deg,transparent 0 42%,rgba(207,215,232,.28) 42.1%,transparent 42.3% 66%,rgba(207,215,232,.18) 66.1%,transparent 66.3%);
        }
        .landing .lp-stage-topline,.landing .lp-stage-visual,.landing .lp-stage-insight { position:relative; z-index:1; }
        .landing .lp-stage-topline { display:flex; align-items:center; justify-content:space-between; gap:10px; color:#8F9CB5; font-size:10px; letter-spacing:.15em; font-weight:700; }
        .landing .lp-stage-live { display:inline-flex; align-items:center; gap:7px; color:#CFD7E8; letter-spacing:.08em; }
        .landing .lp-stage-live i { width:6px; height:6px; border-radius:50%; background:#15C1B5; box-shadow:0 0 0 4px rgba(21,193,181,.13); }
        .landing .lp-stage-visual { display:grid; grid-template-columns:minmax(130px,.72fr) minmax(0,1.28fr); gap:clamp(18px,3vw,32px); align-items:center; padding:30px 0 28px; }
        .landing .lp-stage-orbit { position:relative; display:grid; place-items:center; width:min(100%,190px); aspect-ratio:1; margin:auto; }
        .landing .lp-stage-orbit-ring { position:absolute; inset:8%; border:1px solid rgba(207,215,232,.3); border-radius:50%; }
        .landing .lp-stage-orbit-ring.ring-one { transform:rotate(-28deg) scaleX(.72); }
        .landing .lp-stage-orbit-ring.ring-two { inset:18%; transform:rotate(42deg) scaleX(.72); border-color:rgba(207,215,232,.2); }
        .landing .lp-stage-orbit-core { display:grid; place-items:center; width:76px; height:76px; border-radius:24px; color:#CFD7E8; background:linear-gradient(145deg,#152455,#111D43); border:1px solid rgba(207,215,232,.48); box-shadow:0 14px 34px rgba(15,26,61,.35),inset 0 1px rgba(255,255,255,.12); }
        .landing .lp-stage-orbit-core svg { width:32px; height:32px; }
        .landing .lp-stage-orbit-dot { position:absolute; width:9px; height:9px; border-radius:50%; background:#CFD7E8; box-shadow:0 0 0 5px rgba(207,215,232,.12),0 0 18px rgba(207,215,232,.5); }
        .landing .lp-stage-orbit-dot.dot-one { top:13%; right:17%; }
        .landing .lp-stage-orbit-dot.dot-two { bottom:17%; left:13%; width:6px; height:6px; }
        .landing .lp-stage-message .eyebrow { color:#CFD7E8; font-size:10px; letter-spacing:.08em; }
        .landing .lp-stage-message h3 { margin:10px 0 9px; color:#E9ECF3; font-size:clamp(20px,2.2vw,28px); line-height:1.3; letter-spacing:-.025em; }
        .landing .lp-stage-message p { color:#AFB8C9; font-size:13px; line-height:1.85; }
        .landing .lp-stage-insight { display:flex; align-items:center; justify-content:space-between; gap:20px; padding:16px 17px; border:1px solid rgba(207,215,232,.19); border-radius:15px; background:rgba(255,255,255,.045); }
        .landing .lp-stage-insight > div:first-child { display:flex; flex-direction:column; gap:5px; min-width:0; }
        .landing .lp-stage-insight-label { color:#7E8CA9; font-size:10px; letter-spacing:.08em; }
        .landing .lp-stage-insight strong { color:#CFD7E8; font-size:12px; line-height:1.5; }
        .landing .lp-stage-bars { display:flex; align-items:center; gap:3px; height:28px; flex:0 0 auto; }
        .landing .lp-stage-bars i { width:3px; border-radius:5px; background:linear-gradient(#CFD7E8,#15C1B5); opacity:.82; }
        .landing .lp-stage-bars i:nth-child(3n+1) { height:10px; }
        .landing .lp-stage-bars i:nth-child(3n+2) { height:19px; }
        .landing .lp-stage-bars i:nth-child(3n) { height:25px; }
        @keyframes lpFeatureReveal { from { opacity:0; transform:translateY(7px); } to { opacity:1; transform:translateY(0); } }
        @media (max-width:900px) {
          .landing .lp-feature-experience { grid-template-columns:1fr; }
          .landing .lp-feature-selector { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); }
          .landing .lp-feature-option { padding:13px 12px; }
        }
        @media (max-width:700px) {
          .landing .lp-nav { min-height:68px; padding:10px 16px; }
          .landing .lp-hero-inner { padding-top:118px; }
          .landing .lp-stage-visual { grid-template-columns:1fr; gap:10px; text-align:center; }
          .landing .lp-stage-orbit { width:142px; }
          .landing .lp-stage-message p { font-size:12px; }
          .landing .lp-stage-insight { align-items:flex-start; }
          .landing .lp-stage-bars { display:none; }
        }
        @media (max-width:420px) {
          .landing .lp-feature-selector { grid-template-columns:1fr; }
          .landing .lp-feature-option { min-height:68px; }
          .landing .lp-feature-stage { padding:20px 17px; }
        }
        @media (prefers-reduced-motion:reduce) {
          .landing .lp-nav,.landing .lp-nav-links a::after,.landing .lp-overview-shell .lp-how article.card,
          .landing .lp-plan-card,.landing .lp-calculator input[type="range"]::-webkit-slider-thumb,
          .landing .lp-feature-option,.landing .lp-feature-option-arrow { transition:none !important; }
          .landing .lp-feature-stage { animation:none !important; }
          .landing .lp-overview-shell .lp-how article.card:hover,.landing .lp-plan-card:hover,
          .landing .lp-plan-card.is-featured,.landing .lp-plan-card.is-featured:hover { transform:none !important; }
        }
        /* Fully opaque fixed navigation */
        .landing .lp-nav {
          background:#101C42 !important;
          backdrop-filter:none !important;
          -webkit-backdrop-filter:none !important;
          box-shadow:0 8px 26px rgba(15,26,61,.22);
          border-bottom:1px solid rgba(207,215,232,.2);
        }
      `}</style>
      <style jsx global>{`
        /* Premium UX pass: wider canvas, clearer hierarchy, quieter motion */
        .landing { background:#EDEFF4; }
        .landing .lp-hero-inner { max-width:1480px; }
        .landing .lp-proof { max-width:1440px; margin-left:auto; margin-right:auto; }
        .landing .lp-section { max-width:1440px; }
        .landing .lp-overview-shell { max-width:1480px; }
        .landing .lp-band-wrap,.landing .lp-footer { max-width:1440px; margin-left:auto; margin-right:auto; }
        .landing .lp-section-head { position:relative; }
        .landing .lp-section-head .eyebrow {
          display:inline-flex; align-items:center; gap:10px;
          color:#15BDB2; font-weight:750; letter-spacing:.13em;
        }
        .landing .lp-section-head .eyebrow::before {
          content:''; width:26px; height:1px;
          background:linear-gradient(90deg,#15C1B5,#CFD7E8);
        }
        .landing .lp-h2 { color:#121F49; }
        .landing .lp-feature-experience { gap:22px; }
        .landing .lp-feature-option {
          min-height:86px; padding:18px 19px; border-radius:18px;
          background:linear-gradient(145deg,#FAFFFC,#EEF1F7);
          box-shadow:0 8px 22px rgba(18,31,74,.045);
        }
        .landing .lp-feature-option-icon { transition:transform .3s cubic-bezier(.2,.7,.2,1),box-shadow .3s ease; }
        .landing .lp-feature-option:hover .lp-feature-option-icon,
        .landing .lp-feature-option.is-active .lp-feature-option-icon {
          transform:scale(1.06) rotate(-3deg);
          box-shadow:0 9px 20px rgba(16,28,65,.2),0 0 0 4px rgba(21,193,181,.09);
        }
        .landing .lp-feature-option-copy strong { font-size:15px; }
        .landing .lp-feature-option-copy small { font-size:12px; }
        .landing .lp-feature-stage {
          min-height:390px; border-radius:26px;
          box-shadow:0 26px 56px rgba(18,30,70,.18),inset 0 1px rgba(255,255,255,.12);
        }
        .landing .lp-feature-stage::after {
          content:''; position:absolute; width:280px; height:280px; right:-125px; bottom:-155px;
          border:1px solid rgba(207,215,232,.18); border-radius:50%;
          box-shadow:0 0 0 22px rgba(207,215,232,.035),0 0 0 48px rgba(207,215,232,.025);
          pointer-events:none; animation:lpAmbientDrift 12s ease-in-out infinite alternate;
        }
        .landing .lp-stage-message h3 { letter-spacing:-.025em; }
        .landing .lp-stage-insight {
          border-top:1px solid rgba(207,215,232,.2); padding-top:18px;
        }
        .landing .lp-how { background:linear-gradient(180deg,#E6E9EE 0%,#F0F2F7 100%); }
        .landing .lp-how .lp-section { max-width:1480px; }
        .landing .lp-how article.card {
          min-height:190px; padding:23px !important; border-radius:19px !important;
          background:linear-gradient(150deg,#FAFFFC 0%,#EFF2F7 100%);
          box-shadow:0 9px 24px rgba(18,31,73,.055);
        }
        .landing .lp-how article.card h3 { line-height:1.55; letter-spacing:-.015em; }
        .landing .lp-how article.card p { line-height:1.8 !important; }
        .landing .lp-step-arrow { width:32px; height:32px; right:-17px; }
        .landing .lp-plan-card {
          border-radius:22px !important; padding:clamp(24px,2.5vw,32px) !important;
          transition:transform .3s cubic-bezier(.2,.7,.2,1),box-shadow .3s ease,border-color .3s ease;
        }
        .landing .lp-plan-card:hover { transform:translateY(-6px); box-shadow:0 22px 42px rgba(18,31,73,.1) !important; }
        .landing .lp-plan-card.is-featured {
          background:radial-gradient(ellipse at 100% 0%,rgba(207,215,232,.22),transparent 48%),linear-gradient(145deg,#FAFFFC,#E8ECF3) !important;
          box-shadow:0 18px 42px rgba(21,185,174,.14) !important;
        }
        .landing .lp-calculator { border:1px solid #D2D9E6; border-radius:24px; box-shadow:0 14px 38px rgba(18,31,73,.055); }
        .landing .lp-calculator-result { border:1px solid #CFD7E8; background:linear-gradient(125deg,#ECEFF5,#E1E6EF) !important; }
        .landing .lp-band { overflow:hidden; position:relative; isolation:isolate; }
        .landing .lp-band::after {
          content:''; position:absolute; z-index:-1; width:360px; height:360px; right:-110px; top:-230px;
          border:1px solid rgba(207,215,232,.22); border-radius:50%;
          box-shadow:0 0 0 28px rgba(207,215,232,.035),0 0 0 62px rgba(207,215,232,.025);
          pointer-events:none;
        }
        .landing .lp-band .btn-gold { box-shadow:0 10px 30px rgba(21,193,181,.2); transition:transform .25s ease,box-shadow .25s ease; }
        .landing .lp-band .btn-gold:hover { transform:translateY(-3px); box-shadow:0 16px 36px rgba(21,193,181,.3); }
        .landing .lp-footer { border-top:1px solid #D2D8E4; padding-top:16px; }
        /* Tighten vertical rhythm: keep related sections visually connected */
        .landing .lp-proof { padding-top:12px; padding-bottom:12px; }
        .landing .lp-overview-shell { margin-top:8px; margin-bottom:12px; }
        .landing .lp-overview-shell .lp-section { padding-top:clamp(26px,2.8vw,38px); padding-bottom:clamp(26px,2.8vw,38px); }
        .landing .lp-overview-shell .lp-section-head { margin-bottom:18px; }
        .landing .lp-overview-shell .lp-how .lp-section { padding-top:24px; padding-bottom:26px; }
        .landing .lp-pricing-section { padding-top:clamp(30px,3.2vw,44px); padding-bottom:clamp(30px,3.2vw,44px); }
        .landing .lp-pricing-section .lp-section-head { margin-bottom:20px; }
        .landing .lp-band-wrap { padding-top:clamp(18px,2.2vw,28px); padding-bottom:clamp(20px,2.4vw,30px); }
        .landing .lp-footer { padding-bottom:18px; }
        @media (max-width:700px) {
          .landing .lp-overview-shell { margin-top:6px; margin-bottom:8px; }
          .landing .lp-overview-shell .lp-section { padding-top:24px; padding-bottom:24px; }
          .landing .lp-overview-shell .lp-how .lp-section { padding-top:20px; padding-bottom:22px; }
          .landing .lp-pricing-section { padding-top:28px; padding-bottom:28px; }
          .landing .lp-band-wrap { padding-top:16px; padding-bottom:20px; }
        }
        /* New pricing workspace: tier selector + live estimator */
        .landing .lp-pricing-section { max-width:none; padding-left:clamp(20px,5vw,76px); padding-right:clamp(20px,5vw,76px); }
        .landing .lp-pricing-heading {
          max-width:1440px; margin:0 auto 26px; display:flex; align-items:flex-end;
          justify-content:space-between; gap:24px;
        }
        .landing .lp-pricing-heading > div:first-child { max-width:760px; }
        .landing .lp-pricing-heading .eyebrow { color:#14B8AD; font-size:11px; font-weight:800; letter-spacing:.13em; }
        .landing .lp-pricing-heading h2 { margin:10px 0 8px; font-size:clamp(26px,3vw,38px); line-height:1.2; letter-spacing:-.04em; }
        .landing .lp-pricing-heading p { color:#5A6988; font-size:14px; }
        .landing .lp-pricing-heading-note { display:flex; align-items:center; gap:9px; padding:10px 14px; border:1px solid #CED6E5; border-radius:999px; color:#4A5770; font-size:12px; white-space:nowrap; background:rgba(255,255,255,.55); }
        .landing .lp-live-dot { width:7px; height:7px; border-radius:50%; background:#8b9c69; box-shadow:0 0 0 4px rgba(139,156,105,.12); }
        .landing .lp-pricing-workspace {
          max-width:1440px; margin:0 auto; display:grid; grid-template-columns:minmax(0,1.02fr) minmax(0,.98fr);
          gap:0; overflow:hidden; border-radius:28px; background:#111D45;
          box-shadow:0 24px 60px rgba(18,31,72,.13); border:1px solid rgba(21,193,181,.28);
        }
        .landing .lp-rate-board { padding:clamp(24px,3.2vw,42px); color:#EAEDF3; background:
          radial-gradient(ellipse at 0% 100%,rgba(21,193,181,.13),transparent 42%),
          linear-gradient(145deg,#121F49,#111D43 72%); }
        .landing .lp-rate-board-head,.landing .lp-calc-topline {
          display:flex; justify-content:space-between; align-items:center; gap:12px;
          color:#15C1B5; font-size:10px; font-weight:800; letter-spacing:.13em;
        }
        .landing .lp-rate-board-head span:last-child { color:#70809F; font-weight:500; letter-spacing:0; }
        .landing .lp-rate-list { margin-top:24px; display:grid; gap:9px; }
        .landing .lp-rate-row {
          appearance:none; width:100%; display:grid; grid-template-columns:34px minmax(0,1fr) auto 20px;
          align-items:center; gap:13px; padding:17px 16px; text-align:left; cursor:pointer;
          color:#D9DEE9; border:1px solid rgba(255,255,255,.09); border-radius:15px;
          background:rgba(255,255,255,.035); transition:background .24s ease,border-color .24s ease,transform .24s ease,box-shadow .24s ease;
        }
        .landing .lp-rate-row:hover { transform:translateX(4px); border-color:rgba(207,215,232,.48); background:rgba(255,255,255,.07); }
        .landing .lp-rate-row.is-active {
          color:#121E47; border-color:#15C1B5; background:linear-gradient(110deg,#CFD7E8,#15C1B5);
          box-shadow:0 9px 24px rgba(15,26,61,.2),inset 0 1px rgba(255,255,255,.5);
        }
        .landing .lp-rate-index { color:#7D8BA8; font-size:11px; font-weight:800; }
        .landing .lp-rate-row.is-active .lp-rate-index { color:#162558; }
        .landing .lp-rate-main { display:grid; gap:4px; min-width:0; }
        .landing .lp-rate-main strong { font-size:16px; letter-spacing:-.02em; }
        .landing .lp-rate-main small { color:#8E9AB3; font-size:11px; }
        .landing .lp-rate-row.is-active .lp-rate-main small { color:#445067; }
        .landing .lp-rate-value { display:flex; align-items:baseline; gap:5px; color:#CFD7E8; font-size:25px; font-weight:800; letter-spacing:-.05em; white-space:nowrap; }
        .landing .lp-rate-value small { font-size:10px; font-weight:600; letter-spacing:0; }
        .landing .lp-rate-row.is-active .lp-rate-value { color:#121F49; }
        .landing .lp-rate-arrow { color:#8492AD; font-size:17px; transition:transform .2s ease; }
        .landing .lp-rate-row.is-active .lp-rate-arrow { color:#121F49; transform:translate(2px,-2px); }
        .landing .lp-rate-board-foot { margin-top:24px; padding-top:17px; border-top:1px solid rgba(255,255,255,.12); display:flex; justify-content:space-between; align-items:center; gap:12px; flex-wrap:wrap; }
        .landing .lp-rate-board-foot span { color:#8B98B2; font-size:11px; }
        .landing .lp-rate-board-foot strong { color:#CFD7E8; font-size:14px; letter-spacing:.04em; }
        .landing .lp-rate-board-foot i { color:#53617C; font-style:normal; padding:0 5px; }
        .landing .lp-live-calculator { display:flex; flex-direction:column; padding:clamp(24px,3.2vw,42px); color:#121F49; background:
          radial-gradient(ellipse at 100% 0%,rgba(207,215,232,.23),transparent 44%),
          linear-gradient(145deg,#F3F5F9,#DCE1EC); }
        .landing .lp-calc-topline { color:#14B8AD; }
        .landing .lp-calc-topline span:last-child { color:#586683; font-weight:500; letter-spacing:0; }
        .landing .lp-calc-title { margin-top:32px; display:flex; justify-content:space-between; align-items:flex-end; gap:12px; }
        .landing .lp-calc-title > div { display:grid; gap:7px; }
        .landing .lp-calc-title > div > span { color:#586683; font-size:12px; }
        .landing .lp-calc-title strong { font-size:clamp(34px,4vw,48px); line-height:1; letter-spacing:-.055em; font-weight:800; }
        .landing .lp-calc-title strong small { font-size:14px; font-weight:600; letter-spacing:0; }
        .landing .lp-calc-tier { padding:7px 10px; border-radius:7px; color:#10948B; background:#CFD7E8; font-size:9px; font-weight:800; letter-spacing:.1em; white-space:nowrap; }
        .landing .lp-calc-slider { margin-top:34px; }
        .landing .lp-calc-slider input { display:block; width:100%; height:7px; border-radius:99px; accent-color:#15C1B5; cursor:pointer; }
        .landing .lp-calc-slider > div { display:flex; justify-content:space-between; margin-top:10px; color:#607090; font-size:11px; }
        .landing .lp-calc-total { margin-top:30px; padding:22px 0 18px; border-top:1px solid #A9EBE2; border-bottom:1px solid #A9EBE2; display:flex; align-items:flex-end; justify-content:space-between; gap:16px; }
        .landing .lp-calc-total > div:first-child { display:grid; gap:8px; }
        .landing .lp-calc-total > div:first-child > span,.landing .lp-calc-breakdown span { color:#586683; font-size:11px; }
        .landing .lp-calc-total > div:first-child strong { color:#12A298; font-size:clamp(38px,4vw,52px); font-weight:850; line-height:1; letter-spacing:-.055em; white-space:nowrap; }
        .landing .lp-calc-total > div:first-child strong small { margin-left:6px; font-size:14px; font-weight:600; letter-spacing:0; }
        .landing .lp-calc-breakdown { display:grid; gap:6px; text-align:right; }
        .landing .lp-calc-breakdown strong { font-size:12px; color:#152353; white-space:nowrap; }
        .landing .lp-calc-hint { margin-top:auto; padding-top:18px; color:#607090; font-size:11px; line-height:1.7; }
        .landing .lp-pricing-assurances { max-width:1440px; margin:20px auto 0; display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); border-top:1px solid #CAD2E1; border-bottom:1px solid #CAD2E1; }
        .landing .lp-pricing-assurances > div { display:flex; align-items:flex-start; gap:13px; padding:18px 20px; }
        .landing .lp-pricing-assurances > div + div { border-left:1px solid #CAD2E1; }
        .landing .lp-assurance-mark { color:#15C1B5; font-size:10px; font-weight:800; letter-spacing:.08em; padding-top:3px; }
        .landing .lp-pricing-assurances p { display:grid; gap:4px; }
        .landing .lp-pricing-assurances strong { color:#142251; font-size:12px; }
        .landing .lp-pricing-assurances small { color:#5A6988; font-size:11px; line-height:1.65; }
        .landing .lp-pricing-disclaimer { max-width:1440px; margin:13px auto 0 !important; color:#6A7A9B; font-size:11px; line-height:1.7; }
        @media (max-width:900px) {
          .landing .lp-pricing-workspace { grid-template-columns:1fr; }
          .landing .lp-rate-board { padding:28px; }
          .landing .lp-live-calculator { min-height:340px; }
        }
        @media (max-width:640px) {
          .landing .lp-pricing-section { padding-left:14px; padding-right:14px; }
          .landing .lp-pricing-heading { align-items:flex-start; flex-direction:column; gap:14px; margin-bottom:18px; }
          .landing .lp-pricing-heading-note { font-size:11px; }
          .landing .lp-pricing-workspace { border-radius:20px; }
          .landing .lp-rate-board,.landing .lp-live-calculator { padding:22px 18px; }
          .landing .lp-rate-row { grid-template-columns:25px minmax(0,1fr) auto 14px; gap:8px; padding:14px 11px; }
          .landing .lp-rate-main strong { font-size:14px; }
          .landing .lp-rate-main small { font-size:10px; }
          .landing .lp-rate-value { font-size:21px; gap:3px; }
          .landing .lp-rate-value small { font-size:9px; }
          .landing .lp-rate-board-foot { align-items:flex-start; flex-direction:column; gap:7px; }
          .landing .lp-calc-title { margin-top:25px; align-items:flex-start; flex-direction:column; }
          .landing .lp-calc-total { align-items:flex-start; flex-direction:column; }
          .landing .lp-calc-breakdown { text-align:left; }
          .landing .lp-pricing-assurances { grid-template-columns:1fr; margin-top:14px; }
          .landing .lp-pricing-assurances > div { padding:13px 4px; }
          .landing .lp-pricing-assurances > div + div { border-left:0; border-top:1px solid #CAD2E1; }
        }
        @media (prefers-reduced-motion:reduce) {
          .landing .lp-rate-row { transition:none; }
        }
        /* Call Journey: transform generic step cards into a connected service pipeline */
        .landing .lp-how { position:relative; overflow:hidden; background:
          radial-gradient(ellipse at 8% 50%,rgba(21,193,181,.10),transparent 34%),
          linear-gradient(120deg,#E6E9EE 0%,#F0F2F7 55%,#E6E9EE 100%); }
        .landing .lp-how::before { content:''; position:absolute; width:460px; height:460px; right:-190px; top:5%; border:1px solid rgba(21,193,181,.13); border-radius:50%; box-shadow:0 0 0 34px rgba(21,193,181,.025),0 0 0 72px rgba(21,193,181,.02); pointer-events:none; }
        .landing .lp-how .lp-section { position:relative; z-index:1; max-width:1480px; }
        .landing .lp-how .lp-section-head { max-width:760px; margin-bottom:38px; }
        .landing .lp-call-journey {
          display:grid; grid-template-columns:150px minmax(0,1fr) 168px; align-items:center; gap:20px;
          max-width:1440px; margin:0 auto; padding:28px;
          border:1px solid #C3CCDF; border-radius:26px;
          background:linear-gradient(135deg,rgba(255,255,255,.9),rgba(238,241,247,.94));
          box-shadow:0 18px 48px rgba(19,32,76,.07),inset 0 1px #fff;
        }
        .landing .lp-journey-origin,.landing .lp-journey-destination { display:flex; flex-direction:column; align-items:center; text-align:center; gap:9px; }
        .landing .lp-journey-orbit,.landing .lp-journey-destination-mark {
          width:66px; height:66px; display:grid; place-items:center; border-radius:22px;
          color:#CFD7E8; background:linear-gradient(145deg,#13204C,#101C42);
          box-shadow:0 10px 24px rgba(17,29,68,.18),inset 0 1px rgba(255,255,255,.12);
        }
        .landing .lp-journey-orbit { position:relative; }
        .landing .lp-journey-orbit::after { content:''; position:absolute; inset:-7px; border:1px solid rgba(21,193,181,.38); border-radius:27px; animation:lpJourneyPulse 3s ease-out infinite; }
        .landing .lp-journey-origin-label,.landing .lp-journey-destination small { color:#15C1B5; font-size:9px; font-weight:850; letter-spacing:.13em; }
        .landing .lp-journey-origin strong,.landing .lp-journey-destination strong { color:#13204B; font-size:14px; }
        .landing .lp-journey-origin small { color:#607091; font-size:11px; line-height:1.5; }
        .landing .lp-journey-destination { padding-left:16px; border-left:1px solid #CAD2E2; }
        .landing .lp-journey-destination-mark { width:58px; height:58px; border-radius:50%; color:#fff; background:linear-gradient(145deg,#14B5AA,#142250); box-shadow:0 8px 20px rgba(23,40,94,.2); }
        .landing .lp-journey-destination > span:last-child { display:grid; gap:5px; }
        .landing .lp-journey-track { min-width:0; position:relative; padding-top:2px; }
        .landing .lp-journey-track-line { position:absolute; top:24px; left:7%; right:7%; height:2px; background:#CFD7E8; overflow:hidden; }
        .landing .lp-journey-track-line span { display:block; width:32%; height:100%; background:linear-gradient(90deg,transparent,#15C1B5,transparent); animation:lpJourneyFlow 3.4s linear infinite; }
        .landing .lp-journey-stages { position:relative; display:grid; grid-template-columns:repeat(4,minmax(0,1fr)); gap:12px; }
        .landing .lp-journey-stage { min-width:0; padding:0 13px 15px; border-bottom:2px solid #CBD3E3; transition:transform .25s ease,border-color .25s ease; }
        .landing .lp-journey-stage:hover { transform:translateY(-5px); border-color:#15C1B5; }
        .landing .lp-journey-stage-top { min-height:50px; display:flex; flex-direction:column; align-items:flex-start; gap:8px; }
        .landing .lp-journey-node { z-index:1; display:grid; place-items:center; width:38px; height:38px; border:4px solid #EFF2F7; border-radius:50%; color:#CFD7E8; background:#121F49; font-size:11px; font-weight:850; box-shadow:0 0 0 1px #CFD7E8,0 4px 12px rgba(18,30,71,.13); }
        .landing .lp-journey-stage-tag { color:#15C1B5; font-size:8px; font-weight:850; letter-spacing:.1em; white-space:nowrap; }
        .landing .lp-journey-stage h3 { min-height:44px; margin:12px 0 7px; color:#13204C; font-size:14px; line-height:1.5; letter-spacing:-.02em; }
        .landing .lp-journey-stage p { color:#596886; font-size:11px; line-height:1.75; }
        .landing .lp-journey-stage-foot { display:block; margin-top:13px; color:#15C1B5; font-size:10px; font-weight:700; line-height:1.5; }
        .landing .lp-journey-stage.is-ai { padding:13px; margin-top:-13px; border:1px solid rgba(21,193,181,.45); border-bottom:2px solid #15C1B5; border-radius:15px; background:linear-gradient(145deg,#FAFBFD,#DBE1EC); box-shadow:0 9px 22px rgba(17,158,148,.09); }
        .landing .lp-journey-stage.is-ai .lp-journey-node { background:linear-gradient(145deg,#15C1B5,#162659); box-shadow:0 0 0 1px #15C1B5,0 4px 12px rgba(17,158,148,.2); }
        .landing .lp-journey-stage.is-output .lp-journey-node { background:#15C1B5; }
        .landing .lp-journey-note { max-width:1440px; margin:16px auto 0; display:flex; align-items:flex-start; gap:12px; }
        .landing .lp-journey-note span { flex:none; color:#15BCB1; font-size:11px; font-weight:800; }
        .landing .lp-journey-note p { color:#596886; font-size:11px; line-height:1.7; }
        @keyframes lpJourneyFlow { from { transform:translateX(-120%); } to { transform:translateX(340%); } }
        @keyframes lpJourneyPulse { 0% { transform:scale(.94); opacity:.6; } 70%,100% { transform:scale(1.22); opacity:0; } }
        @media (max-width:1050px) {
          .landing .lp-call-journey { grid-template-columns:110px minmax(0,1fr) 130px; gap:12px; padding:20px; }
          .landing .lp-journey-stages { gap:6px; }
          .landing .lp-journey-stage { padding-left:8px; padding-right:8px; }
          .landing .lp-journey-stage h3 { font-size:12px; }
        }
        @media (max-width:760px) {
          .landing .lp-call-journey { grid-template-columns:1fr; gap:18px; padding:20px; }
          .landing .lp-journey-origin,.landing .lp-journey-destination { flex-direction:row; justify-content:flex-start; text-align:left; padding:0; border:0; }
          .landing .lp-journey-orbit,.landing .lp-journey-destination-mark { width:48px; height:48px; border-radius:15px; }
          .landing .lp-journey-origin { padding-bottom:16px; border-bottom:1px solid #CAD2E2; }
          .landing .lp-journey-origin-label { display:none; }
          .landing .lp-journey-origin > strong { margin-left:3px; }
          .landing .lp-journey-origin small { margin-left:auto; text-align:right; }
          .landing .lp-journey-track { padding:0 0 0 13px; }
          .landing .lp-journey-track-line { top:10px; bottom:10px; left:31px; right:auto; width:2px; height:auto; }
          .landing .lp-journey-track-line span { width:100%; height:35%; animation:lpJourneyFlowVertical 3.4s linear infinite; }
          .landing .lp-journey-stages { grid-template-columns:1fr; gap:12px; }
          .landing .lp-journey-stage,.landing .lp-journey-stage.is-ai { display:grid; grid-template-columns:48px minmax(0,1fr); column-gap:12px; padding:10px 12px; margin:0; border:1px solid #CBD3E3; border-radius:13px; background:rgba(255,255,255,.65); }
          .landing .lp-journey-stage.is-ai { border-color:#15C1B5; background:#E4E8F1; }
          .landing .lp-journey-stage-top { grid-row:span 3; min-height:0; }
          .landing .lp-journey-stage h3 { min-height:0; margin:0; font-size:13px; }
          .landing .lp-journey-stage p { font-size:11px; }
          .landing .lp-journey-stage-foot { margin-top:2px; }
          .landing .lp-journey-destination { padding-top:14px; border-top:1px solid #CAD2E2; }
          .landing .lp-journey-destination > span:last-child { display:grid; gap:4px; }
          .landing .lp-journey-note { gap:8px; }
        }
        @keyframes lpJourneyFlowVertical { from { transform:translateY(-120%); } to { transform:translateY(320%); } }
        @media (prefers-reduced-motion:reduce) {
          .landing .lp-journey-orbit::after,.landing .lp-journey-track-line span { animation:none; }
          .landing .lp-journey-stage,.landing .lp-journey-orbit { transition:none; }
        }
        /* Center the capability orbit in the full content area; detail floats beside it */
        .landing .lp-feature-section { width:100%; }
        .landing .lp-feature-section > .lp-section-head { max-width:900px; margin-left:auto; margin-right:auto; text-align:center; }
        .landing .lp-feature-orbit-layout {
          position:relative; display:block; width:100%; max-width:1180px; min-height:560px;
          margin:0 auto; padding:0 20px;
        }
        .landing .lp-feature-orbit {
          width:min(100%,780px); max-width:780px; height:560px; margin:0 auto;
        }
        .landing .lp-orbit-track.orbit-track-outer { width:420px; height:420px; }
        .landing .lp-orbit-track.orbit-track-inner { width:326px; height:326px; }
        .landing .lp-orbit-sweep { width:450px; height:450px; }
        .landing .lp-orbit-center { width:178px; height:178px; }
        .landing .lp-orbit-node { width:225px; min-height:88px; }
        .landing .lp-orbit-node.node-1 { top:44px; left:calc(50% - 330px); right:auto; }
        .landing .lp-orbit-node.node-2 { top:44px; left:auto; right:calc(50% - 330px); }
        .landing .lp-orbit-node.node-3 { top:auto; bottom:44px; left:calc(50% - 330px); right:auto; }
        .landing .lp-orbit-node.node-4 { top:auto; bottom:44px; left:auto; right:calc(50% - 330px); }
        .landing .lp-orbit-detail {
          position:absolute; z-index:5; top:50%; right:0; width:310px; min-height:230px;
          opacity:0; visibility:hidden; pointer-events:none;
          transform:translate3d(24px,-50%,0) scale(.97); transform-origin:left center;
          transition:opacity .38s ease,transform .45s cubic-bezier(.16,1,.3,1),visibility .38s;
        }
        .landing .lp-orbit-detail.is-visible {
          opacity:1; visibility:visible; pointer-events:auto;
          transform:translate3d(0,-50%,0) scale(1);
        }
        .landing .lp-orbit-detail::before { left:-7px; top:50%; }
        @media (max-width:1180px) and (min-width:1001px) {
          .landing .lp-feature-orbit-layout { max-width:980px; }
          .landing .lp-feature-orbit { width:100%; max-width:760px; }
          .landing .lp-orbit-detail { right:12px; width:280px; }
          .landing .lp-orbit-node { width:205px; }
          .landing .lp-orbit-node.node-1,.landing .lp-orbit-node.node-3 { left:calc(50% - 305px); }
          .landing .lp-orbit-node.node-2,.landing .lp-orbit-node.node-4 { right:calc(50% - 305px); }
        }
        @media (max-width:1000px) {
          .landing .lp-feature-orbit-layout { display:grid; grid-template-columns:1fr; gap:8px; max-width:760px; min-height:0; padding:0; }
          .landing .lp-feature-orbit { max-width:680px; }
          .landing .lp-orbit-detail { position:relative; top:auto; right:auto; width:min(100%,620px); min-height:0; margin:0 auto; transform:translate3d(0,22px,0) scale(.98); }
          .landing .lp-orbit-detail.is-visible { transform:translate3d(0,0,0) scale(1); }
          .landing .lp-orbit-detail::before { left:50%; top:-7px; transform:translateX(-50%) rotate(135deg); }
        }
        /* Capability Console — replace the orbit infographic with an editorial control surface */
        .landing .lp-capability-console {
          width:100%; max-width:1120px; min-height:430px; margin:0 auto;
          display:grid; grid-template-columns:minmax(0,.92fr) minmax(0,1.08fr);
          overflow:hidden; border:1px solid #BFC9DC; border-radius:26px;
          background:#F0F3F8; box-shadow:0 22px 60px rgba(19,32,76,.09);
        }
        .landing .lp-capability-rail {
          display:flex; flex-direction:column; padding:26px;
          background:linear-gradient(155deg,#E3E7EE,#EFF2F7 78%);
          border-right:1px solid #C5CDDE;
        }
        .landing .lp-capability-rail-label { display:flex; justify-content:space-between; align-items:center; gap:10px; margin-bottom:18px; color:#15BFB3; font-size:9px; font-weight:850; letter-spacing:.13em; }
        .landing .lp-capability-rail-label i { color:#7C8AA7; font-size:9px; font-style:normal; letter-spacing:.06em; }
        .landing .lp-capability-tab {
          width:100%; display:grid; grid-template-columns:25px 44px minmax(0,1fr) 16px; align-items:center; gap:12px;
          padding:13px 12px; margin:0 0 9px; border:1px solid transparent; border-radius:14px;
          color:#152455; text-align:left; background:transparent; cursor:pointer;
          transition:background .25s ease,border-color .25s ease,transform .25s ease,box-shadow .25s ease;
        }
        .landing .lp-capability-tab:hover { background:rgba(255,255,255,.7); transform:translateX(3px); }
        .landing .lp-capability-tab.is-active {
          border-color:#CFD7E8; background:linear-gradient(110deg,#13204C,#101C42);
          color:#DCE1EC; box-shadow:0 9px 22px rgba(18,30,71,.16);
        }
        .landing .lp-capability-tab-index { color:#15C1B5; font-size:10px; font-weight:800; }
        .landing .lp-capability-tab-icon { width:42px; height:42px; display:grid; place-items:center; border:1px solid #C0CADD; border-radius:13px; color:#13ADA3; background:#F4F6F9; }
        .landing .lp-capability-tab.is-active .lp-capability-tab-icon { color:#CFD7E8; border-color:rgba(207,215,232,.42); background:rgba(255,255,255,.07); }
        .landing .lp-capability-tab-copy { display:grid; gap:4px; min-width:0; }
        .landing .lp-capability-tab-copy strong { font-size:13px; line-height:1.4; }
        .landing .lp-capability-tab-copy small { color:#697A9B; font-size:10px; line-height:1.4; }
        .landing .lp-capability-tab.is-active .lp-capability-tab-copy small { color:#A3ADC1; }
        .landing .lp-capability-tab-arrow { color:#6C7C9D; font-size:15px; opacity:.65; }
        .landing .lp-capability-tab.is-active .lp-capability-tab-arrow { color:#CFD7E8; opacity:1; }
        .landing .lp-capability-rail-foot { display:flex; align-items:center; gap:8px; margin-top:auto; padding:18px 4px 0; color:#607091; font-size:9px; font-weight:800; letter-spacing:.1em; }
        .landing .lp-capability-status-dot,.landing .lp-capability-display-top span:last-child i { width:7px; height:7px; border-radius:50%; background:#91a078; box-shadow:0 0 0 4px rgba(145,160,120,.13); }
        .landing .lp-capability-display {
          position:relative; display:flex; flex-direction:column; justify-content:space-between; overflow:hidden;
          padding:30px 34px; color:#E8EBF2;
          background:radial-gradient(ellipse at 80% 18%,rgba(21,193,181,.18),transparent 42%),linear-gradient(145deg,#13204C,#101C42 75%);
          animation:lpCapabilityReveal .48s cubic-bezier(.16,1,.3,1) both;
        }
        .landing .lp-capability-display::before,.landing .lp-capability-display::after { content:''; position:absolute; border:1px solid rgba(207,215,232,.11); border-radius:50%; pointer-events:none; }
        .landing .lp-capability-display::before { width:380px; height:380px; right:-145px; top:-170px; }
        .landing .lp-capability-display::after { width:270px; height:270px; right:-90px; top:-115px; }
        .landing .lp-capability-display-top,.landing .lp-capability-display-bottom { position:relative; z-index:1; display:flex; justify-content:space-between; align-items:center; gap:12px; color:#15C1B5; font-size:9px; font-weight:800; letter-spacing:.13em; }
        .landing .lp-capability-display-top span:last-child { display:flex; align-items:center; gap:8px; color:#92E5DA; letter-spacing:.07em; }
        .landing .lp-capability-display-main { position:relative; z-index:1; max-width:470px; padding:38px 0 42px; }
        .landing .lp-capability-watermark { position:absolute; right:0; top:-38px; color:rgba(207,215,232,.055); font-size:clamp(150px,18vw,230px); line-height:1; font-weight:900; letter-spacing:-.09em; pointer-events:none; }
        .landing .lp-capability-emblem { width:58px; height:58px; display:grid; place-items:center; margin-bottom:25px; border:1px solid rgba(207,215,232,.45); border-radius:18px; color:#CFD7E8; background:rgba(255,255,255,.045); box-shadow:0 10px 28px rgba(15,26,61,.18); }
        .landing .lp-capability-display-label { color:#CFD7E8; font-size:11px; }
        .landing .lp-capability-display-main h3 { margin:8px 0 12px; color:#F1F3F7; font-size:clamp(25px,3vw,36px); line-height:1.2; letter-spacing:-.04em; }
        .landing .lp-capability-display-main p { max-width:420px; color:#AAB3C6; font-size:13px; line-height:1.95; }
        .landing .lp-capability-display-bottom { padding-top:17px; border-top:1px solid rgba(255,255,255,.12); color:#7484A3; font-size:8px; letter-spacing:.09em; }
        @keyframes lpCapabilityReveal { from { opacity:.55; transform:translateY(8px); } to { opacity:1; transform:translateY(0); } }
        @media (max-width:760px) {
          .landing .lp-capability-console { grid-template-columns:1fr; border-radius:20px; }
          .landing .lp-capability-rail { padding:19px; border-right:0; border-bottom:1px solid #C5CDDE; }
          .landing .lp-capability-rail-label { margin-bottom:12px; }
          .landing .lp-capability-tab { grid-template-columns:22px 40px minmax(0,1fr) 14px; padding:10px 9px; margin-bottom:6px; }
          .landing .lp-capability-tab-icon { width:38px; height:38px; }
          .landing .lp-capability-rail-foot { padding-top:10px; }
          .landing .lp-capability-display { min-height:310px; padding:23px; }
          .landing .lp-capability-display-main { padding:26px 0 32px; }
          .landing .lp-capability-display-main h3 { font-size:27px; }
          .landing .lp-capability-display-main p { font-size:12px; }
        }
        @media (prefers-reduced-motion:reduce) {
          .landing .lp-capability-tab,.landing .lp-capability-display { transition:none; animation:none; }
        }
        /* Align the SIP section heading with its journey panel */
        .landing .lp-how .lp-section-head {
          width:calc(100% - 40px);
          max-width:1120px;
          margin-left:auto;
          margin-right:auto;
          box-sizing:border-box;
        }
        @media (max-width:760px) {
          .landing .lp-how .lp-section-head { width:calc(100% - 28px); }
        }
        /* Unified width system for all primary landing-page panels */
        .landing {
          --lp-panel-width:1120px;
        }
        .landing .lp-capability-console,
        .landing .lp-call-journey,
        .landing .lp-pricing-workspace,
        .landing .lp-pricing-assurances,
        .landing .lp-pricing-disclaimer,
        .landing .lp-band {
          width:calc(100% - 40px);
          max-width:var(--lp-panel-width);
          margin-left:auto;
          margin-right:auto;
          box-sizing:border-box;
        }
        .landing .lp-pricing-heading {
          width:calc(100% - 40px);
          max-width:var(--lp-panel-width);
          margin-left:auto;
          margin-right:auto;
        }
        .landing .lp-journey-note {
          width:calc(100% - 40px);
          max-width:var(--lp-panel-width);
          margin-left:auto;
          margin-right:auto;
        }
        .landing .lp-pricing-assurances { margin-top:20px; }
        .landing .lp-pricing-disclaimer { margin-top:13px !important; }
        .landing .lp-band-wrap { max-width:none; padding-left:0; padding-right:0; }
        @media (max-width:760px) {
          .landing .lp-capability-console,
          .landing .lp-call-journey,
          .landing .lp-pricing-workspace,
          .landing .lp-pricing-assurances,
          .landing .lp-pricing-disclaimer,
          .landing .lp-band,
          .landing .lp-pricing-heading,
          .landing .lp-journey-note {
            width:calc(100% - 28px);
          }
        }
        /* Capability Console — remove the enclosing card; keep only the focused content stage */
        .landing .lp-capability-console {
          min-height:430px;
          grid-template-columns:minmax(0,.88fr) minmax(0,1.12fr);
          gap:30px;
          overflow:visible;
          border:0;
          border-radius:0;
          background:transparent;
          box-shadow:none;
        }
        .landing .lp-capability-rail {
          padding:16px 0;
          border:0;
          background:transparent;
        }
        .landing .lp-capability-rail-label {
          margin:0 4px 22px;
        }
        .landing .lp-capability-tab {
          margin-bottom:8px;
        }
        .landing .lp-capability-rail-foot {
          padding-left:4px;
        }
        .landing .lp-capability-display {
          min-height:430px;
          border:1px solid rgba(207,215,232,.2);
          border-radius:24px;
          box-shadow:0 22px 48px rgba(17,29,67,.16);
        }
        @media (max-width:760px) {
          .landing .lp-capability-console {
            grid-template-columns:1fr;
            gap:16px;
            min-height:0;
          }
          .landing .lp-capability-rail {
            padding:0 0 4px;
          }
          .landing .lp-capability-rail-label {
            margin:0 4px 12px;
          }
          .landing .lp-capability-display {
            min-height:310px;
            border-radius:20px;
          }
        }
        /* Compact transition from the SIP journey into pricing */
        .landing .lp-overview-shell { margin-bottom:0; }
        .landing .lp-overview-shell .lp-how .lp-section { padding-bottom:8px !important; }
        .landing .lp-journey-note { margin-top:12px; }
        .landing .lp-pricing-section { padding-top:18px !important; }
        @media (max-width:700px) {
          .landing .lp-overview-shell .lp-how .lp-section { padding-bottom:8px !important; }
          .landing .lp-pricing-section { padding-top:14px !important; }
          .landing .lp-journey-note { margin-top:10px; }
        }
        @keyframes lpAmbientDrift { from { transform:translate3d(0,0,0) scale(.96); opacity:.65; } to { transform:translate3d(-18px,-14px,0) scale(1.04); opacity:1; } }
        @media (max-width:1100px) {
          .landing .lp-hero-inner,.landing .lp-section,.landing .lp-band-wrap,.landing .lp-footer { max-width:100%; }
          .landing .lp-feature-stage { min-height:360px; }
        }
        @media (max-width:900px) {
          .landing .lp-feature-experience { grid-template-columns:1fr; }
          .landing .lp-feature-selector { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); }
          .landing .lp-feature-option { min-height:78px; }
          .landing .lp-feature-stage { min-height:340px; }
        }
        @media (max-width:600px) {
          .landing .lp-feature-selector { grid-template-columns:1fr; }
          .landing .lp-feature-option { min-height:72px; }
          .landing .lp-feature-stage { min-height:0; padding:22px; }
          .landing .lp-stage-visual { grid-template-columns:1fr; padding:22px 0; text-align:center; }
          .landing .lp-stage-orbit { width:145px; }
          .landing .lp-stage-insight { gap:16px; }
          .landing .lp-plan-card { min-height:0; }
        }
        @media (prefers-reduced-motion:reduce) {
          .landing .lp-feature-option-icon,.landing .lp-plan-card,.landing .lp-band .btn-gold { transition:none !important; }
          .landing .lp-feature-stage::after { animation:none !important; }
          .landing .lp-plan-card:hover,.landing .lp-band .btn-gold:hover { transform:none !important; }
        }
        /* Premium orbital capability infographic */
        .landing .lp-feature-orbit-layout { max-width:1040px; margin:0 auto; }
        .landing .lp-feature-orbit {
          position:relative; width:min(100%,780px); height:590px; margin:0 auto 24px;
          isolation:isolate;
        }
        .landing .lp-orbit-track {
          position:absolute; left:50%; top:50%; border:1px solid rgba(21,193,181,.24);
          border-radius:50%; transform:translate(-50%,-50%); pointer-events:none;
        }
        .landing .lp-orbit-track.orbit-track-outer {
          width:440px; height:440px; box-shadow:0 0 0 18px rgba(21,193,181,.025),0 0 0 42px rgba(21,193,181,.018);
        }
        .landing .lp-orbit-track.orbit-track-inner { width:330px; height:330px; border-style:dashed; border-color:rgba(21,193,181,.18); animation:lpOrbitSpin 48s linear infinite; }
        .landing .lp-orbit-sweep {
          position:absolute; left:50%; top:50%; width:480px; height:480px; border-radius:50%;
          transform:translate(-50%,-50%);
          background:conic-gradient(from 15deg,transparent 0 68%,rgba(21,193,181,.0) 76%,rgba(21,193,181,.2) 84%,transparent 91% 100%);
          mask:radial-gradient(circle,transparent 65%,#0F1A3D 65.4%,#0F1A3D 65.8%,transparent 66.3%);
          animation:lpOrbitSpin 18s linear infinite; pointer-events:none;
        }
        .landing .lp-orbit-center {
          position:absolute; z-index:2; left:50%; top:50%; width:190px; height:190px;
          display:flex; flex-direction:column; align-items:center; justify-content:center; gap:8px;
          border-radius:50%; transform:translate(-50%,-50%);
          color:#E9ECF3; border:1px solid rgba(207,215,232,.5);
          background:radial-gradient(circle at 50% 22%,rgba(207,215,232,.2),transparent 48%),linear-gradient(145deg,#121F4A,#101B3E 78%);
          box-shadow:0 18px 55px rgba(18,30,70,.22),inset 0 1px rgba(255,255,255,.13),0 0 0 9px rgba(21,193,181,.055);
        }
        .landing .lp-orbit-center-halo {
          position:absolute; inset:-13px; border:1px solid rgba(21,193,181,.22); border-radius:50%;
          animation:lpOrbitHalo 4s ease-in-out infinite; pointer-events:none;
        }
        .landing .lp-orbit-center-icon {
          display:grid; place-items:center; width:54px; height:54px; border-radius:18px;
          color:#CFD7E8; border:1px solid rgba(207,215,232,.45);
          background:linear-gradient(145deg,#152353,#111D43); box-shadow:0 8px 22px rgba(15,26,61,.28);
        }
        .landing .lp-orbit-center strong { font-size:18px; letter-spacing:.01em; }
        .landing .lp-orbit-center small { color:#15C1B5; font-size:9px; letter-spacing:.19em; }
        .landing .lp-orbit-center-status { display:flex; align-items:center; gap:6px; color:#CFD7E8; font-size:8px; letter-spacing:.13em; }
        .landing .lp-orbit-center-status i { width:5px; height:5px; border-radius:50%; background:#CFD7E8; box-shadow:0 0 10px rgba(207,215,232,.8); }
        .landing .lp-orbit-particle {
          position:absolute; z-index:1; width:7px; height:7px; border-radius:50%;
          background:#CFD7E8; box-shadow:0 0 0 5px rgba(207,215,232,.1),0 0 18px rgba(207,215,232,.7);
          animation:lpOrbitPulse 3s ease-in-out infinite;
        }
        .landing .lp-orbit-particle.particle-one { top:calc(50% - 225px); left:calc(50% + 4px); }
        .landing .lp-orbit-particle.particle-two { top:calc(50% + 85px); left:calc(50% - 222px); animation-delay:.9s; }
        .landing .lp-orbit-particle.particle-three { top:calc(50% + 205px); left:calc(50% + 145px); animation-delay:1.7s; }
        .landing .lp-orbit-node {
          position:absolute; z-index:3; display:flex; align-items:center; gap:12px; width:245px; min-height:82px;
          padding:13px 14px; text-align:left; cursor:pointer; border-radius:18px;
          border:1px solid rgba(107,220,205,.48); color:#121F4A;
          background:linear-gradient(145deg,rgba(255,255,255,.97),rgba(236,239,245,.94));
          box-shadow:0 12px 28px rgba(19,32,76,.075),inset 0 1px #fff;
          transition:transform .35s cubic-bezier(.2,.7,.2,1),border-color .3s ease,box-shadow .3s ease,background .3s ease;
        }
        .landing .lp-orbit-node:hover { transform:translateY(-4px) scale(1.025); border-color:#15C1B5; box-shadow:0 18px 34px rgba(19,32,76,.13); }
        .landing .lp-orbit-node.is-active {
          color:#E8EBF2; border-color:#15C1B5;
          background:linear-gradient(130deg,#14214F,#101C42);
          box-shadow:0 15px 34px rgba(18,30,70,.2),inset 0 1px rgba(255,255,255,.12),0 0 0 4px rgba(21,193,181,.09);
        }
        .landing .lp-orbit-node.node-1 { top:42px; left:calc(50% - 310px); }
        .landing .lp-orbit-node.node-2 { top:42px; right:calc(50% - 310px); }
        .landing .lp-orbit-node.node-3 { bottom:42px; left:calc(50% - 310px); }
        .landing .lp-orbit-node.node-4 { bottom:42px; right:calc(50% - 310px); }
        .landing .lp-orbit-node-icon {
          display:grid; place-items:center; flex:0 0 48px; width:48px; height:48px; border-radius:15px;
          color:#CFD7E8; border:1px solid rgba(21,193,181,.38);
          background:linear-gradient(145deg,#142251,#111C43); box-shadow:0 7px 16px rgba(15,26,61,.13);
          transition:transform .35s ease,box-shadow .35s ease;
        }
        .landing .lp-orbit-node.is-active .lp-orbit-node-icon { transform:rotate(-7deg) scale(1.06); box-shadow:0 0 22px rgba(207,215,232,.2); }
        .landing .lp-orbit-node-copy { display:flex; flex:1; min-width:0; flex-direction:column; gap:4px; }
        .landing .lp-orbit-node-copy strong { font-size:13px; line-height:1.4; }
        .landing .lp-orbit-node-copy small { color:#647596; font-size:10px; line-height:1.4; }
        .landing .lp-orbit-node.is-active .lp-orbit-node-copy small { color:#84E2D6; }
        .landing .lp-orbit-node-index { align-self:flex-start; color:#15C1B5; font-size:9px; letter-spacing:.12em; }
        .landing .lp-orbit-detail {
          overflow:hidden; padding:20px 24px; border-radius:20px; color:#E6EAF2;
          border:1px solid rgba(207,215,232,.3);
          background:radial-gradient(ellipse at 85% 0%,rgba(21,193,181,.18),transparent 40%),linear-gradient(145deg,#121F49,#101C41 75%);
          box-shadow:0 16px 36px rgba(18,30,70,.14),inset 0 1px rgba(255,255,255,.08);
          animation:lpFeatureReveal .35s cubic-bezier(.2,.7,.2,1) both;
        }
        .landing .lp-orbit-detail-heading { display:flex; justify-content:space-between; align-items:center; gap:12px; color:#63DBCB; font-size:9px; letter-spacing:.16em; font-weight:700; }
        .landing .lp-orbit-detail-body { display:flex; align-items:center; gap:17px; padding:18px 0; }
        .landing .lp-orbit-detail-icon { display:grid; place-items:center; flex:0 0 48px; width:48px; height:48px; border-radius:15px; color:#CFD7E8; border:1px solid rgba(207,215,232,.35); background:rgba(255,255,255,.045); }
        .landing .lp-orbit-detail-body h3 { margin:0 0 5px; color:#E9ECF3; font-size:18px; }
        .landing .lp-orbit-detail-body p { margin:0; color:#AFB8C9; font-size:12px; line-height:1.8; }
        .landing .lp-orbit-detail-footer { display:flex; justify-content:space-between; gap:14px; padding-top:13px; border-top:1px solid rgba(207,215,232,.16); font-size:11px; }
        .landing .lp-orbit-detail-footer span { color:#7D8CA9; }
        .landing .lp-orbit-detail-footer strong { color:#CFD7E8; text-align:right; }
        @keyframes lpOrbitSpin { to { transform:translate(-50%,-50%) rotate(360deg); } }
        @keyframes lpOrbitHalo { 0%,100% { opacity:.45; transform:scale(.98); } 50% { opacity:1; transform:scale(1.035); } }
        @keyframes lpOrbitPulse { 0%,100% { opacity:.55; transform:scale(.8); } 50% { opacity:1; transform:scale(1.35); } }
        @media (max-width:900px) {
          .landing .lp-feature-orbit { width:100%; height:570px; }
          .landing .lp-orbit-track.orbit-track-outer { width:390px; height:390px; }
          .landing .lp-orbit-track.orbit-track-inner { width:290px; height:290px; }
          .landing .lp-orbit-sweep { width:430px; height:430px; }
          .landing .lp-orbit-node { width:220px; }
          .landing .lp-orbit-node.node-1 { left:calc(50% - 280px); }
          .landing .lp-orbit-node.node-2 { right:calc(50% - 280px); }
          .landing .lp-orbit-node.node-3 { left:calc(50% - 280px); }
          .landing .lp-orbit-node.node-4 { right:calc(50% - 280px); }
        }
        @media (max-width:680px) {
          .landing .lp-feature-orbit { height:auto; min-height:0; padding-top:0; display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:10px; }
          .landing .lp-orbit-track,.landing .lp-orbit-sweep,.landing .lp-orbit-particle { display:none; }
          .landing .lp-orbit-center { position:relative; left:auto; top:auto; grid-column:1/-1; width:170px; height:170px; margin:14px auto 18px; transform:none; }
          .landing .lp-orbit-node { position:relative !important; inset:auto !important; width:100%; min-height:86px; padding:11px 9px; gap:8px; }
          .landing .lp-orbit-node-icon { flex-basis:38px; width:38px; height:38px; border-radius:12px; }
          .landing .lp-orbit-node-copy strong { font-size:11px; }
          .landing .lp-orbit-node-copy small { font-size:9px; }
          .landing .lp-orbit-node-index { display:none; }
          .landing .lp-orbit-detail { padding:17px; }
          .landing .lp-orbit-detail-body { align-items:flex-start; }
        }
        @media (max-width:390px) {
          .landing .lp-feature-orbit { grid-template-columns:1fr; }
          .landing .lp-orbit-center { grid-column:auto; }
          .landing .lp-orbit-node { min-height:74px; }
          .landing .lp-orbit-detail-footer { flex-direction:column; gap:5px; }
          .landing .lp-orbit-detail-footer strong { text-align:left; }
        }
        @media (prefers-reduced-motion:reduce) {
          .landing .lp-orbit-track,.landing .lp-orbit-sweep,.landing .lp-orbit-center-halo,.landing .lp-orbit-particle { animation:none !important; }
          .landing .lp-orbit-node,.landing .lp-orbit-node-icon { transition:none !important; }
        }
        /* Four-point capability orbit: legacy strengths + detailed service promises */
        .landing .lp-feature-orbit-layout {
          display:grid; grid-template-columns:minmax(510px,1.12fr) minmax(300px,.88fr);
          align-items:center; gap:clamp(20px,3vw,44px); max-width:1120px; margin:0 auto;
        }
        .landing .lp-feature-orbit { width:100%; max-width:620px; height:540px; margin:0 auto; }
        .landing .lp-orbit-track.orbit-track-outer { width:410px; height:410px; }
        .landing .lp-orbit-track.orbit-track-inner { width:318px; height:318px; }
        .landing .lp-orbit-sweep { width:440px; height:440px; }
        .landing .lp-orbit-center { width:170px; height:170px; }
        .landing .lp-orbit-node {
          width:210px; min-height:86px; padding:13px 14px; border-radius:20px;
          backdrop-filter:blur(8px);
        }
        .landing .lp-orbit-node.node-1 { top:52px; left:0; right:auto; }
        .landing .lp-orbit-node.node-2 { top:52px; left:auto; right:0; }
        .landing .lp-orbit-node.node-3 { top:auto; bottom:52px; left:0; right:auto; }
        .landing .lp-orbit-node.node-4 { top:auto; bottom:52px; left:auto; right:0; }
        .landing .lp-orbit-node.is-active { box-shadow:0 16px 38px rgba(18,30,70,.22),inset 0 1px rgba(255,255,255,.13),0 0 0 5px rgba(21,193,181,.1); }
        .landing .lp-orbit-node-copy strong { font-size:13px; }
        .landing .lp-orbit-node-copy small { font-size:10px; line-height:1.45; }
        .landing .lp-orbit-node-index { font-size:10px; }
        .landing .lp-orbit-detail {
          position:relative; width:100%; min-height:250px; padding:25px 25px 22px;
          opacity:0; visibility:hidden; pointer-events:none;
          transform:translate3d(28px,8px,0) scale(.97); transform-origin:left center;
          transition:opacity .42s ease,transform .5s cubic-bezier(.16,1,.3,1),visibility .42s;
          border-radius:24px;
        }
        .landing .lp-orbit-detail::before {
          content:''; position:absolute; left:-7px; top:50%; width:13px; height:13px;
          transform:translateY(-50%) rotate(45deg); background:#121F48;
          border-left:1px solid rgba(207,215,232,.3); border-bottom:1px solid rgba(207,215,232,.3);
        }
        .landing .lp-orbit-detail.is-visible { opacity:1; visibility:visible; pointer-events:auto; transform:translate3d(0,0,0) scale(1); }
        .landing .lp-orbit-detail-heading { font-size:10px; }
        .landing .lp-orbit-detail-body { align-items:flex-start; gap:16px; padding:26px 0 24px; }
        .landing .lp-orbit-detail-icon { flex-basis:54px; width:54px; height:54px; border-radius:17px; }
        .landing .lp-orbit-detail-label { display:block; margin-bottom:7px; color:#CFD7E8; font-size:11px; letter-spacing:.02em; }
        .landing .lp-orbit-detail-body h3 { margin-bottom:10px; font-size:23px; }
        .landing .lp-orbit-detail-body p { font-size:13px; line-height:1.95; }
        .landing .lp-orbit-detail-footer { font-size:9px; letter-spacing:.08em; }
        @media (max-width:1000px) {
          .landing .lp-feature-orbit-layout { grid-template-columns:1fr; gap:8px; max-width:760px; }
          .landing .lp-feature-orbit { max-width:680px; }
          .landing .lp-orbit-detail { width:min(100%,620px); min-height:0; margin:0 auto; transform:translate3d(0,22px,0) scale(.98); }
          .landing .lp-orbit-detail.is-visible { transform:translate3d(0,0,0) scale(1); }
          .landing .lp-orbit-detail::before { left:50%; top:-7px; transform:translateX(-50%) rotate(135deg); }
        }
        @media (max-width:680px) {
          .landing .lp-feature-orbit { display:block; width:100%; height:auto; min-height:0; padding:0 0 8px; }
          .landing .lp-orbit-track,.landing .lp-orbit-sweep,.landing .lp-orbit-particle { display:none; }
          .landing .lp-orbit-center { width:160px; height:160px; margin:12px auto 20px; }
          .landing .lp-orbit-node { position:relative !important; inset:auto !important; width:100%; min-height:82px; margin:0 0 10px; padding:10px 12px; }
          .landing .lp-orbit-node-index { display:inline; }
          .landing .lp-orbit-detail { margin-top:12px; padding:19px; }
          .landing .lp-orbit-detail-body h3 { font-size:20px; }
        }
      `}</style>
      <style jsx global>{`
        /* Capability feature — editorial index + immersive story stage */
        .landing .lp-feature-section { position:relative; isolation:isolate; padding:clamp(68px,8vw,104px) 0; background:#101C42; color:#E8EBF2; }
        .landing .lp-feature-section::before { content:""; position:absolute; inset:0; z-index:-1; pointer-events:none; opacity:.45; background:radial-gradient(ellipse at 78% 42%,rgba(21,193,181,.15),transparent 38%),linear-gradient(115deg,transparent 0 62%,rgba(255,255,255,.025) 62.1%,transparent 62.3%); }
        .landing .lp-feature-section .lp-section-head { width:calc(100% - 40px); max-width:1120px; margin:0 auto 42px; }
        .landing .lp-feature-section .eyebrow { color:#CFD7E8; }
        .landing .lp-feature-section .lp-h2 { color:#E9ECF3; }
        .landing .lp-feature-section .lp-section-head p { color:#8E9AB3; }
        .landing .lp-capability-console { display:grid; grid-template-columns:1fr; gap:0; width:calc(100% - 40px); max-width:1120px; min-height:0; margin:0 auto; overflow:visible; border:0; border-radius:0; background:transparent; box-shadow:none; }
        .landing .lp-capability-rail { display:block; padding:0; border:0; background:transparent; }
        .landing .lp-capability-rail-label { margin:0 0 14px; color:#15C1B5; font-size:10px; letter-spacing:.1em; }
        .landing .lp-capability-rail-label i { color:#5F6F8F; }
        .landing .lp-capability-index { display:grid; grid-template-columns:repeat(4,minmax(0,1fr)); border-top:1px solid rgba(207,215,232,.22); border-bottom:1px solid rgba(207,215,232,.22); }
        .landing .lp-capability-tab { position:relative; display:flex; flex-direction:column; align-items:flex-start; gap:10px; min-height:112px; margin:0; padding:18px 18px 20px 0; border:0; border-radius:0; color:#A0AABF; text-align:left; background:transparent; box-shadow:none; }
        .landing .lp-capability-tab + .lp-capability-tab { padding-left:20px; border-left:1px solid rgba(207,215,232,.13); }
        .landing .lp-capability-tab:hover { color:#E8ECF3; background:transparent; transform:translateY(-2px); }
        .landing .lp-capability-tab.is-active { color:#D5DBE8; background:transparent; box-shadow:none; }
        .landing .lp-capability-tab.is-active::after { content:""; position:absolute; left:0; right:20px; bottom:-1px; height:3px; background:#15C1B5; box-shadow:0 0 18px rgba(21,193,181,.35); }
        .landing .lp-capability-tab-index { color:#15C1B5; font-size:11px; letter-spacing:.08em; }
        .landing .lp-capability-tab-copy { gap:6px; }
        .landing .lp-capability-tab-copy strong { color:inherit; font-size:14px; }
        .landing .lp-capability-tab-copy small { color:#6E7E9E; font-size:11px; }
        .landing .lp-capability-tab.is-active .lp-capability-tab-copy small { color:#A0ABC0; }
        .landing .lp-capability-tab-arrow { position:absolute; top:17px; right:16px; color:#CFD7E8; opacity:0; transform:translate(-4px,4px); transition:opacity .2s ease,transform .2s ease; }
        .landing .lp-capability-tab.is-active .lp-capability-tab-arrow { opacity:1; transform:translate(0,0); }
        .landing .lp-capability-display { position:relative; min-height:360px; margin-top:0; padding:24px 0 18px; overflow:hidden; border:0; border-radius:0; color:#E8EBF2; background:transparent; box-shadow:none; animation:lpCapabilityReveal .42s ease both; }
        .landing .lp-capability-display::before,.landing .lp-capability-display::after { display:none; }
        .landing .lp-capability-display-top { display:flex; justify-content:space-between; gap:16px; padding-bottom:14px; border-bottom:1px solid rgba(207,215,232,.14); color:#7E8CA9; font-size:9px; letter-spacing:.12em; }
        .landing .lp-capability-display-top span:last-child { display:flex; align-items:center; gap:9px; color:#9BA6BC; letter-spacing:.04em; }
        .landing .lp-capability-display-main { position:relative; display:grid; grid-template-columns:minmax(280px,.9fr) minmax(0,1.1fr); align-items:center; gap:clamp(32px,5vw,72px); width:100%; max-width:none; min-height:300px; padding:30px 0; }
        .landing .lp-capability-story { width:100%; max-width:680px; min-width:0; }
        .landing .lp-capability-story h3 { display:block; width:100%; max-width:none; white-space:normal; overflow-wrap:normal; font-size:clamp(34px,3.8vw,48px); }
        .landing .lp-capability-story p { width:100%; max-width:620px; }
        .landing .lp-capability-tab:focus-visible { outline:2px solid #15C1B5; outline-offset:3px; }
        .landing .lp-capability-tab:focus:not(:focus-visible) { outline:none; }
        .landing .lp-capability-visual { position:relative; display:grid; place-items:center; width:min(100%,330px); aspect-ratio:1.25; margin:auto; isolation:isolate; }
        .landing .lp-capability-visual::before { content:""; position:absolute; width:190px; height:190px; border:1px solid rgba(21,193,181,.28); border-radius:50%; box-shadow:0 0 0 24px rgba(21,193,181,.035),0 0 0 48px rgba(21,193,181,.025); }
        .landing .lp-capability-visual-orbit { position:absolute; width:250px; height:120px; border:1px solid rgba(21,193,181,.2); border-radius:50%; transform:rotate(-28deg); }
        .landing .lp-capability-visual-orbit.orbit-two { width:290px; height:90px; transform:rotate(34deg); border-color:rgba(255,255,255,.12); }
        .landing .lp-capability-visual-number { position:absolute; z-index:-1; color:rgba(207,215,232,.07); font-size:clamp(120px,16vw,190px); font-weight:850; line-height:1; letter-spacing:-.1em; }
        .landing .lp-capability-emblem { display:grid; place-items:center; width:76px; height:76px; border:1px solid rgba(207,215,232,.6); border-radius:24px; color:#CFD7E8; background:linear-gradient(145deg,rgba(207,215,232,.16),rgba(255,255,255,.025)); box-shadow:0 0 42px rgba(21,193,181,.13); }
        .landing .lp-capability-visual-caption { position:absolute; bottom:5px; color:#586784; font-size:8px; font-weight:800; letter-spacing:.2em; }
        .landing .lp-capability-story { max-width:620px; }
        .landing .lp-capability-display-label { color:#CFD7E8; font-size:11px; letter-spacing:.08em; }
        .landing .lp-capability-story h3 { margin:14px 0 16px; color:#F0F2F7; font-size:clamp(32px,4.2vw,54px); line-height:1.2; letter-spacing:-.045em; }
        .landing .lp-capability-story p { max-width:570px; color:#AAB3C6; font-size:15px; line-height:2; }
        .landing .lp-capability-story-note { display:inline-block; margin-top:24px; padding-top:12px; border-top:1px solid rgba(207,215,232,.2); color:#7E8CA9; font-size:10px; letter-spacing:.04em; }
        .landing .lp-capability-display-bottom { display:flex; justify-content:space-between; gap:16px; padding-top:14px; border-top:1px solid rgba(207,215,232,.14); color:#5D6C8B; font-size:8px; letter-spacing:.14em; }
        @media (max-width:760px) {
          .landing .lp-feature-section .lp-section-head,.landing .lp-capability-console { width:calc(100% - 28px); }
          .landing .lp-feature-section .lp-section-head { margin-bottom:28px; }
          .landing .lp-capability-index { grid-template-columns:repeat(2,minmax(0,1fr)); }
          .landing .lp-capability-tab { min-height:94px; padding:13px 12px 14px 0; }
          .landing .lp-capability-tab:nth-child(3) { border-left:0; padding-left:0; }
          .landing .lp-capability-tab:nth-child(n+3) { border-top:1px solid rgba(207,215,232,.13); }
          .landing .lp-capability-tab + .lp-capability-tab { padding-left:14px; }
          .landing .lp-capability-tab:nth-child(3) { padding-left:0; }
          .landing .lp-capability-display { min-height:0; padding:20px 0 14px; }
          .landing .lp-capability-display-main { grid-template-columns:1fr; gap:16px; padding:18px 0 24px; }
          .landing .lp-capability-visual { width:min(100%,230px); aspect-ratio:1.4; }
          .landing .lp-capability-visual::before { width:135px; height:135px; }
          .landing .lp-capability-visual-orbit { width:190px; height:90px; }
          .landing .lp-capability-visual-orbit.orbit-two { width:210px; height:72px; }
          .landing .lp-capability-emblem { width:62px; height:62px; border-radius:19px; }
          .landing .lp-capability-story h3 { margin:10px 0; font-size:30px; }
          .landing .lp-capability-story p { font-size:13px; }
          .landing .lp-capability-story-note { margin-top:16px; }
          .landing .lp-capability-display-bottom { font-size:7px; }
        }
        @media (prefers-reduced-motion:reduce) { .landing .lp-capability-tab,.landing .lp-capability-display { animation:none; transition:none; } }
      `}</style>
      <style jsx global>{`
        /* Feature showcase redesign: warm editorial section, matching the rest of the landing page */
        .landing .lp-feature-section {
          position:relative; isolation:isolate; width:100%;
          padding:clamp(48px,6vw,76px) 0;
          color:#121F49; background:linear-gradient(180deg,#EBEDF2 0%,#F0F2F7 100%);
          border-bottom:1px solid #CED5E2;
        }
        .landing .lp-feature-section::before {
          content:""; position:absolute; inset:0; z-index:-1; pointer-events:none;
          background:radial-gradient(ellipse at 82% 48%,rgba(21,193,181,.12),transparent 36%);
        }
        .landing .lp-feature-section .lp-section-head {
          width:calc(100% - 40px); max-width:1120px; margin:0 auto 28px;
          text-align:left; align-items:flex-start;
        }
        .landing .lp-feature-section .eyebrow { color:#15C1B5; }
        .landing .lp-feature-section .lp-h2 { color:#121F49; }
        .landing .lp-feature-section .lp-section-head p { color:#586785; }
        .landing .lp-capability-console {
          display:grid; grid-template-columns:minmax(225px,.72fr) minmax(0,1.28fr);
          gap:clamp(26px,4.5vw,58px); align-items:stretch;
          width:calc(100% - 40px); max-width:1120px; min-height:330px;
          margin:0 auto; overflow:visible; border:0; border-radius:0;
          background:transparent; box-shadow:none;
        }
        .landing .lp-capability-rail { display:flex; flex-direction:column; padding:0; border:0; border-right:1px solid #C8CFDE; background:transparent; }
        .landing .lp-capability-rail-label { margin:0 18px 14px 0; color:#15C1B5; font-size:10px; letter-spacing:.1em; }
        .landing .lp-capability-rail-label i { color:#7A89A7; }
        .landing .lp-capability-index { display:flex; flex-direction:column; border-top:1px solid #C8CFDE; }
        .landing .lp-capability-tab {
          display:grid; grid-template-columns:28px minmax(0,1fr) 16px; align-items:center; gap:10px;
          min-height:67px; margin:0; padding:12px 16px 12px 0; border:0;
          border-bottom:1px solid #D5DAE5; border-radius:0; color:#52607C;
          text-align:left; background:transparent; box-shadow:none;
          transition:color .2s ease,background .2s ease,padding .2s ease;
        }
        .landing .lp-capability-tab + .lp-capability-tab { padding-left:0; border-left:0; }
        .landing .lp-capability-tab:hover { color:#121F49; background:rgba(255,255,255,.48); transform:none; padding-left:6px; }
        .landing .lp-capability-tab.is-active { color:#121F4A; background:rgba(255,255,255,.72); box-shadow:inset 3px 0 #15C1B5; padding-left:11px; }
        .landing .lp-capability-tab-index { color:#15C1B5; font-size:10px; }
        .landing .lp-capability-tab-copy { display:grid; gap:4px; min-width:0; }
        .landing .lp-capability-tab-copy strong { color:inherit; font-size:13px; line-height:1.45; }
        .landing .lp-capability-tab-copy small { color:#7685A3; font-size:10px; line-height:1.45; }
        .landing .lp-capability-tab.is-active .lp-capability-tab-copy small { color:#596885; }
        .landing .lp-capability-tab-arrow { color:#15C1B5; font-size:15px; opacity:.65; }
        .landing .lp-capability-tab.is-active .lp-capability-tab-arrow { opacity:1; }
        .landing .lp-capability-rail-foot { margin-top:auto; padding:18px 12px 0 0; color:#677899; }
        .landing .lp-capability-display {
          position:relative; min-height:330px; margin:0; padding:20px 0 14px;
          overflow:visible; border:0; border-radius:0; color:#121F4A;
          background:transparent; box-shadow:none; animation:lpCapabilityReveal .42s ease both;
        }
        .landing .lp-capability-display::before,.landing .lp-capability-display::after { display:none; }
        .landing .lp-capability-display-top { display:flex; justify-content:space-between; gap:16px; padding-bottom:13px; border-bottom:1px solid #C8CFDE; color:#5B6A88; font-size:9px; letter-spacing:.1em; }
        .landing .lp-capability-display-top span:last-child { display:flex; align-items:center; gap:9px; color:#7f806d; letter-spacing:.04em; }
        .landing .lp-capability-display-top span:last-child i { background:#899777; }
        .landing .lp-capability-display-main {
          display:grid; grid-template-columns:minmax(210px,.85fr) minmax(0,1.15fr);
          align-items:center; gap:clamp(22px,3.5vw,44px); width:100%; max-width:none;
          min-height:260px; padding:24px 0;
        }
        .landing .lp-capability-visual {
          position:relative; display:grid; place-items:center; width:100%; max-width:300px;
          aspect-ratio:1.25; margin:auto; isolation:isolate; overflow:hidden;
          border:1px solid rgba(207,215,232,.28); border-radius:18px;
          background:radial-gradient(ellipse at 50% 45%,rgba(21,193,181,.2),transparent 48%),linear-gradient(145deg,#13214E,#111D43);
          box-shadow:0 16px 34px rgba(18,31,73,.13);
        }
        .landing .lp-capability-visual::before { content:""; position:absolute; width:142px; height:142px; border:1px solid rgba(21,193,181,.34); border-radius:50%; box-shadow:0 0 0 20px rgba(21,193,181,.045),0 0 0 42px rgba(21,193,181,.025); }
        .landing .lp-capability-visual-orbit { position:absolute; width:210px; height:100px; border:1px solid rgba(21,193,181,.26); border-radius:50%; transform:rotate(-28deg); }
        .landing .lp-capability-visual-orbit.orbit-two { width:230px; height:76px; transform:rotate(34deg); border-color:rgba(255,255,255,.15); }
        .landing .lp-capability-visual-number { position:absolute; z-index:-1; color:rgba(207,215,232,.08); font-size:clamp(110px,13vw,160px); font-weight:850; line-height:1; letter-spacing:-.1em; }
        .landing .lp-capability-emblem { display:grid; place-items:center; width:72px; height:72px; margin:0; border:1px solid rgba(207,215,232,.65); border-radius:22px; color:#CFD7E8; background:linear-gradient(145deg,rgba(207,215,232,.18),rgba(255,255,255,.04)); box-shadow:0 0 42px rgba(21,193,181,.16); }
        .landing .lp-capability-visual-caption { position:absolute; bottom:15px; color:#15C1B5; font-size:8px; font-weight:800; letter-spacing:.2em; }
        .landing .lp-capability-story { width:100%; max-width:560px; min-width:0; }
        .landing .lp-capability-display-label { color:#15C1B5; font-size:10px; letter-spacing:.08em; }
        .landing .lp-capability-story h3 { display:block; width:100%; max-width:none; margin:12px 0 14px; color:#121F4A; font-size:clamp(29px,3.4vw,42px); line-height:1.28; letter-spacing:-.04em; white-space:normal; overflow-wrap:normal; }
        .landing .lp-capability-story p { width:100%; max-width:540px; color:#52607C; font-size:14px; line-height:1.9; }
        .landing .lp-capability-story-note { display:inline-block; margin-top:19px; padding-top:10px; border-top:1px solid #C8CFDE; color:#5B6A88; font-size:10px; }
        .landing .lp-capability-display-bottom { display:flex; justify-content:space-between; gap:16px; padding-top:12px; border-top:1px solid #C8CFDE; color:#70809F; font-size:8px; letter-spacing:.12em; }
        .landing .lp-capability-tab:focus-visible { outline:2px solid #15C1B5; outline-offset:3px; }
        @media (max-width:760px) {
          .landing .lp-feature-section { padding:38px 0 42px; }
          .landing .lp-feature-section .lp-section-head,.landing .lp-capability-console { width:calc(100% - 32px); }
          .landing .lp-feature-section .lp-section-head { margin-bottom:20px; }
          .landing .lp-capability-console { grid-template-columns:1fr; gap:18px; }
          .landing .lp-capability-rail { border-right:0; }
          .landing .lp-capability-rail-label { margin-bottom:10px; }
          .landing .lp-capability-index { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); border-bottom:1px solid #C8CFDE; }
          .landing .lp-capability-tab { min-height:62px; padding:9px 9px 9px 0; }
          .landing .lp-capability-tab + .lp-capability-tab { padding-left:9px; border-left:1px solid #D5DAE5; }
          .landing .lp-capability-tab:nth-child(3) { padding-left:0; border-left:0; }
          .landing .lp-capability-tab:nth-child(n+3) { border-top:1px solid #D5DAE5; }
          .landing .lp-capability-tab.is-active,.landing .lp-capability-tab:nth-child(3).is-active { padding-left:10px; }
          .landing .lp-capability-rail-foot { display:none; }
          .landing .lp-capability-display { min-height:0; padding:10px 0 8px; }
          .landing .lp-capability-display-main { grid-template-columns:1fr; gap:18px; min-height:0; padding:18px 0; }
          .landing .lp-capability-visual { max-width:100%; width:100%; aspect-ratio:1.9; }
          .landing .lp-capability-visual::before { width:120px; height:120px; }
          .landing .lp-capability-visual-orbit { width:180px; height:82px; }
          .landing .lp-capability-visual-orbit.orbit-two { width:200px; height:66px; }
          .landing .lp-capability-story h3 { margin:9px 0 10px; font-size:29px; }
          .landing .lp-capability-story p { font-size:13px; }
          .landing .lp-capability-story-note { margin-top:14px; }
          .landing .lp-capability-display-bottom { font-size:7px; }
        }
        @media (prefers-reduced-motion:reduce) { .landing .lp-capability-tab,.landing .lp-capability-display { animation:none; transition:none; } }
      `}</style>
      <style jsx global>{`
        /* Feature storytelling: four distinct moments from one real customer call */
        .landing .lp-feature-section {
          position:relative; isolation:isolate; width:100%; overflow:hidden;
          padding:clamp(64px,8vw,104px) 0 30px; color:#121F49;
          background:#E9ECF3;
        }
        .landing .lp-feature-section::before {
          content:""; position:absolute; z-index:-1; inset:0; pointer-events:none;
          opacity:.48;
          background:radial-gradient(ellipse at 10% 8%,rgba(21,193,181,.14),transparent 30%),linear-gradient(90deg,transparent 0 49.9%,rgba(21,193,181,.055) 50%,transparent 50.1%);
        }
        .landing .lp-feature-intro {
          display:grid; grid-template-columns:minmax(0,1.1fr) minmax(260px,.65fr);
          align-items:end; gap:50px; width:calc(100% - 40px); max-width:1120px;
          margin:0 auto clamp(46px,6vw,76px);
        }
        .landing .lp-feature-intro .eyebrow { color:#15C1B5; }
        .landing .lp-feature-intro .lp-h2 {
          margin:15px 0 0; color:#121F49; font-size:clamp(34px,5vw,62px);
          line-height:1.16; letter-spacing:-.045em; text-align:left;
        }
        .landing .lp-feature-intro .lp-h2 em { color:#15C1B5; font-family:Georgia,serif; font-weight:500; }
        .landing .lp-feature-intro > p {
          max-width:390px; margin:0 0 6px; color:#54627D;
          font-size:15px; line-height:1.95;
        }
        .landing .lp-feature-chapters { width:100%; max-width:1120px; margin:0 auto; }
        .landing .lp-feature-chapter {
          position:relative; display:grid; grid-template-columns:minmax(0,.82fr) minmax(0,1.18fr);
          align-items:center; gap:clamp(38px,7vw,100px); min-height:390px;
          padding:clamp(42px,5.5vw,70px) 20px;
          border-top:1px solid rgba(21,193,181,.2);
        }
        .landing .lp-feature-chapter:nth-child(even) { grid-template-columns:minmax(0,1.18fr) minmax(0,.82fr); }
        .landing .lp-feature-chapter:nth-child(even) .lp-feature-chapter-copy { order:2; }
        .landing .lp-feature-chapter:nth-child(even) .lp-feature-art { order:1; }
        .landing .lp-feature-chapter-copy { position:relative; z-index:1; max-width:440px; }
        .landing .lp-feature-kicker { display:flex; align-items:center; gap:12px; margin-bottom:20px; color:#5C6B8A; font-size:10px; font-weight:750; letter-spacing:.08em; }
        .landing .lp-feature-kicker b { color:#15C1B5; font-family:Georgia,serif; font-size:25px; font-weight:500; letter-spacing:-.04em; }
        .landing .lp-feature-kicker i { width:28px; height:1px; background:#15C1B5; }
        .landing .lp-feature-chapter h3 { margin:0 0 16px; color:#13204B; font-size:clamp(28px,3.3vw,42px); line-height:1.3; letter-spacing:-.04em; }
        .landing .lp-feature-chapter-copy > p { margin:0; color:#53617D; font-size:14px; line-height:2; }
        .landing .lp-feature-proof { display:inline-flex; align-items:center; gap:9px; margin-top:23px; padding-top:12px; border-top:1px solid #ABEBE3; color:#15C1B5; font-size:11px; font-weight:700; }
        .landing .lp-feature-proof::before { content:"✦"; font-size:10px; }
        .landing .lp-feature-art { position:relative; display:grid; place-items:center; min-width:0; min-height:280px; }
        .landing .lp-feature-art::before { content:""; position:absolute; width:min(82%,480px); height:78%; border-radius:48% 52% 44% 56%; background:rgba(127,225,212,.2); filter:blur(1px); transform:rotate(-7deg); }
        .landing .lp-art-overline { display:flex; align-items:center; justify-content:space-between; gap:12px; color:#15C1B5; font-size:9px; font-weight:800; letter-spacing:.14em; }
        .landing .lp-art-overline i,.landing .lp-art-call-state i,.landing .lp-art-listening i { width:7px; height:7px; border-radius:50%; background:#9ca77e; box-shadow:0 0 0 4px rgba(156,167,126,.12); }
        .landing .lp-art-call {
          position:relative; z-index:1; display:flex; flex-direction:column; align-items:center;
          width:min(100%,330px); min-height:320px; padding:24px 26px 20px;
          border:1px solid rgba(207,215,232,.24); border-radius:25px; color:#E7EBF2;
          background:linear-gradient(155deg,#152353,#101C42 75%); box-shadow:0 24px 55px rgba(18,30,71,.2);
        }
        .landing .lp-art-call .lp-art-overline { width:100%; }
        .landing .lp-art-avatar { display:grid; place-items:center; width:70px; height:70px; margin:25px 0 12px; border:1px solid #15C1B5; border-radius:50%; color:#CFD7E8; background:radial-gradient(circle,#182960,#13214D 70%); font-family:Georgia,serif; font-size:28px; }
        .landing .lp-art-call > strong { color:#F1F3F7; font-size:17px; }
        .landing .lp-art-call > small { margin-top:5px; color:#8895B0; font-size:10px; }
        .landing .lp-art-wave { display:flex; align-items:center; justify-content:center; gap:4px; width:100%; height:55px; margin-top:13px; }
        .landing .lp-art-wave i { width:3px; height:var(--bar); max-height:48px; border-radius:5px; background:linear-gradient(180deg,#CFD7E8,#15C1B5); opacity:.85; }
        .landing .lp-art-call-state { display:flex; align-items:center; gap:9px; margin-top:auto; color:#ACB5C7; font-size:10px; }
        .landing .lp-art-customer,.landing .lp-art-transcript,.landing .lp-art-summary {
          position:relative; z-index:1; width:min(100%,490px); padding:25px 28px;
          border:1px solid #C8D0E1; border-radius:5px 20px 20px 20px;
          background:#FAFBFD; box-shadow:0 22px 48px rgba(21,35,82,.1);
        }
        .landing .lp-art-customer .lp-art-overline,.landing .lp-art-transcript .lp-art-overline { margin-bottom:22px; color:#15C1B5; }
        .landing .lp-art-customer-head { display:flex; align-items:center; gap:13px; padding-bottom:19px; border-bottom:1px solid #DEE3ED; }
        .landing .lp-art-customer-head .lp-art-avatar { flex:none; width:48px; height:48px; margin:0; border:0; color:#18285F; background:#D8DEEA; font-size:20px; }
        .landing .lp-art-customer-head > div:nth-child(2) { display:grid; gap:4px; }
        .landing .lp-art-customer-head strong { color:#142250; font-size:15px; }
        .landing .lp-art-customer-head small { color:#7786A5; font-size:10px; }
        .landing .lp-art-customer-head > span { margin-left:auto; padding:6px 9px; border-radius:20px; color:#66724f; background:#edf0e5; font-size:9px; white-space:nowrap; }
        .landing .lp-art-customer-line { display:flex; justify-content:space-between; gap:10px; padding:13px 0; border-bottom:1px solid #E2E7F0; color:#6F7F9F; font-size:10px; }
        .landing .lp-art-customer-line b { color:#13214D; font-size:11px; }
        .landing .lp-art-greeting { margin-top:17px; padding:14px 16px; border-left:2px solid #15C1B5; color:#424D63; background:#E8ECF3; font-size:12px; line-height:1.7; }
        .landing .lp-art-chat-row { display:grid; grid-template-columns:85px minmax(0,1fr); align-items:start; gap:12px; margin-top:13px; }
        .landing .lp-art-chat-row > span { padding-top:10px; color:#67789A; font-size:10px; font-weight:750; }
        .landing .lp-art-chat-row p { margin:0; padding:10px 13px; border-radius:3px 13px 13px 13px; color:#17275C; background:#E7EAF1; font-size:11px; line-height:1.7; }
        .landing .lp-art-chat-row.is-ai p { color:#E9ECF3; background:#152455; border-radius:13px 3px 13px 13px; }
        .landing .lp-art-chat-row.is-ai > span { color:#15C1B5; }
        .landing .lp-art-listening { display:flex; align-items:center; gap:9px; margin:20px 0 0 97px; color:#637495; font-size:9px; }
        .landing .lp-art-summary { padding:24px 27px 20px; }
        .landing .lp-art-summary-top { display:flex; justify-content:space-between; align-items:center; gap:10px; padding-bottom:15px; border-bottom:1px solid #D6DCE9; color:#5B6A89; font-size:9px; font-weight:800; letter-spacing:.12em; }
        .landing .lp-art-summary-top b { color:#72805e; font-size:9px; letter-spacing:0; }
        .landing .lp-art-language { display:flex; align-items:center; gap:7px; margin:17px 0 19px; }
        .landing .lp-art-language span { display:grid; place-items:center; width:29px; height:25px; border:1px solid #CFD7E8; color:#13AEA3; font-size:9px; font-weight:800; }
        .landing .lp-art-language small { margin-left:4px; color:#70809F; font-size:10px; }
        .landing .lp-art-summary > strong { color:#152353; font-size:13px; }
        .landing .lp-art-summary ul { display:grid; gap:9px; margin:12px 0 20px; padding-left:17px; color:#505D78; font-size:11px; line-height:1.6; }
        .landing .lp-art-delivery { display:flex; justify-content:space-between; align-items:center; gap:10px; padding-top:14px; border-top:1px solid #D6DCE9; color:#7685A4; font-size:10px; }
        .landing .lp-art-delivery b { display:flex; align-items:center; gap:8px; color:#465168; font-size:11px; }
        .landing .lp-art-delivery b i { display:grid; place-items:center; width:22px; height:22px; border-radius:7px; color:#E8EBF2; background:#8a9a70; font-style:normal; }
        .landing .lp-feature-chapter-2 .lp-feature-art::before { background:rgba(127,225,212,.16); transform:rotate(5deg); }
        .landing .lp-feature-chapter-3 .lp-feature-art::before { background:rgba(145,157,182,.18); transform:rotate(-3deg); }
        .landing .lp-feature-chapter-4 .lp-feature-art::before { background:rgba(21,193,181,.18); transform:rotate(4deg); }
        .landing .lp-feature-outro { display:flex; justify-content:space-between; align-items:center; gap:20px; width:calc(100% - 40px); max-width:1120px; margin:20px auto 0; padding:22px 0 0; border-top:1px solid rgba(21,193,181,.2); color:#637495; font-size:11px; }
        .landing .lp-feature-outro b { color:#15C1B5; font-size:12px; letter-spacing:.08em; }
        @media (max-width:760px) {
          .landing .lp-feature-section { padding:48px 0 24px; }
          .landing .lp-feature-intro { grid-template-columns:1fr; gap:14px; width:calc(100% - 36px); margin-bottom:30px; }
          .landing .lp-feature-intro .lp-h2 { font-size:36px; }
          .landing .lp-feature-intro > p { max-width:520px; font-size:13px; }
          .landing .lp-feature-chapter,.landing .lp-feature-chapter:nth-child(even) {
            grid-template-columns:1fr; gap:18px; min-height:0; padding:32px 18px 38px;
          }
          .landing .lp-feature-chapter:nth-child(even) .lp-feature-chapter-copy,
          .landing .lp-feature-chapter:nth-child(even) .lp-feature-art { order:initial; }
          .landing .lp-feature-chapter-copy { max-width:560px; }
          .landing .lp-feature-kicker { margin-bottom:12px; }
          .landing .lp-feature-chapter h3 { margin-bottom:10px; font-size:29px; }
          .landing .lp-feature-chapter-copy > p { font-size:13px; }
          .landing .lp-feature-proof { margin-top:14px; }
          .landing .lp-feature-art { min-height:250px; }
          .landing .lp-art-call { min-height:285px; }
          .landing .lp-art-customer,.landing .lp-art-transcript,.landing .lp-art-summary { padding:20px 18px; }
          .landing .lp-art-chat-row { grid-template-columns:72px minmax(0,1fr); gap:8px; }
          .landing .lp-art-listening { margin-left:80px; }
          .landing .lp-feature-outro { width:calc(100% - 36px); font-size:9px; }
          .landing .lp-feature-outro b { font-size:10px; }
        }
        /* Compact, open feature flow: no enclosing panel or row dividers. */
        .landing .lp-overview-shell {
          max-width:1480px !important; margin:0 auto !important; padding:0 !important;
          border:0 !important; border-radius:0 !important; background:transparent !important;
          box-shadow:none !important;
        }
        .landing .lp-overview-shell::before { content:none !important; }
        .landing .lp-overview-shell .lp-feature-section {
          position:relative; isolation:auto;
          padding:clamp(34px,4vw,54px) clamp(22px,4.5vw,58px) 28px !important;
          border:0 !important; border-radius:0 !important;
          background:transparent !important; box-shadow:none !important;
        }
        .landing .lp-overview-shell .lp-feature-section::before,
        .landing .lp-overview-shell .lp-feature-section::after {
          content:none !important; display:none !important;
          background:none !important; opacity:0 !important;
        }
        .landing .lp-feature-intro { margin-bottom:clamp(14px,2vw,24px) !important; }
        .landing .lp-feature-chapters { max-width:1120px; }
        .landing .lp-feature-chapter,
        .landing .lp-feature-chapter:nth-child(even) {
          min-height:270px !important; padding:18px 20px !important;
          gap:clamp(28px,5vw,68px) !important; border:0 !important;
          border-top:0 !important; border-bottom:0 !important;
        }
        .landing .lp-feature-chapter-copy { max-width:480px; }
        .landing .lp-feature-kicker { margin-bottom:12px; }
        .landing .lp-feature-chapter h3 { margin-bottom:10px; }
        .landing .lp-feature-proof { margin-top:14px; padding-top:0; border:0; }
        .landing .lp-feature-outro { margin-top:12px; padding-top:0; border:0; }
        /* Mockup cards lean toward the outside edge of their alternating column. */
        .landing .lp-feature-chapter:nth-child(odd) .lp-art-call,
        .landing .lp-feature-chapter:nth-child(odd) .lp-art-customer,
        .landing .lp-feature-chapter:nth-child(odd) .lp-art-transcript,
        .landing .lp-feature-chapter:nth-child(odd) .lp-art-summary {
          transform:rotate(2.2deg) translateY(-2px);
          transform-origin:center center;
          transition:transform .35s cubic-bezier(.2,.7,.2,1),box-shadow .35s ease;
        }
        .landing .lp-feature-chapter:nth-child(even) .lp-art-call,
        .landing .lp-feature-chapter:nth-child(even) .lp-art-customer,
        .landing .lp-feature-chapter:nth-child(even) .lp-art-transcript,
        .landing .lp-feature-chapter:nth-child(even) .lp-art-summary {
          transform:rotate(-2.2deg) translateY(-2px);
          transform-origin:center center;
          transition:transform .35s cubic-bezier(.2,.7,.2,1),box-shadow .35s ease;
        }
        @media (hover:hover) and (min-width:761px) {
          .landing .lp-feature-chapter:nth-child(odd) .lp-art-call:hover,
          .landing .lp-feature-chapter:nth-child(odd) .lp-art-customer:hover,
          .landing .lp-feature-chapter:nth-child(odd) .lp-art-transcript:hover,
          .landing .lp-feature-chapter:nth-child(odd) .lp-art-summary:hover,
          .landing .lp-feature-chapter:nth-child(even) .lp-art-call:hover,
          .landing .lp-feature-chapter:nth-child(even) .lp-art-customer:hover,
          .landing .lp-feature-chapter:nth-child(even) .lp-art-transcript:hover,
          .landing .lp-feature-chapter:nth-child(even) .lp-art-summary:hover {
            transform:rotate(0) translateY(-5px) scale(1.015);
          }
        }
        @media (max-width:760px) {
          .landing .lp-overview-shell .lp-feature-section { padding:28px 18px 20px !important; }
          .landing .lp-feature-intro { margin-bottom:16px !important; }
          .landing .lp-feature-chapter,.landing .lp-feature-chapter:nth-child(even) {
            min-height:0 !important; padding:20px 0 24px !important; gap:14px !important;
            border:0 !important;
          }
          .landing .lp-feature-proof { margin-top:10px; }
          .landing .lp-feature-chapter:nth-child(odd) .lp-art-call,
          .landing .lp-feature-chapter:nth-child(odd) .lp-art-customer,
          .landing .lp-feature-chapter:nth-child(odd) .lp-art-transcript,
          .landing .lp-feature-chapter:nth-child(odd) .lp-art-summary { transform:rotate(1deg); }
          .landing .lp-feature-chapter:nth-child(even) .lp-art-call,
          .landing .lp-feature-chapter:nth-child(even) .lp-art-customer,
          .landing .lp-feature-chapter:nth-child(even) .lp-art-transcript,
          .landing .lp-feature-chapter:nth-child(even) .lp-art-summary { transform:rotate(-1deg); }
        }
        @media (prefers-reduced-motion:reduce) {
          .landing .lp-feature-chapter,.landing .lp-feature-art { animation:none!important; transition:none!important; }
        }
      `}</style>
      <style jsx global>{`
        .landing .lp-dark.lp-hero { background:#101B3E; isolation:isolate; }
        .landing .lp-dark.lp-hero::before {
          content:''; position:absolute; z-index:-2; inset:-3%; pointer-events:none;
          background-image:linear-gradient(115deg,rgba(15,26,61,.76),rgba(15,26,61,.52) 48%,rgba(15,26,61,.78)),radial-gradient(ellipse at 75% 20%,rgba(21,193,181,.35),transparent 45%),linear-gradient(135deg,#101C41 0%,#13204C 55%,#121E47 100%);
          background-size:cover,112% 112%; background-position:center,0% 48%;
          opacity:.9; transform:scale(1.02);
          animation:lpHeroMarbleDrift 38s ease-in-out infinite alternate;
          will-change:background-position,transform;
        }
        .landing .lp-dark.lp-hero::after {
          content:''; position:absolute; z-index:-1; inset:-18% -10%; pointer-events:none;
          opacity:.75; mix-blend-mode:screen;
          background:linear-gradient(112deg,transparent 30%,rgba(207,215,232,.045) 44%,rgba(207,215,232,.14) 50%,rgba(207,215,232,.04) 56%,transparent 70%),radial-gradient(ellipse at 28% 48%,rgba(21,193,181,.15),transparent 38%);
          animation:lpHeroGoldFlow 19s ease-in-out infinite alternate;
        }
        @keyframes lpHeroMarbleDrift { 0% { background-position:center,0% 48%; transform:scale(1.02); } 100% { background-position:center,100% 52%; transform:scale(1.08); } }
        @keyframes lpHeroGoldFlow { 0% { transform:translate3d(-3%,1%,0) rotate(-2deg); opacity:.4; } 100% { transform:translate3d(3%,-1%,0) rotate(2deg); opacity:.9; } }
        .landing .lp-hero-slogan {
          display:block; min-height:2.32em; margin:22px 0 24px;
          overflow:visible; white-space:pre-line; word-break:keep-all;
          font-size:clamp(48px,5.3vw,72px); font-weight:800;
          letter-spacing:-.045em; line-height:1.16;
          text-shadow:0 8px 32px rgba(15,26,61,.16);
        }
        .landing .lp-hero-slogan em { color:#CFD7E8; font-style:italic; text-shadow:0 0 34px rgba(21,193,181,.18); }
        .landing .lp-slogan-caret {
          display:inline-block; width:3px; height:.82em; margin-left:7px;
          vertical-align:-.04em; border-radius:3px; background:#CFD7E8;
          box-shadow:0 0 14px rgba(207,215,232,.55);
          animation:lpSloganCaretBlink .85s steps(2,end) infinite;
        }
        @keyframes lpSloganCaretBlink { 50% { opacity:0; } }
        @media (max-width:700px) {
          .landing .lp-hero-slogan { min-height:2.32em; font-size:clamp(40px,10vw,56px); }
        }
        @media (prefers-reduced-motion:reduce) {
          .landing .lp-dark.lp-hero::before,.landing .lp-dark.lp-hero::after,.landing .lp-slogan-caret { animation:none!important; }
        }
      `}</style>
      <header className="lp-nav">
        <Brand tone="dark" sub="AI รับสาย · ITTS" />
        <nav className="lp-nav-links" aria-label="เมนูหน้าเว็บไซต์">
          <a href="#CFD7E8tures-title">ความสามารถ</a>
          <a href="#how-title">การทำงาน</a>
          <a href="#pricing-title">ราคา</a>
        </nav>
        <div className="lp-account">
          <Link href={ctaHref} className="btn btn-gold">{ctaLabel}</Link>
          {user && (
            <button type="button" className="btn btn-ghost-light" onClick={handleSignOut} disabled={signingOut}>
              {signingOut ? 'กำลังออกจากระบบ…' : 'ออกจากระบบ'}
            </button>
          )}
        </div>
      </header>
      {signOutError && <p className="lp-auth-error" role="alert">ออกจากระบบไม่สำเร็จ กรุณาลองอีกครั้ง</p>}

      <section className="lp-dark lp-hero">
        <Veins opacity={0.1} />

        <div className="lp-hero-inner">
          <div className="lp-hero-text">
            <span className="lp-badge">AI Voicebot สำหรับ ITTS Cloud Contact Center</span>
            <p className="lp-hero-slogan" aria-label={LOGIN_SLOGANS[sloganIndex]}><em>{typedSlogan}</em><span className="lp-slogan-caret" aria-hidden="true" /></p>
            <p className="lp-lead">เสริม Cloud Contact Center ของ ITTS ด้วย AI ที่รับสายเข้าภาษาไทยได้หลายคู่สายพร้อมกัน ตอบคำถามที่ลูกค้าถามบ่อย และส่งข้อมูลเพิ่มเติมทางอีเมล ก่อนโอนให้เจ้าหน้าที่เมื่อจำเป็น</p>
            <div className="lp-cta">
              <Link href={ctaHref} className="btn btn-gold btn-lg">{ctaLabel}<ArrowRightIcon /></Link>
              <button type="button" className="btn btn-ghost-light btn-lg" onClick={() => howRef.current?.scrollIntoView({ behavior: 'smooth' })}>ดูวิธีทำงาน</button>
            </div>
          </div>

          <div className="lp-mock" aria-label="ตัวอย่างการทำงานของ น้องไอติม">
            <div className="lp-call">
              <div className="lp-call-head">
                <span className="avatar" style={{ background: '#EBEEF4' }}><BrandMark size={30} /></span>
                <span className="who"><span className="strong">น้องไอติม</span><span className="muted small">ตัวอย่างบทสนทนา · {demo.status}</span></span>
                <span className="wave" aria-hidden="true"><i /><i /><i /><i /></span>
                <span className="lp-call-time">LIVE DEMO</span>
              </div>
              <div className="lp-demo-tabs" role="group" aria-label="เลือกตัวอย่างบทสนทนา">
                {DEMOS.map((item, index) => (
                  <button key={item.label} type="button" onClick={() => setActiveDemo(index)} aria-pressed={activeDemo === index} style={{ border: activeDemo === index ? '1px solid #15C1B5' : '1px solid rgba(255,255,255,.12)', background: activeDemo === index ? 'rgba(21,193,181,.2)' : 'rgba(255,255,255,.04)', color: activeDemo === index ? '#CFD7E8' : '#C8CCD4', borderRadius: 999, padding: '7px 10px', fontSize: 11, cursor: 'pointer' }}>
                    {index + 1}. {item.label}
                  </button>
                ))}
              </div>
              <div className="lp-bubbles" aria-live="polite">
                {demo.transcript.map(([role, text], index) => <span key={index} className={'lp-bubble ' + role}>{text}</span>)}
              </div>
            </div>
            <div className="lp-line">
              <div className="lp-line-head">
                <span className="ok"><CheckIcon width={16} height={16} />บันทึกผลการสนทนาแล้ว</span>
                <span className="tag tag-new">{demo.tag}</span>
              </div>
              <p style={{ fontSize: 13, lineHeight: 1.75, color: '#DCE0E7' }}>{demo.summary}</p>
              <p style={{ marginTop: 8, fontSize: 11, color: '#A3A6AD' }}>ข้อมูลตัวอย่างสำหรับเดโม</p>
            </div>
          </div>
        </div>
      </section>

      <div className="lp-overview-shell">
      <section className="lp-section lp-feature-section" aria-labelledby="features-title">
        <div className="lp-feature-intro">
          <div>
            <span className="eyebrow">จากสายเรียกเข้า สู่คำตอบที่ถูกต้อง</span>
            <h2 id="features-title" className="lp-h2">หนึ่งสายสนทนา<br/><em>ลดภาระ Call Center ได้จริง</em></h2>
          </div>
          <p>น้องไอติม รับคำถามซ้ำ ๆ แทนเจ้าหน้าที่ ทีมจึงมีเวลาดูแลเรื่องที่ต้องใช้คนจริง</p>
        </div>
        <div className="lp-feature-chapters">
          {FEATURES.map((feature, index) => (
            <article className={`lp-feature-chapter lp-feature-chapter-${index + 1}`} key={feature.title}>
              <div className="lp-feature-chapter-copy">
                <span className="lp-feature-kicker"><b>0{index + 1}</b><i /> {["ไม่มีสายรอคิว","รู้จักคนที่โทรเข้ามา","ตอบจากข้อมูลในระบบ","ส่งข้อมูลต่อให้ลูกค้า"][index]}</span>
                <h3>{feature.title}</h3>
                <p>{feature.detail}</p>
                <span className="lp-feature-proof">{feature.subtitle}</span>
              </div>
              <div className={`lp-feature-art lp-feature-art-${index + 1}`} aria-hidden="true">
                {index === 0 && <div className="lp-art-call">
                  <span className="lp-art-overline">INCOMING CALL <i /></span>
                  <div className="lp-art-avatar">ก</div>
                  <strong>สายเรียกเข้า</strong><small>Call Center · 3 สายพร้อมกัน</small>
                  <div className="lp-art-wave">{Array.from({length:25},(_,i)=><i key={i} style={{"--bar":`${18+((i*17)%48)}px`}} />)}</div>
                  <span className="lp-art-call-state"><i/> น้องไอติมกำลังรับสาย</span>
                </div>}
                {index === 1 && <div className="lp-art-customer">
                  <span className="lp-art-overline">CALLER IDENTIFIED</span>
                  <div className="lp-art-customer-head"><div className="lp-art-avatar">ส</div><div><strong>คุณสมชาย</strong><small>สมาชิก 123456</small></div><span>✓ รู้จักแล้ว</span></div>
                  <div className="lp-art-customer-line"><span>เบอร์โทรศัพท์</span><b>099-999-9999</b></div>
                  <div className="lp-art-customer-line"><span>แต้มคงเหลือ</span><b>1,250 แต้ม</b></div>
                  <div className="lp-art-greeting">“สวัสดีค่ะคุณสมชาย วันนี้ให้ช่วยเรื่องอะไรดีคะ”</div>
                </div>}
                {index === 2 && <div className="lp-art-transcript">
                  <span className="lp-art-overline">LIVE CONVERSATION · 00:42</span>
                  <div className="lp-art-chat-row"><span>ลูกค้า</span><p>วันนี้ E20 ลิตรละเท่าไหร่ครับ</p></div>
                  <div className="lp-art-chat-row is-ai"><span>น้องไอติม</span><p>วันนี้ E20 ลิตรละ 32.94 บาทค่ะ</p></div>
                  <div className="lp-art-chat-row"><span>ลูกค้า</span><p>ส่งโปรโมชันสมาชิกทางอีเมลได้ไหมครับ</p></div>
                  <div className="lp-art-listening"><i/> กำลังดึงข้อมูลจากระบบ</div>
                </div>}
                {index === 3 && <div className="lp-art-summary">
                  <div className="lp-art-summary-top"><span>CALL SUMMARY</span><b>ส่งอีเมลแล้ว ✓</b></div>
                  <div className="lp-art-language"><span>@</span><small>demo@example.com</small></div>
                  <strong>สิ่งที่ส่งให้ลูกค้า</strong>
                  <ul><li>รายละเอียดโปรโมชันสมาชิก</li><li>วิธีแลกแต้มเป็นส่วนลดน้ำมัน</li></ul>
                  <div className="lp-art-delivery"><span>ส่งต่อผ่าน</span><b><i>↗</i> อีเมล + CRM</b></div>
                </div>}
              </div>
            </article>
          ))}
        </div>
        <div className="lp-feature-outro"><span>ทุกสายมีความหมาย</span><b>รับสาย · ตอบ · ส่งต่อ</b></div>
      </section>

      <section ref={howRef} className="lp-how" aria-labelledby="how-title">
        <div className="lp-section">
          <div className="lp-section-head">
            <span className="eyebrow">การเชื่อมต่อระบบ</span>
            <h2 id="how-title" className="lp-h2">ต่อกับ ITTS Cloud PBX ผ่าน SIP Trunk</h2>
            <p>โครงสร้างการทำงาน ตั้งแต่ลูกค้าโทรเข้า จนข้อมูลถูกส่งและบันทึก</p>
          </div>
          <div className="lp-call-journey">
            <div className="lp-journey-origin">
              <span className="lp-journey-orbit"><PhoneIcon width={25} height={25} /></span>
              <span className="lp-journey-origin-label">INBOUND CALL</span>
              <strong>สายเรียกเข้า</strong>
              <small>เบอร์ Call Center เดิม</small>
            </div>
            <div className="lp-journey-track">
              <div className="lp-journey-track-line"><span /></div>
              <div className="lp-journey-stages">
                {CONNECT_STEPS.map((step, index) => (
                  <article key={step.number} className={index === 2 ? 'lp-journey-stage is-ai' : index === 3 ? 'lp-journey-stage is-output' : 'lp-journey-stage'}>
                    <div className="lp-journey-stage-top">
                      <span className="lp-journey-node">{step.number}</span>
                      <span className="lp-journey-stage-tag">{['SOURCE','ROUTING','AI PROCESSING','DELIVERY'][index]}</span>
                    </div>
                    <h3>{step.title}</h3>
                    <p>{step.detail}</p>
                    <span className="lp-journey-stage-foot">{['รับสายจากลูกค้า','ส่งต่อผ่านระบบโทรศัพท์','สนทนาและตอบคำถาม','ส่งข้อมูลและบันทึกผล'][index]}</span>
                  </article>
                ))}
              </div>
            </div>
            <div className="lp-journey-destination">
              <span className="lp-journey-destination-mark"><ChatIcon width={23} height={23} /></span>
              <span><small>EMAIL · CRM</small><strong>ลูกค้าได้คำตอบ</strong></span>
            </div>
          </div>
          <div className="lp-journey-note"><span>หมายเหตุ</span><p>กำหนดได้ว่าจะให้ น้องไอติม รับทุกสาย รับเฉพาะสายล้น หรือรับเฉพาะนอกเวลาทำการ และโอนกลับหาเจ้าหน้าที่ได้ทุกเมื่อ</p></div>
        </div>
      </section>
      </div>

      <section className="lp-section lp-pricing-section" aria-labelledby="pricing-title">
        <div className="lp-pricing-heading">
          <div>
            <span className="eyebrow">PRICING</span>
            <h2 id="pricing-title" className="lp-h2">แพ็กเกจและราคา</h2>
            <p>รายละเอียดราคาจะแจ้งเพิ่มเติม ตามปริมาณสายและขอบเขตการเชื่อมต่อ</p>
          </div>
          <div className="lp-pricing-heading-note"><span className="lp-live-dot" /> แจ้งค่าใช้จ่ายครบก่อนเริ่มงาน</div>
        </div>
        <div className="lp-price-placeholder">พื้นที่สำหรับใส่ตารางราคา</div>
        <div className="lp-pricing-assurances">
          <div><span className="lp-assurance-mark">01</span><p><strong>คิดตามการใช้งานจริง</strong><small>คำนวณจากจำนวนนาทีที่ น้องไอติม รับสาย</small></p></div>
          <div><span className="lp-assurance-mark">02</span><p><strong>สัญญายืดหยุ่น</strong><small>คุยระยะเวลาและปริมาณนาทีให้เหมาะกับธุรกิจ</small></p></div>
          <div><span className="lp-assurance-mark">03</span><p><strong>เชื่อมต่อผ่าน API</strong><small>ขอบเขตการเชื่อมต่อ CRM และระบบสมาชิก สรุปร่วมกับทีมเทคนิค</small></p></div>
        </div>
      </section>

      <div className="lp-band-wrap">
        <section className="lp-band">
          <Veins opacity={0.1} />
          <div>
            <h2>สำหรับทีม Call Center ของ ITTS</h2>
            <p>ดูสายเข้า ผลการสนทนา และรายชื่อสมาชิกได้ในที่เดียว</p>
          </div>
          <Link href={ctaHref} className="btn btn-gold btn-lg">{ctaLabel}<ArrowRightIcon /></Link>
        </section>
      </div>

      <footer className="lp-footer">
        <span>IT Telecom Solution Co., Ltd. × Botnoi Group · เวอร์ชันเดโม</span>
        <span className="strong" style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}><ChatIcon width={14} height={14} />น้องไอติม</span>
      </footer>
    </div>
  );
}
