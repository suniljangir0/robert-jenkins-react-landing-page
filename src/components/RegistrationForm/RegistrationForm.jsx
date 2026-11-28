import React, { useRef, useState } from 'react';
import useReveal from '../../hooks/useReveal.js';
import styles from './RegistrationForm.module.css';

const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8765';
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const INITIAL_VALUES = {
  fullName: '',
  email: '',
  organisation: '',
  consent: false,
};

function validateField(name, value) {
  if (name === 'fullName') {
    const trimmed = value.trim();
    if (trimmed.length < 2 || trimmed.length > 80) {
      return 'Enter a name with 2 to 80 characters.';
    }
  }
  if (name === 'email') {
    const trimmed = value.trim();
    if (!trimmed) {
      return 'Enter your work email.';
    }
    if (trimmed.length > 254 || !EMAIL_PATTERN.test(trimmed)) {
      return 'Enter a valid email address.';
    }
  }
  if (name === 'organisation' && value.length > 100) {
    return 'Organisation must be at most 100 characters.';
  }
  if (name === 'consent' && !value) {
    return 'Please agree to be contacted about this briefing.';
  }
  return '';
}

function validate(values) {
  const errors = {};
  ['fullName', 'email', 'organisation', 'consent'].forEach((key) => {
    const error = validateField(key, values[key]);
    if (error) errors[key] = error;
  });
  return errors;
}

