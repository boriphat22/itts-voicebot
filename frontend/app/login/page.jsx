'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/auth.jsx';
import { isDemoMode } from '@/lib/supabase.js';
import AuthLayout from '@/components/AuthLayout.jsx';
import { BrandMark } from '@/components/Brand.jsx';

export default function Login() {
  const { user, ready, signIn, signInWithGoogle, enterDemo } = useAuth();
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [showReset, setShowReset] = useState(false);
  const [resetMessage, setResetMessage] = useState('');
  const [lineMessage, setLineMessage] = useState('');

  useEffect(() => {
    if (ready && user) router.replace('/dashboard');
  }, [ready, user, router]);

  async function submit(event) {
    event.preventDefault();
    setError('');
    if (!email.trim() || !password) {
      setError('กรุณากรอกอีเมลและรหัสผ่าน');
      return;
    }
    setBusy(true);
    try {
      await signIn(email.trim(), password);
    } catch (err) {
      setError(err.message || 'ไม่สามารถเข้าสู่ระบบได้');
      setBusy(false);
    }
  }

  async function loginWithGoogle() {
    setError('');
    setBusy(true);
    try {
      await signInWithGoogle();
    } catch (err) {
      setError(err.message || 'ไม่สามารถเชื่อมต่อ Google ได้');
      setBusy(false);
    }
  }

  function requestPasswordReset(event) {
    event.preventDefault();
    if (!email.trim()) {
      setResetMessage('กรุณากรอกอีเมลในช่องด้านบนก่อน');
      return;
    }
    setResetMessage('Mockup Demo: ระบบได้รับคำขอรีเซ็ตรหัสผ่านแล้ว');
  }

  return (
    <AuthLayout variant="login">
      <form onSubmit={submit} noValidate>
        <div className="auth-title">
          <h1><BrandMark size={36} /><span>เข้าสู่ระบบ</span></h1>
          <p>ยินดีต้อนรับกลับมา จัดการทุกการสื่อสารได้ที่นี่</p>
        </div>

        <label className="input-group">
          อีเมล
          <input type="email" autoComplete="username" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="name@itts.co.th" />
        </label>

        <label className="input-group">
          รหัสผ่าน
          <span className="auth-password-wrap">
            <input type={showPassword ? 'text' : 'password'} autoComplete="current-password" value={password} onChange={(event) => setPassword(event.target.value)} placeholder="กรอกรหัสผ่านของคุณ" />
            <button type="button" onClick={() => setShowPassword((visible) => !visible)} aria-label={showPassword ? 'ซ่อนรหัสผ่าน' : 'แสดงรหัสผ่าน'}>{showPassword ? 'ซ่อน' : 'แสดง'}</button>
          </span>
        </label>

        {error && <p className="form-error" role="alert">{error}</p>}

        <button type="submit" className="auth-submit" disabled={busy}>
          {busy ? 'กำลังเข้าสู่ระบบ…' : 'เข้าสู่ระบบ'}
        </button>

        <div className="auth-links">
          <button type="button" onClick={() => { setShowReset((visible) => !visible); setResetMessage(''); }}>
            Forget Password?
          </button>
          <Link href="/register">สมัครสมาชิก</Link>
        </div>

        {showReset && (
          <div className="auth-reset">
            <p>กรอกอีเมลในช่องด้านบน แล้วกดปุ่มเพื่อจำลองการส่งลิงก์รีเซ็ตรหัสผ่าน</p>
            <div className="auth-reset-actions">
              <button type="button" onClick={requestPasswordReset}>ส่งลิงก์รีเซ็ตรหัสผ่าน</button>
              <button type="button" onClick={() => { setShowReset(false); setResetMessage(''); }}>ปิด</button>
            </div>
            {resetMessage && <p role="status" style={{ margin: '9px 0 0', color: '#347A40' }}>{resetMessage}</p>}
          </div>
        )}

        <div className="auth-divider">หรือเข้าสู่ระบบด้วย</div>

        <button type="button" className="auth-social" onClick={loginWithGoogle} disabled={busy}>
          <svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true"><path fill="#FFC107" d="M43.6 24.5c0-1.4-.1-2.8-.4-4.1H24v7.8h11a9.4 9.4 0 0 1-4.1 6.2v5.1h6.6c3.9-3.6 6.1-8.9 6.1-15Z"/><path fill="#34A853" d="M24 44c5.5 0 10.1-1.8 13.5-4.9l-6.6-5.1c-1.8 1.2-4.1 2-6.9 2-5.3 0-9.8-3.6-11.4-8.4H5.8v5.3A20 20 0 0 0 24 44Z"/><path fill="#4A90E2" d="M12.6 27.6a12 12 0 0 1 0-7.2v-5.3H5.8a20 20 0 0 0 0 17.8l6.8-5.3Z"/><path fill="#EA4335" d="M24 12c3 0 5.7 1 7.8 3.1l5.8-5.8C34.1 5.9 29.5 4 24 4A20 20 0 0 0 5.8 15.1l6.8 5.3C14.2 15.6 18.7 12 24 12Z"/></svg>
          เข้าสู่ระบบด้วย Google
        </button>

        <button type="button" className="auth-social auth-social--line" onClick={() => setLineMessage('LINE Login — Mockup Demo: ยังไม่ได้เชื่อมต่อ LINE Developers')} >
          <span className="auth-line-logo" aria-hidden="true">LINE</span>
          เข้าสู่ระบบด้วย LINE
        </button>
        {lineMessage && <p role="status" style={{ margin: '9px 0 0', color: '#398047', textAlign: 'center', fontSize: 11 }}>{lineMessage}</p>}

        {isDemoMode && (
          <>
            <div className="auth-divider">หรือทดลองใช้งาน</div>
            <button type="button" className="auth-submit" onClick={enterDemo}>เข้าสู่โหมดเดโม <span aria-hidden="true">→</span></button>
          </>
        )}
        <Link href="/" className="auth-home-link">← กลับไปหน้าแรก</Link>
      </form>
    </AuthLayout>
  );
}
