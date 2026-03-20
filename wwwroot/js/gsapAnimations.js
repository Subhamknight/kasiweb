/**
 * GSAP Animations - Kreative Actions & Sustainable Initiatives
 * ScrollTrigger timelines, section pinning, stagger reveals
 */

(function () {
  'use strict';

  gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

  const sections = document.querySelectorAll('.section[data-section], .hero-banner[data-section]');
  const sectionNav = document.getElementById('sectionNav');
  const navbar = document.getElementById('mainNavbar');
  const scrollProgress = document.querySelector('.scroll-progress__fill');
  const scrollIndicator = document.getElementById('scrollIndicator');

  // ===== Scroll Progress Bar =====
  if (scrollProgress) {
    ScrollTrigger.create({
      trigger: 'main',
      start: 'top top',
      end: 'bottom bottom',
      scrub: 0.3,
      onUpdate: (self) => {
        gsap.set(scrollProgress, { scaleX: self.progress, transformOrigin: 'left center' });
      },
    });
  }

  // ===== Navbar Scroll Behavior =====
  ScrollTrigger.create({
    trigger: 'main',
    start: 'top -80',
    end: 'max',
    onUpdate: (self) => {
      navbar?.classList.toggle('navbar--scrolled', self.scroll() > 100);
    },
  });

  // ===== Scroll Indicator Hide =====
  ScrollTrigger.create({
    trigger: '#overseas',
    start: 'top 20%',
    onEnter: () => scrollIndicator?.classList.add('hidden'),
  });
  ScrollTrigger.create({
    trigger: '#overseas',
    start: 'top top',
    onLeaveBack: () => scrollIndicator?.classList.remove('hidden'),
  });

  // ===== Section reveals on scroll (when section enters viewport) =====
  const overseasSection = document.getElementById('overseas');
  if (overseasSection) {
    gsap.from('.section--overseas .section__content', {
      scrollTrigger: {
        trigger: overseasSection,
        start: 'top bottom-=80',
        toggleActions: 'play none none reverse',
      },
      y: 50,
      opacity: 0,
      duration: 0.8,
      ease: 'power2.out',
    });
    gsap.from('.section--overseas .section__plane-wrap', {
      scrollTrigger: { trigger: overseasSection, start: 'top bottom-=80' },
      opacity: 0,
      x: 40,
      duration: 0.8,
      ease: 'power2.out',
    });
    gsap.from('.overseas-students-wrap', {
      scrollTrigger: { trigger: overseasSection, start: 'top bottom-=80' },
      opacity: 0,
      x: 30,
      duration: 0.8,
      ease: 'power2.out',
    });
  }

  const rightsSection = document.getElementById('rights');
  if (rightsSection) {
    gsap.from('.section--rights .section__content', {
      scrollTrigger: {
        trigger: rightsSection,
        start: 'top bottom-=80',
        toggleActions: 'play none none reverse',
      },
      x: -50,
      opacity: 0,
      duration: 0.8,
      ease: 'power2.out',
    });
    gsap.from('.section--rights .section__illustration', {
      scrollTrigger: { trigger: rightsSection, start: 'top bottom-=80' },
      x: 50,
      opacity: 0,
      duration: 0.8,
      ease: 'power2.out',
    });
  }

  const livelihoodsSection = document.getElementById('livelihoods');
  if (livelihoodsSection) {
    gsap.from('.section--livelihoods .section__content', {
      scrollTrigger: {
        trigger: livelihoodsSection,
        start: 'top bottom-=80',
        toggleActions: 'play none none reverse',
      },
      x: 50,
      opacity: 0,
      duration: 0.8,
      ease: 'power2.out',
    });
    gsap.from('.section--livelihoods .section__illustration', {
      scrollTrigger: { trigger: livelihoodsSection, start: 'top bottom-=80' },
      x: -50,
      opacity: 0,
      duration: 0.8,
      ease: 'power2.out',
    });
  }

  // ===== Footer Fade Up =====
  const footer = document.getElementById('footer');
  if (footer) {
    gsap.from('.footer__content', {
      scrollTrigger: { trigger: footer, start: 'top 90%' },
      y: 60,
      opacity: 0,
      duration: 0.8,
      ease: 'power3.out',
    });
  }

  // ===== Section Nav Active State =====
  sections.forEach((section) => {
    ScrollTrigger.create({
      trigger: section,
      start: 'top 50%',
      end: 'bottom 50%',
      onEnter: () => setActiveSection(section.dataset.section),
      onEnterBack: () => setActiveSection(section.dataset.section),
    });
  });

  function setActiveSection(sectionId) {
    if (!sectionNav) return;
    sectionNav.querySelectorAll('.section-nav__item').forEach((item) => {
      item.classList.toggle('active', item.dataset.section === sectionId);
    });
  }

  // ===== Magnetic Buttons (GSAP) =====
  document.querySelectorAll('.btn--magnetic').forEach((btn) => {
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const x = (e.clientX - rect.left - rect.width / 2) * 0.2;
      const y = (e.clientY - rect.top - rect.height / 2) * 0.2;
      gsap.to(btn, { x, y, duration: 0.3, ease: 'power2.out' });
    });
    btn.addEventListener('mouseleave', () => {
      gsap.to(btn, { x: 0, y: 0, duration: 0.5, ease: 'elastic.out(1, 0.5)' });
    });
  });

  // Expose for main.js
  window.gsapAnimations = { setActiveSection };
})();
