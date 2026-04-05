import { motion } from 'framer-motion';

const SectionHeading = ({ eyebrow, title, subtitle }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.3 }}
    transition={{ duration: 0.6 }}
    className="mb-12"
  >
    {eyebrow && <p className="mb-3 text-xs uppercase tracking-[0.28em] text-cyan-300">{eyebrow}</p>}
    <h2 className="section-title">{title}</h2>
    {subtitle && <p className="mt-4 max-w-2xl text-slate-300">{subtitle}</p>}
  </motion.div>
);

export default SectionHeading;
