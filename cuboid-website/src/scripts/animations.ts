/**
 * Cuboid Portable Cabins — Responsive GSAP Animation Controller
 * Uses gsap.matchMedia(), respects prefers-reduced-motion, and guarantees
 * zero horizontal overflow and zero invisible fallbacks.
 */

export function initAnimations() {
  if (typeof window === 'undefined') return;

  // Check prefers-reduced-motion
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) {
    return;
  }

  // Check GSAP availability
  const gsap = (window as any).gsap;
  const ScrollTrigger = (window as any).ScrollTrigger;

  if (!gsap || !ScrollTrigger) {
    return;
  }

  gsap.registerPlugin(ScrollTrigger);

  // Clean up any existing ScrollTrigger instances before re-initializing
  ScrollTrigger.getAll().forEach((st: any) => st.kill());

  const mm = gsap.matchMedia();

  // Desktop animations (>= 1024px)
  mm.add('(min-width: 1024px)', () => {
    // Subtle reveal for trust items
    const trustItems = document.querySelectorAll('.trust-item');
    if (trustItems.length > 0) {
      gsap.from(trustItems, {
        opacity: 0.8,
        y: 8,
        duration: 0.4,
        stagger: 0.08,
        ease: 'power1.out',
        scrollTrigger: {
          trigger: '.trust-bar',
          start: 'top 90%',
          once: true
        }
      });
    }

    // Subtle fade for section headers
    const sectionHeaders = document.querySelectorAll('.section-center-header, .section-header-row');
    sectionHeaders.forEach((header) => {
      gsap.from(header, {
        opacity: 0.85,
        y: 12,
        duration: 0.45,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: header,
          start: 'top 85%',
          once: true
        }
      });
    });

    return () => {
      // Cleanup for this breakpoint
    };
  });

  // Mobile & Tablet animations (< 1024px)
  mm.add('(max-width: 1023px)', () => {
    // On small screens, avoid any parallax or transform that could affect touch scrolling
    // Pure CSS transitions handle interactions.
    return () => {};
  });
}

if (typeof document !== 'undefined') {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAnimations);
  } else {
    initAnimations();
  }
}
