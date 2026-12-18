import styles from './ProductPage.module.css';

const packages = [
  {
    id: 'starter',
    name: 'Starter',
    tagline: 'เริ่มต้น 1 use case',
    price: 'x,xxx',
    unit: 'บาท/เดือน',
    features: ['รวม x,xxx นาที', '1 use case', 'รายงานรายเดือน', 'ซัพพอร์ตเวลาทำการ'],
  },
  {
    id: 'business',
    name: 'Business',
    tagline: 'แนะนำ · 3 use case ครบ',
    price: 'xx,xxx',
    unit: 'บาท/เดือน',
    featured: true,
    features: ['รวม xx,xxx นาที', '3 use case', 'เชื่อม CRM', 'ส่งอีเมลอัตโนมัติ'],
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    tagline: 'องค์กรใหญ่ หลายสาขา',
    price: 'xxx,xxx',
    unit: 'บาท/เดือน',
    features: ['นาทีตามตกลง', 'use case ไม่จำกัด', 'ปรับบทและเสียงเฉพาะแบรนด์', 'ทีมดูแล 24 ชม.'],
  },
];

export default function ProductPage() {
  return (
    <div className={styles.page}>
      <div className={styles.ambient} aria-hidden="true"><i/><i/><i/></div>
      <main className={styles.container}>
        <section className={styles.hero} aria-labelledby="package-title">
          <div className={styles.heroCopy}>
            <p className={styles.eyebrow}>FIND THE RIGHT PACKAGE</p>
            <h1 id="package-title">แพ็กเกจที่ใช่<br/><em>สำหรับธุรกิจของคุณ</em></h1>
            <p className={styles.lead}>เลือกแพ็กเกจ Voicebot ให้เหมาะกับปริมาณการใช้งานและรูปแบบการดูแลของธุรกิจ ตั้งแต่เริ่มต้นใช้งานไปจนถึงองค์กรหลายสาขา</p>
            <div className={styles.heroActions}>
              <a href="mailto:sales@itts.co.th" className={styles.secondaryButton}>ติดต่อทีม ITTS <span>↗</span></a>
            </div>
          </div>
          <div className={styles.heroVisual} aria-label="น้องไอติม">
            <span className={styles.heroAccentBubble} aria-hidden="true"><svg viewBox="0 0 48 48" fill="none"><path d="M8 11.5A5.5 5.5 0 0 1 13.5 6h21A5.5 5.5 0 0 1 40 11.5v15a5.5 5.5 0 0 1-5.5 5.5H22l-9 7v-7.5a5.5 5.5 0 0 1-5-5.5v-14.5Z"/><path d="M16 17h16M16 23h11"/></svg></span>
            <span className={styles.heroAccentDiamond} aria-hidden="true"><svg viewBox="0 0 48 48" fill="none"><path d="m24 4 19 20-19 20L5 24 24 4Z"/><path d="m5 24 38 0M24 4l-7 20 7 20 7-20-7-20Z"/></svg></span>
            <span className={styles.heroAccentLeaf} aria-hidden="true"><svg viewBox="0 0 48 48" fill="none"><path d="M40 7C23 7 10 12 8 25c-1.2 8 5 14 12 12C33 34 39 21 40 7Z"/><path d="M7 42c7-12 14-18 25-27M18 31l-1-9m8 2 8-1"/></svg></span>
            <span className={styles.heroAccentBubbleSecond} aria-hidden="true"><svg viewBox="0 0 48 48" fill="none"><path d="M8 11.5A5.5 5.5 0 0 1 13.5 6h21A5.5 5.5 0 0 1 40 11.5v15a5.5 5.5 0 0 1-5.5 5.5H22l-9 7v-7.5a5.5 5.5 0 0 1-5-5.5v-14.5Z"/><path d="M16 17h16M16 23h11"/></svg></span>
            <span className={styles.heroAccentDiamondSecond} aria-hidden="true"><svg viewBox="0 0 48 48" fill="none"><path d="m24 4 19 20-19 20L5 24 24 4Z"/><path d="m5 24 38 0M24 4l-7 20 7 20 7-20-7-20Z"/></svg></span>
            <span className={styles.heroAccentLeafSecond} aria-hidden="true"><svg viewBox="0 0 48 48" fill="none"><path d="M40 7C23 7 10 12 8 25c-1.2 8 5 14 12 12C33 34 39 21 40 7Z"/><path d="M7 42c7-12 14-18 25-27M18 31l-1-9m8 2 8-1"/></svg></span>
            <span className={styles.heroAccentBubbleThird} aria-hidden="true"><svg viewBox="0 0 48 48" fill="none"><path d="M8 11.5A5.5 5.5 0 0 1 13.5 6h21A5.5 5.5 0 0 1 40 11.5v15a5.5 5.5 0 0 1-5.5 5.5H22l-9 7v-7.5a5.5 5.5 0 0 1-5-5.5v-14.5Z"/><path d="M16 17h16M16 23h11"/></svg></span>
            <span className={styles.heroAccentDiamondThird} aria-hidden="true"><svg viewBox="0 0 48 48" fill="none"><path d="m24 4 19 20-19 20L5 24 24 4Z"/><path d="m5 24 38 0M24 4l-7 20 7 20 7-20-7-20Z"/></svg></span>
            <span className={styles.heroAccentLeafThird} aria-hidden="true"><svg viewBox="0 0 48 48" fill="none"><path d="M40 7C23 7 10 12 8 25c-1.2 8 5 14 12 12C33 34 39 21 40 7Z"/><path d="M7 42c7-12 14-18 25-27M18 31l-1-9m8 2 8-1"/></svg></span>
            <img className={styles.heroLogo} src="/itim-logo.webp" alt="น้องไอติม" />
          </div>
        </section>

        <section className={styles.catalog} id="packages" aria-labelledby="packages-title">
          <div className={styles.sectionHeading}>
            <div><span className={styles.eyebrow}>PACKAGE OVERVIEW</span><h2 id="packages-title">เลือกแพ็กเกจ<br/><em>ที่เติบโตไปกับธุรกิจ</em></h2></div>
            <p>ราคาและรายละเอียดด้านล่างเป็น Mockup สำหรับแสดงรูปแบบแพ็กเกจเท่านั้น เงื่อนไขจริงสามารถปรับตามขอบเขตการใช้งานและความต้องการของแต่ละองค์กร</p>
          </div>

          <div className={styles.packageGrid}>
            {packages.map((item) => (
              <article key={item.id} className={`${item.featured ? styles.packageCardFeatured : styles.packageCard} ${item.id === 'enterprise' ? styles.packageCardEnterprise : ''}`}>
                <div className={styles.packageCardTop}>
                  <span className={styles.packageCode}>ITTS VOICEBOT · {item.id.toUpperCase()}</span>
                  {item.featured && <span className={styles.recommended}>แนะนำ</span>}
                </div>
                <div className={styles.packageIdentity}>
                  <h3>{item.name}</h3>
                  <p>{item.tagline}</p>
                </div>
                <div className={styles.packagePrice}>
                  <strong>{item.price}</strong>
                  <span>{item.unit}</span>
                </div>
                <div className={styles.packageDivider} />
                <ul className={styles.packageFeatures}>
                  {item.features.map((feature) => <li key={feature}><span aria-hidden="true">✓</span>{feature}</li>)}
                </ul>
                <a className={styles.packageContact} href="mailto:sales@itts.co.th">สอบถามแพ็กเกจนี้ <span aria-hidden="true">↗</span></a>
              </article>
            ))}
          </div>

          <div className={styles.packageFootnote} aria-label="เงื่อนไขราคา">
            <span>ค่าติดตั้ง <strong>xx,xxx บาท</strong></span>
            <i aria-hidden="true"/>
            <span>นาทีส่วนเกิน <strong>x.xx บาท/นาที</strong></span>
            <i aria-hidden="true"/>
            <span>ยังไม่รวม VAT 7%</span>
          </div>
          <p className={styles.packageDisclaimer}>หมายเหตุ: ราคาและตัวเลขทั้งหมดเป็นข้อมูลตัวอย่าง (Mockup) ไม่ใช่ข้อเสนอราคาอย่างเป็นทางการ</p>
        </section>
      </main>
    </div>
  );
}
