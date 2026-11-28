import React from 'react';
import useReveal from '../../hooks/useReveal.js';
import styles from './Approach.module.css';

const STEPS = [
  { id: '01', title: 'Find the friction', text: 'Spot avoidable handoffs and delays.' },
  { id: '02', title: 'Simplify the work', text: 'Map clear actions and ownership.' },
  { id: '03', title: 'Measure the change', text: 'Choose useful signals and review them.' },
];

export default function Approach() {
  const [sectionRef, visible] = useReveal();

  return (
    <section
      id="approach"
      ref={sectionRef}
      className={`${styles.section} ${visible ? styles.visible : ''}`}
      aria-labelledby="approach-title"
    >
      <div className={styles.inner}>
        <h2 id="approach-title" className={styles.title}>
          Turn priorities into progress
        </h2>
        <p className={styles.sub}>
          A focused approach for leaders who need practical changes, not buzzwords.
        </p>
        <ol className={styles.grid}>
          {STEPS.map((step) => (
            <li key={step.id} className={styles.card}>
              <span className={styles.number}>{step.id}</span>
              <h3 className={styles.cardTitle}>{step.title}</h3>
              <p className={styles.cardText}>{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
