<h1 align="center">3D Developer Portfolio</h1>

<p align="center">
  An interactive portfolio built with React, Three.js and React Three Fiber, with 3D models, scroll animations and a working contact form.
</p>

<p align="center">
  <a href="https://osamaayubportfoliowebsite.netlify.app/"><strong>Live site</strong></a>
</p>

<p align="center">
  <img alt="React" src="https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white" />
  <img alt="Three.js" src="https://img.shields.io/badge/Three.js-r149-000000?logo=threedotjs&logoColor=white" />
  <img alt="React Three Fiber" src="https://img.shields.io/badge/React_Three_Fiber-8-000000" />
  <img alt="Framer Motion" src="https://img.shields.io/badge/Framer_Motion-9-0055FF?logo=framer&logoColor=white" />
  <img alt="Tailwind CSS" src="https://img.shields.io/badge/Tailwind_CSS-3-06B6D4?logo=tailwindcss&logoColor=white" />
</p>

---

## Sections

| Section | What it shows |
| --- | --- |
| Hero | A 3D gaming desktop model you can rotate, scaled and repositioned on mobile |
| About | Service cards with a parallax tilt effect |
| Experience | Work history on a vertical timeline |
| Tech | Each skill as a floating 3D ball with the logo as a decal |
| Works | Project cards with tilt, tags and GitHub links |
| Feedbacks | Testimonial cards |
| Contact | Email form sent with EmailJS, next to a spinning 3D Earth, over a moving star field |

## Technical highlights

- **React Three Fiber and Drei** for the 3D scenes: GLTF loading, orbit controls, floating meshes, decals and point clouds.
- **Performance:** every canvas loads inside `Suspense` with a progress loader, and models are preloaded with Drei's `Preload`.
- **Responsive 3D:** a media query listener switches the desktop model's scale and position on small screens.
- **Reusable animation:** a `SectionWrapper` higher-order component adds the same scroll-triggered Framer Motion animation and anchor ID to every section.
- **No backend:** the contact form sends email straight from the browser through EmailJS, with toast messages for success and failure.

## Tech stack

| Area | Tools |
| --- | --- |
| UI | React 18, Tailwind CSS 3 |
| 3D | Three.js, @react-three/fiber, @react-three/drei, maath |
| Animation | Framer Motion, react-parallax-tilt, react-vertical-timeline-component |
| Email | @emailjs/browser |
| Build | Vite 4 |

## Project structure

```
src/
├── components/
│   ├── canvas/        # Computers, Ball, Earth, Stars (3D scenes)
│   ├── Hero.jsx, About.jsx, Experience.jsx, Tech.jsx, Works.jsx, Feedbacks.jsx, Contact.jsx
│   └── Navbar.jsx, Loader.jsx
├── hoc/               # SectionWrapper
├── constants/         # Site content: nav links, services, experience, skills, projects, testimonials
├── utils/motion.js    # Framer Motion variants
├── assets/            # Images, logos and company icons
└── styles.js          # Shared Tailwind class strings
public/desktop_pc/     # GLTF model and textures
```

All personal content lives in `src/constants/index.js`, so updating the portfolio does not need any component changes.

## Getting started

**Requirements:** Node.js 18 or newer and a free [EmailJS](https://www.emailjs.com/) account.

```bash
git clone https://github.com/osamaayub/3D-Developer-Portfolio.git
cd 3D-Developer-Portfolio
npm install
```

Create a `.env` file:

```env
VITE_APP_EMAILJS_SERVICE_ID=
VITE_APP_EMAILJS_TEMPLATE_ID=
VITE_APP_EMAILJS_PUBLIC_KEY=
```

```bash
npm run dev       # http://localhost:5173
npm run build
npm run preview
```

> **Heads up:** `src/constants/index.js`, `src/utils/motion.js` and `src/assets/company/iifatech.jpeg` are imported by the app but are not in the repository yet, so a fresh clone will not build until they are added.

## Credits

- Built by following a JavaScript Mastery tutorial.
- 3D model: ["Gaming Desktop PC"](https://sketchfab.com/3d-models/gaming-desktop-pc-d1d8282c9916438091f11aeb28787b66) by [Yolala1232](https://sketchfab.com/Yolala1232), licensed under [CC BY 4.0](http://creativecommons.org/licenses/by/4.0/).

## Author

**Osama Ayub**, Full-Stack Developer. [Portfolio](https://osamaayubdev.vercel.app) · [GitHub](https://github.com/osamaayub)
