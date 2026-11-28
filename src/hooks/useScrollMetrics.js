import { useEffect, useState } from 'react';

const SECTION_IDS = ['about', 'approach', 'audience', 'register'];

function readMetrics() {
  if (typeof window === 'undefined') {
    return {
      scrolled: false,
      showTop: false,
      progress: 0,
      activeSection: '#about',
    };
  }

  const scrollTop = window.scrollY || document.documentElement.scrollTop || 0;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;

  let active = 'about';
  const offset = 140;

  SECTION_IDS.forEach((id) => {
    const el = document.getElementById(id);
    if (el) {
      const top = el.getBoundingClientRect().top + scrollTop;
      if (scrollTop + offset >= top) {
        active = id;
      }
    }
  });

  if (docHeight > 0 && scrollTop >= docHeight - 24) {
    active = 'register';
  }

  return {
    scrolled: scrollTop > 12,
    showTop: scrollTop > 360,
    progress: Math.round(progress * 10) / 10,
    activeSection: `#${active}`,
  };
}

export default function useScrollMetrics() {
  const [metrics, setMetrics] = useState(readMetrics);

  useEffect(() => {
    let rafId = 0;

    const update = () => {
      rafId = 0;
      setMetrics((prev) => {
        const next = readMetrics();
        if (
          prev.scrolled === next.scrolled
          && prev.showTop === next.showTop
          && prev.progress === next.progress
          && prev.activeSection === next.activeSection
        ) {
          return prev;
        }
        return next;
      });
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return metrics;
}
