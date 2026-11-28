import React from 'react';
import styles from './HeroIllustration.module.css';

export default function HeroIllustration() {
  return (
    <svg
      className={styles.svg}
      width="1080"
      height="810"
      viewBox="0 0 1080 810"
      role="img"
      aria-label="Illustrated operations dashboard with progress charts"
    >
      <rect width="1080" height="810" rx="48" fill="#DBEEE7" />
      <circle className={styles.orbTop} cx="855" cy="165" r="130" fill="#B6DCD1" />
      <circle className={styles.orbBottom} cx="140" cy="700" r="170" fill="#B6DCD1" />
      <path
        className={styles.wave}
        d="M0 595 C250 480 400 775 680 650 S900 470 1080 560 L1080 810 L0 810Z"
        fill="#83C2AF"
      />
      <g className={styles.board}>
        <rect
          x="145"
          y="150"
          width="750"
          height="505"
          rx="34"
          fill="#FFFFFF"
          stroke="#C4DED5"
          strokeWidth="6"
        />
        <rect x="145" y="150" width="750" height="78" rx="34" fill="#112B38" />
        <circle className={styles.dot1} cx="197" cy="190" r="11" fill="#F1B977" />
        <circle className={styles.dot2} cx="232" cy="190" r="11" fill="#7BBBA7" />
        <circle className={styles.dot3} cx="267" cy="190" r="11" fill="#FFFFFF" />
        <rect
          className={styles.shimmer1}
          x="200"
          y="280"
          width="290"
          height="38"
          rx="10"
          fill="#E8F2EE"
        />
        <rect
          className={styles.shimmer2}
          x="200"
          y="334"
          width="220"
          height="22"
          rx="8"
          fill="#E8F2EE"
        />
        <rect x="200" y="392" width="250" height="162" rx="17" fill="#EDF7F3" />
        <path
          className={styles.trendLine}
          d="M225 515 L275 470 L315 492 L365 435 L419 450"
          stroke="#137D78"
          strokeWidth="12"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect x="537" y="276" width="298" height="279" rx="19" fill="#EFF6F3" />
        <rect
          className={styles.bar1}
          x="578"
          y="431"
          width="47"
          height="89"
          rx="7"
          fill="#9ECDBE"
        />
        <rect
          className={styles.bar2}
          x="645"
          y="382"
          width="47"
          height="138"
          rx="7"
          fill="#6BB099"
        />
        <rect
          className={styles.bar3}
          x="712"
          y="345"
          width="47"
          height="175"
          rx="7"
          fill="#137D78"
        />
        <rect
          className={styles.bar4}
          x="779"
          y="303"
          width="37"
          height="217"
          rx="7"
          fill="#112B38"
        />
        <rect
          className={styles.pill}
          x="610"
          y="595"
          width="185"
          height="30"
          rx="15"
          fill="#EEBC73"
        />
      </g>
    </svg>
  );
}
