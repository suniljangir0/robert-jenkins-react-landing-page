import React from 'react';
import useReveal from '../../hooks/useReveal.js';
import styles from './AudienceIllustration.module.css';

export default function AudienceIllustration() {
  const [svgRef, visible] = useReveal(0.15, '0px 0px -20px 0px');

  return (
    <svg
      ref={svgRef}
      className={`${styles.svg} ${visible ? styles.visible : ''}`}
      width="720"
      height="450"
      viewBox="0 0 720 450"
      role="img"
      aria-label="Illustration of a checklist with completed priorities"
    >
      <rect width="720" height="450" rx="28" fill="#EAF5F0" />
      <circle className={styles.orb} cx="570" cy="95" r="75" fill="#BEDFD3" />
      <rect
        className={styles.card}
        x="135"
        y="92"
        width="460"
        height="270"
        rx="24"
        fill="#FFFFFF"
      />
      <circle className={styles.badgeOne} cx="211" cy="175" r="34" fill="#137D78" />
      <path
        className={styles.checkOne}
        d="M193 175 l14 14 25 -33"
        stroke="#FFFFFF"
        strokeWidth="8"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      <rect
        className={styles.lineOne}
        x="270"
        y="149"
        width="260"
        height="22"
        rx="9"
        fill="#BCD8CF"
      />
      <rect
        className={styles.subOne}
        x="270"
        y="189"
        width="200"
        height="16"
        rx="8"
        fill="#E1EFEB"
      />
      <circle className={styles.badgeTwo} cx="211" cy="267" r="34" fill="#EEBC73" />
      <path
        className={styles.checkTwo}
        d="M195 269 l12 12 20 -28"
        stroke="#112B38"
        strokeWidth="7"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      <rect
        className={styles.lineTwo}
        x="270"
        y="242"
        width="230"
        height="22"
        rx="9"
        fill="#BCD8CF"
      />
      <rect
        className={styles.subTwo}
        x="270"
        y="282"
        width="180"
        height="16"
        rx="8"
        fill="#E1EFEB"
      />
    </svg>
  );
}
