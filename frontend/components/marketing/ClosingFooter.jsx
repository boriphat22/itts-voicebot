import ClosingBand from './ClosingBand.jsx';
import SiteFooter from './SiteFooter.jsx';
import styles from './ClosingFooter.module.css';

export default function ClosingFooter() {
  return (
    <div className={styles.section}>
      <ClosingBand />
      <SiteFooter />
    </div>
  );
}
