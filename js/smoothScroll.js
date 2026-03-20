/**
 * Lenis Smooth Scroll Setup
 * Inertia scrolling with GSAP ScrollTrigger integration
 */

(function () {
  'use strict';

  let lenis = null;

  function init() {
    if (typeof Lenis === 'undefined') {
      console.warn('Lenis not loaded. Using native scroll.');
      return null;
    }
    if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') {
      setTimeout(init, 50);
      return null;
    }

    lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smooth: true,
      smoothTouch: false,
      touchMultiplier: 2,
    });

    // ScrollTrigger proxy for Lenis (required for pin, scrub)
    let scrollTop = 0;
    lenis.on('scroll', (e) => {
      scrollTop = e.scroll ?? e.animatedScroll ?? window.scrollY;
      ScrollTrigger.update();
    });
    ScrollTrigger.scrollerProxy(document.body, {
      scrollTop(value) {
        if (arguments.length) lenis.scrollTo(value);
        return scrollTop;
      },
      getBoundingClientRect() {
        return { top: 0, left: 0, width: window.innerWidth, height: window.innerHeight };
      },
    });
    gsap.ticker.add((time) => lenis.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);

    window.lenis = lenis;
    return lenis;
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
