import { useEffect, useRef } from 'react';

export const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export function observeReveals(elements) {
  if (reduceMotion() || !window.IntersectionObserver) return;
  const observer = new IntersectionObserver(entries => {
    for (const { target, isIntersecting } of entries) {
      if (isIntersecting) {
        target.classList.remove('awaiting');
        observer.unobserve(target);
      }
    }
  }, { rootMargin: '0px 0px -4%' });
  for (const el of elements) {
    if (el.getBoundingClientRect().top > innerHeight * 0.97) {
      el.classList.add('awaiting');
      observer.observe(el);
    }
  }
  return () => {
    observer.disconnect();
    elements.forEach(el => el.classList.remove('awaiting'));
  };
}

export function usePageMotion({ pathname, hash, key }, type) {
  const previous = useRef();
  useEffect(() => {
    const last = previous.current;
    previous.current = { pathname, key };
    if (last?.key === key) return;
    const target = hash && document.getElementById(hash.slice(1));
    if (target) {
      target.scrollIntoView({ behavior: last?.pathname === pathname && !reduceMotion() ? 'smooth' : 'instant' });
    } else if (last && type !== 'POP') {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
    if (last && last.pathname !== pathname) document.querySelector('main')?.focus({ preventScroll: true });
  }, [pathname, hash, key, type]);

  useEffect(() => observeReveals(document.querySelectorAll('[data-reveal]')), [pathname]);
}

// Keep native scrolling. Only the sticky results scene and decorative photos follow scroll position.
export function useScene(ref, render) {
  useEffect(() => {
    const scene = ref.current;
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    let frame;
    const draw = () => {
      frame = null;
      const rect = scene.getBoundingClientRect();
      if (!motion.matches && rect.bottom >= 0 && rect.top <= innerHeight) render(scene, rect);
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(draw); };
    draw();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    motion.addEventListener('change', schedule);
    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      motion.removeEventListener('change', schedule);
      cancelAnimationFrame(frame);
    };
  }, [ref, render]);
}

export function backToTop() {
  const jump = () => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    document.querySelector('header .logo')?.focus({ preventScroll: true });
  };
  if (reduceMotion()) return jump();
  if (!document.startViewTransition) return window.scrollTo({ top: 0, behavior: 'smooth' });
  document.documentElement.classList.add('flip');
  const transition = document.startViewTransition(jump);
  transition.finished.finally(() => document.documentElement.classList.remove('flip'));
}
