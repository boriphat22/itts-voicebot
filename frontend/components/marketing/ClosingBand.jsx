import styles from './ClosingBand.module.css';

export default function ClosingBand() {
  return (
    <section className={styles.closing}>
      <div>
        <span>LET'S CONNECT YOUR BUSINESS</span>
        <h2>พร้อมยกระดับการสื่อสาร<br/><em>ไปกับ ITTS หรือยัง?</em></h2>
      </div>
      <div className={styles.closingMark}>ITTS<span>✳</span></div>
    </section>
  );
}
