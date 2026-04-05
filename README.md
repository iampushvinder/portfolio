# Pushvinder 3D Developer Portfolio

A premium, futuristic portfolio website built with **React + Vite**, **Three.js / React Three Fiber**, **Tailwind CSS**, **Framer Motion**, and **Lenis smooth scrolling**.

## Features

- Full-screen 3D hero scene with floating workspace, stars, particles, and mouse-reactive motion
- Animated intro with CTA buttons and premium dark + neon visual direction
- Mobile-ready animated navigation menu
- About section with interactive 3D tilt cards
- Skills section with floating 3D skill spheres and hover-driven detail panel
- Project gallery with animated cards and modal details
- Vertical animated journey timeline
- Contact form with EmailJS support and automatic `mailto:` fallback when env keys are missing
- Social links + hover micro-interactions
- Lazy-loaded 3D sections for performance
- Fully responsive for mobile and desktop

## Tech Stack

- React + Vite
- Tailwind CSS
- Three.js, React Three Fiber, Drei
- Framer Motion
- Lenis
- EmailJS browser SDK

## Getting Started

```bash
npm install
npm run dev
```

Open the dev server URL shown in terminal.

## Build for Production

```bash
npm run build
npm run preview
```

## EmailJS Setup (Optional but Recommended)

Create a `.env` file in the root:

```bash
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
```

If these are not present, the form still works by opening the user's default email client using a `mailto:` fallback.

## Project Structure

```text
src/
  components/      # Shared UI pieces (navbar, headings, modal)
  data/            # Portfolio content data
  sections/        # Main page sections
  three/           # Isolated 3D canvas scenes
  utils/           # Hooks/utilities (smooth scroll, tilt, contact transport)
  App.jsx
  main.jsx
```

## Customization

- Personal text, skills, timeline, projects, and links: `src/data/content.js`
- Color palette and design tokens: `tailwind.config.js`
- 3D visuals: `src/three/*`

## Notes

- Keep 3D assets lightweight if adding external models/textures.
- For deployment, set real EmailJS keys so messages submit directly without relying on `mailto:`.
