import Link from 'next/link';
import styles from './Hero.module.css';
import DecorativeDivider from './DecorativeDivider.jsx';

export default function HeroSection() {
  return (
    <section className={styles.hero} aria-labelledby="itim-hero-title">
      <div className={styles.ambient} aria-hidden="true">
        <span className={styles.glowLeft} />
        <span className={styles.glowRight} />
        <span className={styles.orbit} />
        <span className={styles.soundRings} />
        <div className={styles.particleField} aria-hidden="true">
          <img className={styles.particle} src="/particles/circle-solid.svg" alt="" aria-hidden="true" />
          <img className={styles.particle} src="/particles/leaf.svg" alt="" aria-hidden="true" />
          <img className={styles.particle} src="/particles/sparkle.svg" alt="" aria-hidden="true" />
          <img className={styles.particle} src="/particles/diamond.svg" alt="" aria-hidden="true" />
          <img className={styles.particle} src="/particles/ribbon.svg" alt="" aria-hidden="true" />
          <img className={styles.particle} src="/particles/speech-bubble.svg" alt="" aria-hidden="true" />
          <img className={styles.particle} src="/particles/circle-solid.svg" alt="" aria-hidden="true" />
          <img className={styles.particle} src="/particles/leaf.svg" alt="" aria-hidden="true" />
          <img className={styles.particle} src="/particles/sparkle.svg" alt="" aria-hidden="true" />
          <img className={styles.particle} src="/particles/diamond.svg" alt="" aria-hidden="true" />
          <img className={styles.particle} src="/particles/ribbon.svg" alt="" aria-hidden="true" />
          <img className={styles.particle} src="/particles/speech-bubble.svg" alt="" aria-hidden="true" />
          <img className={styles.particle} src="/particles/circle-solid.svg" alt="" aria-hidden="true" />
          <img className={styles.particle} src="/particles/leaf.svg" alt="" aria-hidden="true" />
          <img className={styles.particle} src="/particles/sparkle.svg" alt="" aria-hidden="true" />
          <img className={styles.particle} src="/particles/diamond.svg" alt="" aria-hidden="true" />
          <img className={styles.particle} src="/particles/ribbon.svg" alt="" aria-hidden="true" />
          <img className={styles.particle} src="/particles/speech-bubble.svg" alt="" aria-hidden="true" />
          <img className={styles.particle} src="/particles/circle-solid.svg" alt="" aria-hidden="true" />
          <img className={styles.particle} src="/particles/leaf.svg" alt="" aria-hidden="true" />
          <img className={styles.particle} src="/particles/sparkle.svg" alt="" aria-hidden="true" />
          <img className={styles.particle} src="/particles/diamond.svg" alt="" aria-hidden="true" />
          <img className={styles.particle} src="/particles/ribbon.svg" alt="" aria-hidden="true" />
          <img className={styles.particle} src="/particles/speech-bubble.svg" alt="" aria-hidden="true" />
          <img className={styles.particle} src="/particles/circle-solid.svg" alt="" aria-hidden="true" />
          <img className={styles.particle} src="/particles/leaf.svg" alt="" aria-hidden="true" />
          <img className={styles.particle} src="/particles/sparkle.svg" alt="" aria-hidden="true" />
          <img className={styles.particle} src="/particles/diamond.svg" alt="" aria-hidden="true" />
          <img className={styles.particle} src="/particles/ribbon.svg" alt="" aria-hidden="true" />
          <img className={styles.particle} src="/particles/speech-bubble.svg" alt="" aria-hidden="true" />
          <img className={styles.particle} src="/particles/circle-solid.svg" alt="" aria-hidden="true" />
          <img className={styles.particle} src="/particles/leaf.svg" alt="" aria-hidden="true" />
          <img className={styles.particle} src="/particles/sparkle.svg" alt="" aria-hidden="true" />
          <img className={styles.particle} src="/particles/diamond.svg" alt="" aria-hidden="true" />
          <img className={styles.particle} src="/particles/ribbon.svg" alt="" aria-hidden="true" />
          <img className={styles.particle} src="/particles/speech-bubble.svg" alt="" aria-hidden="true" />
        </div>
      </div>
      <div className={styles.inner}>
        <div className={styles.content}>
          <p className={styles.eyebrow}>MEET YOUR NEW AI VOICE ASSISTANT</p>
          <h1 id="itim-hero-title" className={styles.title}>
            <span>ทุกการสื่อสาร</span>
            <span className={styles.titleAccent}>สะดวกสบายไปกับ <em>ไอติม</em><sup>✳</sup></span>
          </h1>
          <p className={styles.description}>
            ผู้ช่วย AI Voice Assistant ที่พร้อมพูดคุยอย่างเป็นธรรมชาติ เชื่อมต่อทุกการสื่อสารของธุรกิจ ให้เป็นเรื่องง่ายกว่าที่เคย
          </p>
          <p className={styles.signoff}>YOUR BUSINESS. ALWAYS CONNECTED.</p>
          <Link className={styles.detailsButton} href="/package">ดูรายละเอียด</Link>
        </div>
      </div>
      <DecorativeDivider />
    </section>
  );
}
