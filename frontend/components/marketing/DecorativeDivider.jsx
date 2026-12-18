import styles from './DecorativeDivider.module.css';

export default function DecorativeDivider() {
  return (
    <div className={styles.divider} aria-hidden="true">
      <svg viewBox="0 0 1440 130" preserveAspectRatio="none">
        <defs>
          <linearGradient id="heroSurfaceGradient" gradientUnits="objectBoundingBox" x1="0" y1="0" x2="2.6" y2="0">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="18%" stopColor="#f2f8e9" />
            <stop offset="42%" stopColor="#d9eac5" />
            <stop offset="62%" stopColor="#c3dda7" />
            <stop offset="82%" stopColor="#e5f0d9" />
            <stop offset="100%" stopColor="#ffffff" />
            <animateTransform className={styles.surfaceMotion} attributeName="gradientTransform" type="translate" values="0 0;-1.6 0;0 0" keyTimes="0;0.5;1" keySplines="0.42 0 0.58 1;0.42 0 0.58 1" calcMode="spline" dur="40s" repeatCount="indefinite" />
          </linearGradient>
        </defs>
        <path
          className={styles.cream}
          fill="url(#heroSurfaceGradient)"
          d="M0 0H1440V44C1400 44 1394 76 1368 76S1338 44 1304 44H1190C1154 44 1152 111 1122 111S1088 44 1056 44H858C826 44 824 72 804 72S780 44 750 44H558C522 44 520 127 490 127S454 44 420 44H250C218 44 214 88 190 88S162 44 132 44H0Z"
        />
        <path
          className={styles.lowerOutline}
          d="M0 44H132C162 44 166 88 190 88S218 44 250 44H420C454 44 458 127 490 127S522 44 558 44H750C780 44 784 72 804 72S826 44 858 44H1056C1088 44 1092 111 1122 111S1154 44 1190 44H1304C1338 44 1342 76 1368 76S1400 44 1440 44"
        />
      </svg>
    </div>
  );
}
