/**
 * Main Entry - Kreative Actions & Sustainable Initiatives
 * Initializes particles, section nav scroll, navbar toggler
 */

(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', () => {
    initParticles();
    initSectionNav();
    initNavbar();
  });

  // ===== Three.js Particles Background =====
  function initParticles() {
    const container = document.getElementById('particlesBg');
    if (!container || typeof THREE === 'undefined') return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });

    renderer.setSize(container.offsetWidth, container.offsetHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);
    renderer.domElement.style.position = 'absolute';
    renderer.domElement.style.inset = '0';
    renderer.domElement.style.pointerEvents = 'none';

    camera.position.z = 5;

    const particlesGeometry = new THREE.BufferGeometry();
    const count = 120;
    const positions = new Float32Array(count * 3);

    for (let i = 0; i < count * 3; i++) {
      positions[i] = (Math.random() - 0.5) * 20;
    }

    particlesGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const material = new THREE.PointsMaterial({
      size: 0.05,
      color: 0x2e6cf6,
      transparent: true,
      opacity: 0.6,
      sizeAttenuation: true,
    });
    const particles = new THREE.Points(particlesGeometry, material);
    scene.add(particles);

    function animate() {
      requestAnimationFrame(animate);
      const time = performance.now() * 0.0002;
      particles.rotation.y = time * 0.2;
      particles.rotation.x = time * 0.1;
      renderer.render(scene, camera);
    }

    animate();

    window.addEventListener('resize', () => {
      camera.aspect = container.offsetWidth / container.offsetHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(container.offsetWidth, container.offsetHeight);
    });
  }

  // ===== Section Nav - Smooth Scroll (GSAP ScrollToPlugin) =====
  function initSectionNav() {
    const sectionNav = document.getElementById('sectionNav');
    if (!sectionNav || typeof gsap === 'undefined') return;

    sectionNav.querySelectorAll('.section-nav__item').forEach((link) => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const target = document.querySelector(targetId);
        if (target && window.lenis) {
          window.lenis.scrollTo(target, { offset: 0, duration: 1.5 });
        } else if (target) {
          target.scrollIntoView({ behavior: 'smooth' });
        }
      });
    });
  }

  // ===== Navbar Mobile Toggle =====
  function initNavbar() {
    const toggler = document.getElementById('navbarToggler');
    const menu = document.querySelector('.navbar__menu');

    toggler?.addEventListener('click', () => {
      toggler.classList.toggle('active');
      menu?.classList.toggle('active');
      document.body.style.overflow = menu?.classList.contains('active') ? 'hidden' : '';
    });

    menu?.querySelectorAll('.nav-link').forEach((link) => {
      link.addEventListener('click', () => {
        toggler?.classList.remove('active');
        menu?.classList.remove('active');
        document.body.style.overflow = '';
      });
    });
  }
})();
