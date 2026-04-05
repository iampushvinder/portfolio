import { lazy, Suspense, useState } from 'react';
import { motion } from 'framer-motion';
import SectionHeading from '../components/SectionHeading';
import { skills } from '../data/content';

const SkillsScene = lazy(() => import('../three/SkillsScene'));

const SkillsSection = () => {
  const [activeSkill, setActiveSkill] = useState(skills[0]);

  return (
    <section id="skills" className="section">
      <SectionHeading
        eyebrow="Skills"
        title="Interactive capability map"
        subtitle="Hover spheres to explore strengths across front-end, back-end, and CMS workflows."
      />

      <div className="grid items-center gap-8 lg:grid-cols-[1.35fr_1fr]">
        <div className="glass-card h-[360px] overflow-hidden md:h-[460px]">
          <Suspense fallback={<div className="h-full w-full animate-pulse bg-slate-900/60" />}>
            <SkillsScene skills={skills} onHover={setActiveSkill} onLeave={() => setActiveSkill(skills[0])} />
          </Suspense>
        </div>

        <motion.div
          key={activeSkill.name}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card p-6"
        >
          <p className="text-xs uppercase tracking-[0.3em] text-cyan-300">Focused Skill</p>
          <h3 className="mt-3 text-3xl font-semibold text-white">{activeSkill.name}</h3>
          <p className="mt-4 text-slate-300">{activeSkill.level}</p>
        </motion.div>
      </div>
    </section>
  );
};

export default SkillsSection;
