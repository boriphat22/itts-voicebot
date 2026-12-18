import { ChatIcon } from '@/components/Icons.jsx';
import styles from './SiteFooter.module.css';

export default function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <section className={styles.contact} aria-label="ติดต่อ ITTS">
        <div className={styles.heading}>
          <h2>สำหรับทีม Call Center ของ ITTS</h2>
          <p>ดูสายเข้า ผลการสนทนา และรายชื่อสมาชิกได้ในที่เดียว</p>
        </div>
        <div className={styles.details}>
          <div className={styles.company}>
            <b>IT Telecom Solution Co., Ltd.</b>
            <span>406/39 ถนนเลียบคลองสอง แขวงบางชัน เขตคลองสามวา กรุงเทพฯ 10510</span>
          </div>
          <div>
            <b>โทร</b>
            <a href="tel:020169999">02-016-9999 · 064-646-3535</a>
          </div>
          <div>
            <b>อีเมล</b>
            <a href="mailto:sales@itts.co.th">sales@itts.co.th</a>
          </div>
          <div>
            <b>LINE</b>
            <span>@cloudcallcenter</span>
          </div>
        </div>
      </section>
      <div className={styles.bottom}>
        <span>IT Telecom Solution Co., Ltd. × Botnoi Group · เวอร์ชันเดโม</span>
        <span className={styles.brand}><ChatIcon width={14} height={14} />น้องไอติม</span>
      </div>
    </footer>
  );
}
