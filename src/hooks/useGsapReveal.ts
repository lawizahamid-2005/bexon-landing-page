import { useEffect, RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function useGsapPageAnimations(containerRef: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      return;
    }

    const ctx = gsap.context(() => {
      // Hero staggered entrance
      const heroItems = el.querySelectorAll('[data-gsap="hero"]');
      if (heroItems.length > 0) {
        gsap.from(heroItems, {
          y: 26,
          opacity: 0,
          duration: 0.75,
          stagger: 0.09,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        });
      }

      // Hero media frame scale reveal
      const heroMedia = el.querySelectorAll('[data-gsap="hero-media"]');
      if (heroMedia.length > 0) {
        gsap.from(heroMedia, {
          scale: 0.96,
          opacity: 0,
          duration: 0.9,
          delay: 0.12,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        });
      }

      // Scroll-triggered section reveals
      const revealEls = el.querySelectorAll('[data-gsap="reveal"]');
      revealEls.forEach((item) => {
        gsap.from(item, {
          y: 28,
          opacity: 0,
          duration: 0.7,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: item,
            start: 'top 87%',
            once: true,
          },
        });
      });

      // Staggered card grids
      const staggerGroups = el.querySelectorAll('[data-gsap="stagger-group"]');
      staggerGroups.forEach((group) => {
        const cards = group.querySelectorAll('[data-gsap="stagger-item"]');
        if (cards.length > 0) {
          gsap.from(cards, {
            y: 24,
            opacity: 0,
            duration: 0.65,
            stagger: 0.08,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: group,
              start: 'top 86%',
              once: true,
            },
          });
        }
      });

      // Numeric counter animations (GSAP Odometer-style)
      const counters = el.querySelectorAll<HTMLElement>('[data-gsap-count]');
      counters.forEach((counter) => {
        const target = parseFloat(counter.dataset.gsapCount || '0');
        const suffix = counter.dataset.gsapSuffix || '';
        const prefix = counter.dataset.gsapPrefix || '';
        const decimals = parseInt(counter.dataset.gsapDecimals || '0', 10);
        const obj = { val: 0 };

        gsap.to(obj, {
          val: target,
          duration: 1.4,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: counter,
            start: 'top 90%',
            once: true,
          },
          onUpdate: () => {
            const formatted =
              decimals > 0
                ? obj.val.toFixed(decimals)
                : Math.round(obj.val).toString();
            counter.textContent = `${prefix}${formatted}${suffix}`;
          },
        });
      });

      // Smooth continuous marquees (Hero ticker + Inner Pages strip)
      const marqueeTracks = el.querySelectorAll<HTMLElement>('[data-gsap="marquee-track"]');
      marqueeTracks.forEach((marqueeTrack, idx) => {
        const tween = gsap.to(marqueeTrack, {
          xPercent: -50,
          duration: idx === 0 ? 26 : 38,
          ease: 'none',
          repeat: -1,
        });

        const wrapper = marqueeTrack.parentElement;
        if (wrapper) {
          wrapper.addEventListener('mouseenter', () => tween.pause());
          wrapper.addEventListener('mouseleave', () => tween.play());
        }
      });
    }, el);

    return () => {
      ctx.revert();
    };
  }, [containerRef]);
}