export default function RegistrationForm() {
  const [sectionRef, visible] = useReveal();
  const [values, setValues] = useState(INITIAL_VALUES);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [status, setStatus] = useState('idle'); // idle | submitting | success | error
  const [message, setMessage] = useState('');
  const [registrationId, setRegistrationId] = useState('');
  const [shaking, setShaking] = useState(false);
  const submittingRef = useRef(false);
  const fieldRefs = {
    fullName: useRef(null),
    email: useRef(null),
    organisation: useRef(null),
    consent: useRef(null),
  };

  const triggerShake = () => {
    setShaking(false);
    window.requestAnimationFrame(() => setShaking(true));
  };

  const handleChange = (event) => {
    const {
      name,
      type,
      value,
      checked,
    } = event.target;
    const nextValue = type === 'checkbox' ? checked : value;
    setValues((current) => ({ ...current, [name]: nextValue }));

    if (status === 'success') {
      setStatus('idle');
      setMessage('');
      setRegistrationId('');
    }

    if (errors[name] || touched[name]) {
      const nextError = validateField(name, nextValue);
      setErrors((current) => {
        const next = { ...current };
        if (nextError) {
          next[name] = nextError;
        } else {
          delete next[name];
        }
        return next;
      });
    }
  };

  const handleBlur = (event) => {
    const { name } = event.target;
    setTouched((current) => ({ ...current, [name]: true }));
    const fieldError = validateField(name, values[name]);
    setErrors((current) => {
      const next = { ...current };
      if (fieldError) {
        next[name] = fieldError;
      } else {
        delete next[name];
      }
      return next;
    });
  };

  const focusFirstError = (found) => {
    const first = ['fullName', 'email', 'organisation', 'consent'].find(
      (key) => found[key],
    );
    if (first && fieldRefs[first].current) fieldRefs[first].current.focus();
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (submittingRef.current) return;

    const found = validate(values);
    if (Object.keys(found).length > 0) {
      setErrors(found);
      setTouched({ fullName: true, email: true, organisation: true });
      setStatus('error');
      setMessage('Please fix the highlighted fields and try again.');
      triggerShake();
      focusFirstError(found);
      return;
    }

    submittingRef.current = true;
    setStatus('submitting');
    setMessage('');
    setRegistrationId('');
    setErrors({});

    try {
      const response = await fetch(`${API_BASE}/api/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: values.fullName.trim(),
          email: values.email.trim(),
          organisation: values.organisation.trim(),
          consent: values.consent,
        }),
      });
      const data = await response.json().catch(() => ({}));

      if (response.status === 201) {
        setStatus('success');
        setMessage('Thanks — your registration has been received.');
        setRegistrationId(data.registrationId || '');
        setValues(INITIAL_VALUES);
        setTouched({});
      } else if (response.status === 422 && data.fields) {
        setErrors(data.fields);
        setStatus('error');
        setMessage('Please fix the highlighted fields and try again.');
        triggerShake();
        focusFirstError(data.fields);
      } else {
        setStatus('error');
        setMessage('We could not submit your registration. Please try again.');
        triggerShake();
      }
    } catch (error) {
      setStatus('error');
      setMessage('We could not reach the registration service. Please try again.');
      triggerShake();
    } finally {
      submittingRef.current = false;
    }
  };

  const describe = (name) => (errors[name] ? `${name}-error` : undefined);
  const submitting = status === 'submitting';
  const nameValid = !errors.fullName && values.fullName.trim().length >= 2;
  const emailValid = !errors.email && Boolean(values.email.trim())
    && EMAIL_PATTERN.test(values.email.trim());

  return (
    <section
      id="register"
      ref={sectionRef}
      className={`${styles.section} ${visible ? styles.visible : ''}`}
      aria-labelledby="register-title"
    >
      <div className={styles.inner}>
        <div className={styles.copy}>
          <h2 id="register-title" className={styles.title}>
            Join the practical leadership briefing
          </h2>
          <p className={styles.text}>
            Leave with a simple framework you can apply to your next project.
          </p>
        </div>

        <div
          className={`${styles.card} ${shaking ? styles.cardShake : ''}`}
          onAnimationEnd={() => setShaking(false)}
        >
          <h3 className={styles.formTitle}>Save your place</h3>

          <div aria-live="polite" className={styles.liveRegion}>
            {status === 'success' && (
              <div className={styles.success} role="status">
                <svg
                  className={styles.bannerIcon}
                  width="20"
                  height="20"
                  viewBox="0 0 20 20"
                  fill="none"
                  aria-hidden="true"
                  focusable="false"
                >
                  <circle cx="10" cy="10" r="9" fill="#0b5b45" />
                  <path
                    d="M6.2 10.3L8.7 12.8L13.8 7.5"
                    stroke="#FFFFFF"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <div>
                  <p className={styles.bannerText}>{message}</p>
                  {registrationId && (
                    <p className={styles.refText}>
                      Reference:
                      {' '}
                      <strong>{registrationId}</strong>
                    </p>
                  )}
                </div>
              </div>
            )}
            {status === 'error' && message && (
              <p className={styles.formError} role="alert">
                {message}
              </p>
            )}
          </div>

          <form onSubmit={handleSubmit} noValidate>
            <div className={styles.field}>
              <label htmlFor="fullName" className={styles.label}>
                Full name
              </label>
              <div className={styles.inputWrap}>
                <input
                  ref={fieldRefs.fullName}
                  id="fullName"
                  name="fullName"
                  type="text"
                  autoComplete="name"
                  placeholder="Your full name"
                  required
                  value={values.fullName}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  aria-invalid={errors.fullName ? 'true' : 'false'}
                  aria-describedby={describe('fullName')}
                  className={`${styles.input} ${nameValid ? styles.inputValid : ''}`}
                />
                {nameValid && (
                  <span className={styles.validBadge} aria-hidden="true">
                    &#10003;
                  </span>
                )}
              </div>
              {errors.fullName && (
                <p id="fullName-error" className={styles.error}>
                  {errors.fullName}
                </p>
              )}
            </div>

            <div className={styles.row}>
              <div className={styles.field}>
                <label htmlFor="email" className={styles.label}>
                  Work email
                </label>
                <div className={styles.inputWrap}>
                  <input
                    ref={fieldRefs.email}
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="name@company.com"
                    required
                    value={values.email}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    aria-invalid={errors.email ? 'true' : 'false'}
                    aria-describedby={describe('email')}
                    className={`${styles.input} ${emailValid ? styles.inputValid : ''}`}
                  />
                  {emailValid && (
                    <span className={styles.validBadge} aria-hidden="true">
                      &#10003;
                    </span>
                  )}
                </div>
                {errors.email && (
                  <p id="email-error" className={styles.error}>
                    {errors.email}
                  </p>
                )}
              </div>

              <div className={styles.field}>
                <div className={styles.labelRow}>
                  <label htmlFor="organisation" className={styles.label}>
                    Organisation
                  </label>
                  {values.organisation.length > 75 && (
                    <span className={styles.charCount}>
                      {`${values.organisation.length}/100`}
                    </span>
                  )}
                </div>
                <input
                  ref={fieldRefs.organisation}
                  id="organisation"
                  name="organisation"
                  type="text"
                  autoComplete="organization"
                  placeholder="Optional"
                  value={values.organisation}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  aria-invalid={errors.organisation ? 'true' : 'false'}
                  aria-describedby={describe('organisation')}
                  className={styles.input}
                />
                {errors.organisation && (
                  <p id="organisation-error" className={styles.error}>
                    {errors.organisation}
                  </p>
                )}
              </div>
            </div>

            <div className={styles.footerRow}>
              <div className={styles.consentBlock}>
                <div className={styles.consent}>
                  <input
                    ref={fieldRefs.consent}
                    id="consent"
                    name="consent"
                    type="checkbox"
                    checked={values.consent}
                    onChange={handleChange}
                    aria-invalid={errors.consent ? 'true' : 'false'}
                    aria-describedby={describe('consent')}
                    className={styles.checkbox}
                  />
                  <label htmlFor="consent" className={styles.consentLabel}>
                    I agree to be contacted about this briefing.
                  </label>
                </div>
                {errors.consent && (
                  <p id="consent-error" className={styles.error}>
                    {errors.consent}
                  </p>
                )}
              </div>

              <button type="submit" className={styles.submit} disabled={submitting}>
                {submitting && <span className={styles.spinner} aria-hidden="true" />}
                <span>{submitting ? 'Sending…' : 'Register'}</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
