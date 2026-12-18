import Link from 'next/link';
import styles from './SiteNav.module.css';

const PROMO_ITEMS = [
  'A NEW VOICE FOR YOUR BUSINESS',
  'ALWAYS ON · 24/7',
  'ไม่พลาดทุกสายสำคัญ',
  'AI VOICE ผู้ช่วยธุรกิจยุคใหม่',
  'ยกระดับประสบการณ์ลูกค้า',
  'พร้อมดูแลลูกค้าตลอด 24 ชั่วโมง',
  'เชื่อมต่อระบบสื่อสารธุรกิจได้อย่างไร้รอยต่อ',
  'ตอบไว ใส่ใจทุกการสนทนา',
  'SMARTER CALLS · BETTER BUSINESS',
  'ไม่พลาดทุกโอกาสทางธุรกิจ',
];

export default function SiteNav({ ctaHref, ctaLabel, user, handleSignOut, signingOut }) {
  return (
    <header className={styles.nav}>
      <Link href="/" className={styles.brand} aria-label="ไอติม AI Voice หน้าแรก">
        <img src="/itim-logo.webp" alt="" />
        <span><b>ไอติม</b><small>AI VOICE</small></span>
      </Link>

      <nav className={styles.links} aria-label="เมนูหน้าเว็บไซต์">
        <Link href="/">หน้าแรก</Link>
        <Link href="/about">เกี่ยวกับ ITTS</Link>
        <Link href="/package">แพ็กเกจและราคา</Link>
      </nav>

      <div className={styles.marquee} aria-label="ข้อความแนะนำบริการไอติม AI Voice">
        <div className={styles.marqueeTrack}>
          {[...PROMO_ITEMS, ...PROMO_ITEMS].map((item, index) => (
            <span className={styles.marqueeItem} key={index}>
              {item}<b aria-hidden="true">✦</b>
            </span>
          ))}
        </div>
      </div>

      <div className={styles.actions}>
        <Link href={ctaHref} className={styles.primary}>{ctaLabel}</Link>
        {user && (
          <button type="button" className={styles.secondary} onClick={handleSignOut} disabled={signingOut}>
            {signingOut ? 'กำลังออกจากระบบ…' : 'ออกจากระบบ'}
          </button>
        )}
      </div>
    </header>
  );
}
