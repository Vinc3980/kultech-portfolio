import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import watermark from '../assets/kultech-white-yellow.png';

gsap.registerPlugin(ScrollTrigger);

/**
 * KULTECH wordmark used as a decorative background mark.
 * GSAP ScrollTrigger scrubs a small vertical drift so the mark lags slightly
 * behind the page scroll (disabled when the user prefers reduced motion).
 */
export default function Watermark({ className = '', alt = '' }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const ctx = gsap.context(() => {
      const trigger = el.closest('section') || el.parentElement;
      gsap.fromTo(
        el,
        { y: -24 },
        {
          y: 48,
          ease: 'none',
          scrollTrigger: {
            trigger,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.6,
            invalidateOnRefresh: true,
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, []);

  return <img ref={ref} src={watermark} alt={alt} aria-hidden={alt ? undefined : 'true'} className={className} />;
}
