import React, { useEffect, useRef, useState } from 'react';
import logo from '../../assets/logo_horizontal.svg';
import useScrollMetrics from '../../hooks/useScrollMetrics.js';
import styles from './Header.module.css';

const LINKS = [
  { href: '#about', label: 'About' },
  { href: '#approach', label: 'Approach' },
  { href: '#audience', label: 'Who it helps' },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const { scrolled, progress, activeSection } = useScrollMetrics();
  const headerRef = useRef(null);
  const buttonRef = useRef(null);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth > 768) setOpen(false);
    };
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    if (!open) return undefined;

    const onKey = (event) => {
      if (event.key === 'Escape') {
        setOpen(false);
        if (buttonRef.current) buttonRef.current.focus();
      }
    };

    const onPointerDown = (event) => {
      if (headerRef.current && !headerRef.current.contains(event.target)) {
        setOpen(false);
      }
    };

    document.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('touchstart', onPointerDown, { passive: true });

    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('touchstart', onPointerDown);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header
      ref={headerRef}
      className={`${styles.header} ${scrolled ? styles.scrolled : ''}`}
    >
      <div className={styles.inner}>
        <a className={styles.brand} href="#about" onClick={close}>
          <img
            src={logo}
            width="180"
            height="38"
            alt="Robert Jenkins Growth Studio"
          />
        </a>

        <button
          ref={buttonRef}
          type="button"
          className={`${styles.menuButton} ${open ? styles.menuOpen : ''}`}
          aria-expanded={open}
          aria-controls="primary-navigation"
          onClick={() => setOpen((value) => !value)}
        >
          <span className={styles.srOnly}>{open ? 'Close menu' : 'Open menu'}</span>
          <span className={styles.bars} aria-hidden="true" />
        </button>

        <nav
          id="primary-navigation"
          className={`${styles.nav} ${open ? styles.navOpen : ''}`}
          aria-label="Primary"
        >
          <ul className={styles.list}>
            {LINKS.map((link) => {
              const isActive = activeSection === link.href;
              return (
                <li key={link.href} className={styles.item}>
                  <a
                    className={`${styles.link} ${isActive ? styles.linkActive : ''}`}
                    href={link.href}
                    aria-current={isActive ? 'location' : undefined}
                    onClick={close}
                  >
                    {link.label}
                  </a>
                </li>
              );
            })}
            <li className={styles.item}>
              <a
                className={`${styles.cta} ${
                  activeSection === '#register' ? styles.ctaActive : ''
                }`}
                href="#register"
                aria-current={activeSection === '#register' ? 'location' : undefined}
                onClick={close}
              >
                Join now
              </a>
            </li>
          </ul>
        </nav>
      </div>

      <progress
        className={styles.progress}
        max={100}
        value={progress}
        aria-hidden="true"
      />
    </header>
  );
}
