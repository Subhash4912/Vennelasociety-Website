import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

/**
 * ScrollReveal
 * 
 * Lightweight, restrained scroll-triggered entrance for major sections and content blocks.
 * Uses a small upward movement and fade (opacity 0 -> 1, y 18 -> 0) once when entering viewport.
 * 
 * Features:
 * - Smooth and restrained: no scroll hijacking, no pinning, no layout shifts
 * - Animate once: observer disconnects after triggering
 * - Keeps text immediately readable as whole blocks (no per-letter or per-word splitting)
 * - Safe fallback: text and elements remain 100% visible if JavaScript fails
 * - Honors prefers-reduced-motion: reduce
 */
export default function ScrollReveal({
  children,
  as: Component = 'div',
  className = '',
  y = 18,
  duration = 0.55,
  delay = 0,
  threshold = 0.12,
  ...restProps
}) {
  const containerRef = useRef(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    // Respect reduced-motion accessibility preference
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) return;

    // Safe initial state set via GSAP only when client JS executes
    gsap.set(el, { opacity: 0, y });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            gsap.to(el, {
              opacity: 1,
              y: 0,
              duration,
              delay,
              ease: 'power2.out',
              clearProps: 'transform,opacity',
            });
            observer.disconnect();
          }
        });
      },
      {
        threshold,
        rootMargin: '0px 0px -40px 0px',
      }
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
      gsap.killTweensOf(el);
    };
  }, [y, duration, delay, threshold]);

  return (
    <Component ref={containerRef} className={className} {...restProps}>
      {children}
    </Component>
  );
}
