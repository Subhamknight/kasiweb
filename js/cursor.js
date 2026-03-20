/**
 * Premium Custom Cursor
 * Magnetic effect on hover elements
 */

(function () {
  'use strict';

  const cursor = document.getElementById('cursor');
  const cursorInner = cursor?.querySelector('.cursor__inner');
  const cursorOuter = cursor?.querySelector('.cursor__outer');

  if (!cursor || !cursorInner || !cursorOuter) return;

  // Only enable on non-touch devices (desktop)
  if ('ontouchstart' in window || navigator.maxTouchPoints > 0) {
    cursor.style.display = 'none';
    document.body.classList.remove('cursor-active');
    return;
  }

  let mouseX = 0;
  let mouseY = 0;
  let innerX = 0;
  let innerY = 0;
  let outerX = 0;
  let outerY = 0;

  const lerp = (start, end, factor) => start + (end - start) * factor;

  document.body.classList.add('cursor-active');

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });

  // Magnetic targets
  const magneticTargets = document.querySelectorAll('.btn--magnetic, .section-nav__item, a');

  magneticTargets.forEach((el) => {
    el.addEventListener('mouseenter', () => cursor.classList.add('hover'));
    el.addEventListener('mouseleave', () => cursor.classList.remove('hover'));
  });

  function animate() {
    // Inner cursor - follows immediately
    innerX = lerp(innerX, mouseX, 0.5);
    innerY = lerp(innerY, mouseY, 0.5);

    // Outer cursor - slight lag for smoothness
    outerX = lerp(outerX, mouseX, 0.15);
    outerY = lerp(outerY, mouseY, 0.15);

    cursorInner.style.transform = `translate(${innerX}px, ${innerY}px) translate(-50%, -50%)`;
    cursorOuter.style.transform = `translate(${outerX}px, ${outerY}px) translate(-50%, -50%)`;

    requestAnimationFrame(animate);
  }

  // Initialize position
  cursorInner.style.transform = `translate(${mouseX}px, ${mouseY}px) translate(-50%, -50%)`;
  cursorOuter.style.transform = `translate(${mouseX}px, ${mouseY}px) translate(-50%, -50%)`;

  animate();
})();
