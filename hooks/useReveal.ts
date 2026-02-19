import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface RevealOptions {
  y?: number;
  opacity?: number;
  duration?: number;
  stagger?: number;
  delay?: number;
  triggerOnce?: boolean;
}

export const useReveal = (options: RevealOptions = {}) => {
  const elementRef = useRef<any>(null);
  const {
    y = 50,
    opacity = 0,
    duration = 1,
    stagger = 0.2,
    delay = 0,
    triggerOnce = true
  } = options;

  useEffect(() => {
    if (!elementRef.current) return;

    const el = elementRef.current;
    const children = el.children;

    const anim = gsap.from(children.length > 0 ? children : el, {
      y,
      opacity,
      duration,
      stagger,
      delay,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: el,
        start: 'top 85%',
        toggleActions: triggerOnce ? 'play none none none' : 'play none none reverse',
      }
    });

    return () => {
      anim.kill();
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, [y, opacity, duration, stagger, delay, triggerOnce]);

  return elementRef;
};