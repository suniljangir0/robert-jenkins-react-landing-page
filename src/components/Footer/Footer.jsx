import React, { useState } from 'react';
import useReveal from '../../hooks/useReveal.js';
import styles from './Footer.module.css';

export default function Footer() {
  const [footerRef, visible] = useReveal(0.05, '0px');
  const [privacyPulse, setPrivacyPulse] = useState(false);

  const highlightPrivacy = () => {
    setPrivacyPulse(false);
    window.requestAnimationFrame(() => setPrivacyPulse(true));
  };

  return (
    <footer
      ref={footerRef}
      className={`${styles.footer} ${visible ? styles.visible : ''}`}
    >
      <div className={styles.inner}>
        <div className={styles.top}>
          <p className={styles.brand}>Robert Jenkins Growth Studio</p>
          <nav aria-label="Footer">
            <ul className={styles.links}>
              <li>
                <a className={styles.link} href="#privacy" onClick={highlightPrivacy}>
                  Privacy
                </a>
              </li>
              <li aria-hidden="true" className={styles.dot}>
                &bull;
              </li>
              <li>
                <a className={styles.link} href="#register">
                  Contact
                </a>
              </li>
            </ul>
          </nav>
        </div>
        <section
          id="privacy"
          className={`${styles.privacy} ${privacyPulse ? styles.privacyHighlight : ''}`}
          aria-labelledby="privacy-title"
          onAnimationEnd={() => setPrivacyPulse(false)}
        >
          <h2 id="privacy-title" className={styles.privacyTitle}>
            Privacy notice
          </h2>
          <p className={styles.privacyText}>
            Registration details are used to coordinate the briefing. No payment is collected.
          </p>
        </section>
      </div>
    </footer>
  );
}
