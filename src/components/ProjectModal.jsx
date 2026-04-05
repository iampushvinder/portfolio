import { AnimatePresence, motion } from 'framer-motion';
import { FiGithub, FiX } from 'react-icons/fi';

const ProjectModal = ({ project, onClose }) => (
  <AnimatePresence>
    {project && (
      <motion.div
        className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-sm"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.95, y: 20, opacity: 0 }}
          animate={{ scale: 1, y: 0, opacity: 1 }}
          exit={{ scale: 0.95, y: 20, opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={(e) => e.stopPropagation()}
          className="glass-card w-full max-w-2xl p-6 md:p-8"
        >
          <div className="mb-4 flex items-start justify-between gap-4">
            <h3 className="text-2xl font-semibold text-white">{project.title}</h3>
            <button
              type="button"
              onClick={onClose}
              className="rounded-full border border-white/20 p-2 text-slate-300 transition hover:border-cyan-300 hover:text-cyan-200"
              aria-label="Close project modal"
            >
              <FiX size={18} />
            </button>
          </div>

          <p className="mb-6 leading-relaxed text-slate-300">{project.description}</p>

          <div className="mb-6 flex flex-wrap gap-2">
            {project.stack.map((item) => (
              <span key={item} className="rounded-full border border-cyan-300/40 bg-cyan-300/10 px-3 py-1 text-sm text-cyan-100">
                {item}
              </span>
            ))}
          </div>

          <a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-purple-300/50 bg-purple-400/10 px-4 py-2 text-sm font-medium text-purple-100 transition hover:bg-purple-300/20"
          >
            <FiGithub size={16} /> View Source
          </a>
        </motion.div>
      </motion.div>
    )}
  </AnimatePresence>
);

export default ProjectModal;
