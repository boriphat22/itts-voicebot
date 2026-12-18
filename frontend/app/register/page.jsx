'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/auth.jsx';
import { isDemoMode } from '@/lib/supabase.js';
import AuthLayout from '@/components/AuthLayout.jsx';
import { BrandMark } from '@/components/Brand.jsx';

export default function Register() {
  const { user, ready, signUp, signInWithGoogle } = useAuth();
  const router = useRouter();
  const [form, setForm] = useState({ firstName: '', lastName: '', username: '', phone: '', email: '', password: '', confirmPassword: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [busy, setBusy] = useState(false);
  const [lineMessage, setLineMessage] = useState('');

  useEffect(() => {
    if (ready && user) router.replace('/dashboard');
  }, [ready, user, router]);

  function update(field, value) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  async function submit(event) {
    event.preventDefault();
    setError('');
    if (Object.values(form).some((value) => !value.trim())) {
      setError('กรุณากรอกข้อมูลให้ครบทุกช่อง');
      return;
    }
    if (!/^[a-zA-Z0-9_]{3,20}$/.test(form.username)) {
      setError('Username ต้องมี 3–20 ตัว และใช้ได้เฉพาะ a-z, 0-9 หรือ _');
      return;
    }
    if (form.password.length < 8) {
      setError('รหัสผ่านต้องมีอย่างน้อย 8 ตัวอักษร');
      return;
    }
    if (form.password !== form.confirmPassword) {
      setError('รหัสผ่านและการยืนยันรหัสผ่านไม่ตรงกัน');
      return;
    }
    setBusy(true);
    try {
      const data = await signUp({
        firstName: form.firstName.trim(),
        lastName: form.lastName.trim(),
        username: form.username.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        password: form.password,
      });
      if (data.session) router.replace('/dashboard');
      else setSuccess(true);
    } catch (err) {
      setError(err.message || 'ไม่สามารถสมัครสมาชิกได้ในขณะนี้');
      setBusy(false);
    }
  }

  async function googleSignup() {
    setError('');
    setBusy(true);
    try {
      await signInWithGoogle();
    } catch (err) {
      setError(err.message || 'ไม่สามารถเชื่อมต่อ Google ได้');
      setBusy(false);
    }
  }

  return (
    <AuthLayout variant="register">
      <form onSubmit={submit} noValidate>
        <div className="auth-title">
          <h1><BrandMark size={36} /><span>สร้างบัญชีใหม่</span></h1>
          <p>กรอกข้อมูลเพื่อเริ่มต้นใช้งาน ITTS</p>
        </div>

        {success ? (
          <div className="register-success" role="status">
            <strong>สมัครสมาชิกเรียบร้อยแล้ว</strong><br />
            กรุณาตรวจสอบอีเมล <strong>{form.email}</strong> เพื่อยืนยันบัญชีก่อนเข้าสู่ระบบ
            <p style={{ marginTop: 12 }}><Link href="/login">ไปหน้าเข้าสู่ระบบ →</Link></p>
          </div>
        ) : (
          <>
            <div className="register-grid">
              <label className="input-group">ชื่อ<input autoComplete="given-name" value={form.firstName} onChange={(event) => update('firstName', event.target.value)} placeholder="ชื่อจริง" /></label>
              <label className="input-group">นามสกุล<input autoComplete="family-name" value={form.lastName} onChange={(event) => update('lastName', event.target.value)} placeholder="นามสกุล" /></label>
            </div>
            <div className="register-grid register-identity-grid">
              <label className="input-group">Username<input autoComplete="username" value={form.username} onChange={(event) => update('username', event.target.value)} placeholder="เช่น itts_user" /></label>
              <label className="input-group">เบอร์โทรศัพท์<input type="tel" autoComplete="tel" value={form.phone} onChange={(event) => update('phone', event.target.value)} placeholder="08X-XXX-XXXX" /></label>
            </div>
            <label className="input-group">อีเมล<input type="email" autoComplete="email" value={form.email} onChange={(event) => update('email', event.target.value)} placeholder="name@example.com" /></label>
            <label className="input-group">รหัสผ่าน<span className="auth-password-wrap"><input type={showPassword ? 'text' : 'password'} autoComplete="new-password" value={form.password} onChange={(event) => update('password', event.target.value)} placeholder="อย่างน้อย 8 ตัว" /><button type="button" onClick={() => setShowPassword((visible) => !visible)} aria-label={showPassword ? 'ซ่อนรหัสผ่าน' : 'แสดงรหัสผ่าน'}>{showPassword ? 'ซ่อน' : 'แสดง'}</button></span></label>
            <label className="input-group">ยืนยันรหัสผ่าน<span className="auth-password-wrap"><input type={showConfirm ? 'text' : 'password'} autoComplete="new-password" value={form.confirmPassword} onChange={(event) => update('confirmPassword', event.target.value)} placeholder="กรอกรหัสผ่านอีกครั้ง" /><button type="button" onClick={() => setShowConfirm((visible) => !visible)} aria-label={showConfirm ? 'ซ่อนรหัสผ่าน' : 'แสดงรหัสผ่าน'}>{showConfirm ? 'ซ่อน' : 'แสดง'}</button></span></label>

            {error && <p className="form-error" role="alert">{error}</p>}
            <button type="submit" className="auth-submit" disabled={busy || isDemoMode}>{busy ? 'กำลังสร้างบัญชี…' : 'สมัครสมาชิก'}</button>

            <div className="auth-divider">หรือสมัครสมาชิกด้วย</div>
            <Link href="/login" className="auth-social">ฉันมีบัญชีผู้ใช้แล้ว</Link>
            <div className="register-social-row">
              <button type="button" className="auth-social" onClick={googleSignup} disabled={busy || isDemoMode}>
                <svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true"><path fill="#FFC107" d="M43.6 24.5c0-1.4-.1-2.8-.4-4.1H24v7.8h11a9.4 9.4 0 0 1-4.1 6.2v5.1h6.6c3.9-3.6 6.1-8.9 6.1-15Z"/><path fill="#34A853" d="M24 44c5.5 0 10.1-1.8 13.5-4.9l-6.6-5.1c-1.8 1.2-4.1 2-6.9 2-5.3 0-9.8-3.6-11.4-8.4H5.8v5.3A20 20 0 0 0 24 44Z"/><path fill="#4A90E2" d="M12.6 27.6a12 12 0 0 1 0-7.2v-5.3H5.8a20 20 0 0 0 0 17.8l6.8-5.3Z"/><path fill="#EA4335" d="M24 12c3 0 5.7 1 7.8 3.1l5.8-5.8C34.1 5.9 29.5 4 24 4A20 20 0 0 0 5.8 15.1l6.8 5.3C14.2 15.6 18.7 12 24 12Z"/></svg>
                สมัครด้วย Google
              </button>
              <button type="button" className="auth-social auth-social--line" onClick={() => setLineMessage('LINE Login — Mockup Demo: ยังไม่ได้เชื่อมต่อ LINE Developers')} disabled={busy}>
                <span className="auth-line-logo" aria-hidden="true">LINE</span>
                เข้าสู่ระบบด้วย LINE
              </button>
            </div>
            {lineMessage && <p role="status" style={{ margin: '8px 0 0', color: '#398047', textAlign: 'center', fontSize: 11 }}>{lineMessage}</p>}
          </>
        )}
        <Link href="/" className="auth-home-link">← กลับไปหน้าแรก</Link>
      </form>
    </AuthLayout>
  );
}
