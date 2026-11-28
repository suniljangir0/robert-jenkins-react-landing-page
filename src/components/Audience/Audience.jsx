import React from 'react';
import useReveal from '../../hooks/useReveal.js';
import AudienceIllustration from './AudienceIllustration.jsx';
import styles from './Audience.module.css';

const HIGHLIGHTS = [
  'Clearer handoffs',
  'Accountable ownership',
  'Practical measurement',
];

export default function Audience() {
  const [sectionRef, visible] = useReveal();

  return (
    <section
      id="audience"
      ref={sectionRef}
      className={`${styles.section} ${visible ? styles.visible : ''}`}
      aria-labelledby="audience-title"
    >
      <div className={styles.inner}>
        <div className={styles.copy}>
          <span className={styles.accentBar} aria-hidden="true" />
          <h2 id="audience-title" className={styles.title}>
            Built for teams balancing quality, pace and customer expectations.
          </h2>
          <p className={styles.text}>
            Use this briefing as a starting point for clearer handoffs, accountable ownership and
            practical measurement.
          </p>
          <ul className={styles.pills}>
            {HIGHLIGHTS.map((item) => (
              <li key={item} className={styles.pill}>
                <span className={styles.pillDot} aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div className={styles.media}>
          <AudienceIllustration />
        </div>
      </div>
    </section>
  );
}
