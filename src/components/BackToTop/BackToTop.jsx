import React from 'react';
import useScrollMetrics from '../../hooks/useScrollMetrics.js';
import styles from './BackToTop.module.css';

export default function BackToTop() {
  const { showTop } = useScrollMetrics();

  const handleClick = () => {
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({
      top: 0,
      behavior: reduced ? 'auto' : 'smooth',
    });
  };

  return (
    <button
      type="button"
      className={`${styles.button} ${showTop ? styles.visible : ''}`}
      onClick={handleClick}
      aria-label="Back to top"
      aria-hidden={!showTop}
      tabIndex={showTop ? 0 : -1}
    >
      <svg
        className={styles.icon}
        width="20"
        height="20"
        viewBox="0 0 20 20"
        fill="none"
        aria-hidden="true"
        focusable="false"
      >
        <path
          d="M10 15V5M10 5L5 10M10 5L15 10"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  );
}
