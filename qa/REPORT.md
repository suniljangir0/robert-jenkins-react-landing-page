# Implementation and Test Report

## Component architecture

Vite + React 18 functional components and hooks, one folder per component with its CSS Module: `Header`, `Hero` (+ `HeroIllustration`), `Approach`, `Audience` (+ `AudienceIllustration`), `RegistrationForm`, `Footer`, `BackToTop`. Hooks: `useReveal` (IntersectionObserver scroll-reveal) and `useScrollMetrics` (header state, scroll progress, active nav link, back-to-top visibility). Only `src/styles/global.css` is global (colour and easing variables, box-sizing, body reset, scrollbar styling, reduced-motion rule). No external UI, animation or form libraries; no inline `style` props.

## Responsive design and reference matching (320/390/768/1440)

Mobile-first CSS with breakpoints at 768px and 480px. No horizontal overflow at 320, 390, 768 or 1440px (document width equals viewport and no element extends outside it). Compared visually with the supplied references; not pixel-perfect. Additions beyond the reference: CSS animations, scroll progress bar, active nav state, back-to-top button and highlight pills in the Audience section. The Audience section is not in the supplied PNGs, so it follows the written spec.

## Registration validation cases and API handling

Controlled inputs. Client checks mirror the API: name 2-80 characters, valid email, organisation up to 100, consent required. Server 422 field errors are displayed. Submission is blocked while in flight. Verified: empty, invalid email, missing consent, valid POST (201) and duplicate click.

## Accessibility checks

Semantic landmarks, skip link, labelled inputs, `aria-invalid` and `aria-describedby` for errors, `role="alert"` for form-level errors, keyboard-operable mobile menu (Enter opens, Escape closes and returns focus), visible 3px focus outline on every tabbed control, `prefers-reduced-motion` support (sections stay visible, animations shortened). Lighthouse Accessibility 100. No screen reader testing.

## Cross-browser tests actually completed (browser/version/date)

Chromium (Playwright, headless, Linux), 28 Nov 2026. Firefox and Safari: NOT_TESTED.

## Lighthouse Performance (actual score, test device and evidence)

Lighthouse 13.6.0, headless Chromium, Linux sandbox, against `npm run preview` on localhost. Mobile (default simulated throttling), three runs on the final build: Performance 99, 100, 100 (saved report 100: LCP 1.4s, TBT 60ms, CLS 0); Accessibility 100, Best Practices 96, SEO 92. Desktop preset: Performance 100. An earlier run on a previous build scored 96, so mobile scores vary slightly between runs. Reports in `qa/lighthouse/`.

## Build output and any remaining issues

`npm run build` succeeds without warnings (JS 166 kB, 54 kB gzipped; CSS 28 kB, 6 kB gzipped). Airbnb ESLint passes, with one documented rule change: `jsx-a11y/label-has-associated-control` set to `assert: either` because labels use `htmlFor`/`id`. No automated unit tests. The API allows CORS only from `http://127.0.0.1:5173`, so run the app on that port.

## Submitted repository and deployment/build URLs

GitHub: https://github.com/suniljangir0/robert-jenkins-react-landing-page.
Deployment: none.
Reviewable build folder: `dist/`.
