import { lazy, Suspense, useRef } from 'react';
import { motion } from 'framer-motion';

const HeroScene = lazy(() => import('../three/HeroScene'));

const HeroSection = () => {
  const mouse = useRef({ x: 0, y: 0 });

  const handleMouseMove = (event) => {
    mouse.current.x = (event.clientX / window.innerWidth) * 2 - 1;
    mouse.current.y = (event.clientY / window.innerHeight) * 2 - 1;
  };

  return (
    <section
      id="home"
      onMouseMove={handleMouseMove}
      className="relative flex min-h-screen items-center justify-center overflow-hidden"
    >
      <div className="absolute inset-0 bg-grid bg-[size:18px_18px] opacity-20" />

      <div className="absolute inset-0">
        <Suspense fallback={<div className="h-full w-full animate-pulse bg-slate-900/60" />}>
          <HeroScene mouse={mouse} />
        </Suspense>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: 'easeOut' }}
        className="relative z-10 mx-auto max-w-4xl px-6 text-center"
      >
        <p className="mb-4 text-xs uppercase tracking-[0.32em] text-cyan-200/90">Building Digital Experiences</p>
        <h1 className="gradient-text text-5xl font-bold leading-tight drop-shadow-[0_0_30px_rgba(34,211,238,0.35)] md:text-7xl">
          Pushvinder
        </h1>
        <p className="mx-auto mt-6 max-w-xl text-lg text-slate-200 md:text-xl">MERN Stack Developer | Freelancer</p>

        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a
            href="#projects"
            className="rounded-full border border-cyan-300/70 bg-cyan-300/15 px-6 py-3 text-sm font-semibold uppercase tracking-[0.16em] text-cyan-100 transition hover:bg-cyan-300/30"
          >
            Explore Projects
          </a>
          <a
            href="#contact"
            className="rounded-full border border-white/25 bg-white/5 px-6 py-3 text-sm font-semibold uppercase tracking-[0.16em] text-slate-100 transition hover:border-purple-300/70 hover:text-purple-100"
          >
            Let&apos;s Connect
          </a>
        </div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
