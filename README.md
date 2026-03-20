# Kreative Actions & Sustainable Initiatives

Premium NGO landing page with GSAP animations, Lenis smooth scroll, and modern design.

## Quick Start

### Static HTML
Open `index.html` in a browser or serve the project root (e.g. `npx serve .`).

### .NET Core MVC
```bash
dotnet run
```
Open https://localhost:5001

## Structure

```
/
├── index.html              # Standalone HTML
├── css/
│   ├── style.css           # Main styles
│   └── animations.css      # GSAP-ready utilities
├── js/
│   ├── main.js             # Entry, particles, nav
│   ├── smoothScroll.js     # Lenis + ScrollTrigger
│   ├── cursor.js           # Custom cursor
│   └── gsapAnimations.js   # ScrollTrigger timelines
├── assets/
│   ├── svg/                # world-map, plane, rights, etc.
│   └── images/             # Add livelihood-illustration.png
├── wwwroot/                # .NET MVC static files (copy of css/js/assets)
├── Views/Home/Index.cshtml # MVC view
└── Controllers/HomeController.cs
```

## Assets

- Replace `placehold.co` university logos with real partner logos
- Add `assets/images/livelihood-illustration.png` (or rely on placeholder fallback)
- Optional: Replace SVG illustrations in `assets/svg/`

## CDN Dependencies

- GSAP 3.12 + ScrollTrigger + ScrollToPlugin
- Lenis 1.1.12
- Three.js r128
- Bootstrap 5.3 (grid only)
- Bootstrap Icons
