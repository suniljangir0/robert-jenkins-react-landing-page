import React from 'react';
import HeroIllustration from './HeroIllustration.jsx';
import styles from './Hero.module.css';

export default function Hero() {
  return (
    <section id="about" className={styles.hero} aria-labelledby="hero-title">
      <div className={styles.inner}>
        <div className={styles.copy}>
          <h1 id="hero-title" className={styles.title}>
            A practical path to better operations.
          </h1>
          <p className={styles.lead}>
            Create clarity, build repeatable systems, and lead teams with confidence in a focused
            online briefing.
          </p>
          <div className={styles.actions}>
            <a className={styles.button} href="#register">
              <span>Reserve a place</span>
              <svg
                className={styles.arrow}
                width="18"
                height="18"
                viewBox="0 0 18 18"
                fill="none"
                aria-hidden="true"
                focusable="false"
              >
                <path
                  d="M3.75 9H14.25M14.25 9L9.75 4.5M14.25 9L9.75 13.5"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
            <span className={styles.note}>No fee to register</span>
          </div>
        </div>

        <div className={styles.art}>
          <HeroIllustration />
        </div>

        <div className={styles.support}>
          <p className={styles.eyebrow}>Made for growing teams</p>
          <p className={styles.line}>Clear priorities. Useful processes. Better outcomes.</p>
        </div>
      </div>
    </section>
  );
}
