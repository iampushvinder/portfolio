import { useState } from 'react';
import { motion } from 'framer-motion';
import SectionHeading from '../components/SectionHeading';
import ProjectModal from '../components/ProjectModal';
import { projects } from '../data/content';

const ProjectsSection = () => {
  const [activeProject, setActiveProject] = useState(null);

  return (
    <section id="projects" className="section">
      <SectionHeading
        eyebrow="Projects"
        title="Selected work"
        subtitle="Product-focused builds combining robust engineering with immersive interface design."
      />

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, index) => (
          <motion.button
            type="button"
            key={project.title}
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ delay: index * 0.07 }}
            whileHover={{ y: -6, scale: 1.01 }}
            className="glass-card group p-6 text-left transition hover:border-cyan-300/40"
            onClick={() => setActiveProject(project)}
          >
            <h3 className="text-xl font-semibold text-white transition group-hover:text-cyan-100">{project.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">{project.summary}</p>
            <span className="mt-5 inline-block text-xs uppercase tracking-[0.2em] text-cyan-300">View details</span>
          </motion.button>
        ))}
      </div>

      <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />
    </section>
  );
};

export default ProjectsSection;
