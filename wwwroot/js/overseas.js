(function () {
  'use strict';

  // Abort if this is not the overseas page.
  const body = document.body;
  if (!body || body.id !== 'overseasPage') return;

  // ===== Navbar glass on scroll =====
  const navbar = document.getElementById('ngoNavbar');
  const setScrolled = () => {
    const scrolled = window.scrollY > 20;
    navbar?.classList.toggle('is-scrolled', scrolled);
  };
  setScrolled();
  window.addEventListener('scroll', setScrolled, { passive: true });

  // ===== Smooth anchor scrolling =====
  document.addEventListener('click', (e) => {
    const link = e.target.closest('a[href^="#"]');
    if (!link) return;

    const href = link.getAttribute('href');
    if (!href || href === '#') return;

    const target = document.querySelector(href);
    if (!target) return;

    e.preventDefault();

    const navbarHeight = navbar ? navbar.getBoundingClientRect().height : 0;
    const offset = navbarHeight + 8;

    const y = target.getBoundingClientRect().top + window.scrollY - offset;
    // Instant jump (no smooth scrolling).
    window.scrollTo({ top: Math.max(0, y) });
  });

  // If user lands on a hash (e.g. /overseas-study.html#contact), jump instantly.
  window.addEventListener('load', () => {
    const hash = window.location.hash;
    if (!hash || hash === '#') return;

    const target = document.querySelector(hash);
    if (!target) return;

    const navbarHeight = navbar ? navbar.getBoundingClientRect().height : 0;
    const offset = navbarHeight + 8;

    const y = target.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top: Math.max(0, y) });
  });

  // ===== Scroll reveal animations =====
  const revealEls = Array.from(document.querySelectorAll('.reveal'));
  if (revealEls.length !== 0) {
    // Use IntersectionObserver for stagger.
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        });
      },
      { threshold: 0.12 }
    );

    revealEls.forEach((el, idx) => {
      // stagger cards a bit more.
      if (el.hasAttribute('data-card')) {
        el.style.transitionDelay = `${Math.min(420, idx * 70)}ms`;
      }
      obs.observe(el);
    });
  }

  // ===== Counter animation (0 -> target) =====
  const countersRoot = document.querySelector('.ngo-counters');
  const countersInner = document.querySelector('.ngo-counters__inner');
  const counterValueEls = Array.from(document.querySelectorAll('.ngo-counter__value[data-value]'));

  if (countersRoot && counterValueEls.length) {
    const prefersReduced =
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const counterItems = counterValueEls.map((el) => {
      const rawValue = el.getAttribute('data-value') || '0';
      const value = parseFloat(rawValue);
      const suffix = el.getAttribute('data-suffix') || '';
      const decimals = rawValue.includes('.') ? rawValue.split('.')[1].length : 0;
      return { el, value, suffix, decimals };
    });

    let started = false;
    const durationMs = 1400;

    const startCounters = () => {
      if (started) return;
      started = true;
      countersRoot.dataset.countersAnimated = '1';

      // Show immediate "0" state (with suffix) so it doesn't look stuck.
      counterItems.forEach(({ el, suffix }) => {
        el.textContent = `0${suffix}`;
      });

      if (prefersReduced) {
        counterItems.forEach(({ el, value, suffix, decimals }) => {
          const display =
            decimals > 0 ? value.toFixed(decimals) : Math.round(value).toString();
          el.textContent = `${display}${suffix}`;
        });
        return;
      }

      const startTs = performance.now();

      const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);

      const tick = (now) => {
        const elapsed = now - startTs;
        const p = Math.min(1, elapsed / durationMs);
        const eased = easeOutCubic(p);

        counterItems.forEach(({ el, value, suffix, decimals }) => {
          const current = value * eased;
          const display =
            decimals > 0 ? current.toFixed(decimals) : Math.round(current).toString();
          el.textContent = `${display}${suffix}`;
        });

        if (p < 1) requestAnimationFrame(tick);
      };

      requestAnimationFrame(tick);
    };

    // Kick off when the counters become visible (observe the inner card).
    const observeTarget = countersInner || countersRoot;

    if (!('IntersectionObserver' in window)) {
      startCounters();
    } else {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            startCounters();
            io.disconnect();
          });
        },
        // Low threshold so it triggers even if the counters overlap/are partially visible.
        { threshold: 0.05, rootMargin: '0px 0px -10% 0px' }
      );

      io.observe(observeTarget);
    }
  }

  // ===== Partners carousel =====
  const partnersCarousel = document.getElementById('partnersCarousel');
  if (partnersCarousel) {
    const inner = document.getElementById('partnersCarouselInner');
    const prevBtn = document.getElementById('partnersCarouselPrev');
    const nextBtn = document.getElementById('partnersCarouselNext');
    const dotsRoot = document.getElementById('partnersCarouselDots');
    const sourceSlides = inner ? Array.from(inner.querySelectorAll('.partners-carousel__slide')) : [];
    const total = sourceSlides.length;
    if (inner && total > 0) {
      let perView = 1;
      let current = 0;
      let isAnimating = false;

      const getPerView = () => {
        if (window.innerWidth >= 1200) return 3;
        if (window.innerWidth >= 768) return 2;
        return 1;
      };

      const setTranslate = (withTransition = true) => {
        const step = 100 / perView;
        inner.style.transition = withTransition ? 'transform 0.45s ease' : 'none';
        inner.style.transform = `translateX(-${current * step}%)`;
      };

      const updateDots = () => {
        if (!dotsRoot) return;
        const logical = ((current - perView) % total + total) % total;
        dotsRoot.querySelectorAll('.partners-carousel__dot').forEach((dot, i) => {
          dot.classList.toggle('is-active', i === logical);
        });
      };

      const rebuild = () => {
        perView = Math.min(getPerView(), total);
        current = perView;

        inner.innerHTML = '';
        const headClones = sourceSlides.slice(-perView).map((el) => el.cloneNode(true));
        const tailClones = sourceSlides.slice(0, perView).map((el) => el.cloneNode(true));
        [...headClones, ...sourceSlides.map((el) => el.cloneNode(true)), ...tailClones].forEach((el) => {
          inner.appendChild(el);
        });

        if (dotsRoot) {
          dotsRoot.innerHTML = '';
          sourceSlides.forEach((_, i) => {
            const dot = document.createElement('button');
            dot.type = 'button';
            dot.className = `partners-carousel__dot${i === 0 ? ' is-active' : ''}`;
            dot.setAttribute('aria-label', `Go to slide ${i + 1}`);
            dot.addEventListener('click', () => {
              if (isAnimating) return;
              current = perView + i;
              setTranslate(true);
              updateDots();
            });
            dotsRoot.appendChild(dot);
          });
        }

        setTranslate(false);
        updateDots();
      };

      prevBtn?.addEventListener('click', () => {
        if (isAnimating) return;
        isAnimating = true;
        current -= 1;
        setTranslate(true);
      });

      nextBtn?.addEventListener('click', () => {
        if (isAnimating) return;
        isAnimating = true;
        current += 1;
        setTranslate(true);
      });

      inner.addEventListener('transitionend', () => {
        const min = perView;
        const max = perView + total - 1;

        if (current > max) {
          current = min;
          setTranslate(false);
        } else if (current < min) {
          current = max;
          setTranslate(false);
        }

        updateDots();
        isAnimating = false;
      });

      let resizeTimer;
      window.addEventListener('resize', () => {
        window.clearTimeout(resizeTimer);
        resizeTimer = window.setTimeout(() => {
          rebuild();
        }, 120);
      });

      rebuild();
    }
  }

  // Footer year
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();

