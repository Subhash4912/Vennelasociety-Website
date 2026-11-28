import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

/**
 * ScrollRevealText
 * 
 * Restrained, premium-feeling scroll entrance for headings and introductory text.
 * Reveals the text once with a small upward movement and gentle fade, keeping
 * all paragraphs immediately readable and preventing layout shifts or letter-flip delays.
 */
export default function ScrollRevealText({
  children,
  as: Component = 'h2',
  className = '',
  delay = 0,
  y = 16,
  duration = 0.55,
  threshold = 0.12,
  ...restProps
}) {
  const containerRef = useRef(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) return;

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
